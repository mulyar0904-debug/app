import { useEffect, useRef, useState } from 'react'
import { Mic, Square, Volume2 } from 'lucide-react'

type RecognitionAlternative = { transcript: string; confidence: number }
type RecognitionResult = { 0: RecognitionAlternative; isFinal: boolean }
type RecognitionEvent = { results: { 0: RecognitionResult } }
type RecognitionError = { error: string }
type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: RecognitionEvent) => void) | null
  onerror: ((event: RecognitionError) => void) | null
  onend: (() => void) | null
}
type RecognitionConstructor = new () => Recognition

declare global {
  interface Window {
    SpeechRecognition?: RecognitionConstructor
    webkitSpeechRecognition?: RecognitionConstructor
  }
}

type SpeechCheckProps = {
  target: string
  pinyin: string
}

type SpeechState = 'idle' | 'listening' | 'success' | 'retry' | 'error' | 'unsupported'

const normalizeChinese = (value: string) => value.replace(/[\s\p{P}\p{S}]/gu, '').toLocaleLowerCase('zh-CN')

export default function SpeechCheck({ target, pinyin }: SpeechCheckProps) {
  const recognitionRef = useRef<Recognition | null>(null)
  const [state, setState] = useState<SpeechState>('idle')
  const [heard, setHeard] = useState('')
  const [message, setMessage] = useState('Нажмите на микрофон и произнесите слово или фразу.')

  useEffect(() => () => {
    recognitionRef.current?.abort()
    window.speechSynthesis?.cancel()
  }, [])

  const playReference = () => {
    if (!('speechSynthesis' in window)) {
      setState('error')
      setMessage('В этом браузере нет синтеза речи. Проверку микрофоном всё равно можно попробовать.')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(target)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.75
    const chineseVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('zh'))
    if (chineseVoice) utterance.voice = chineseVoice
    window.speechSynthesis.speak(utterance)
    setMessage('Воспроизводим образец. Затем попробуйте повторить.')
  }

  const startRecognition = () => {
    if (state === 'listening') {
      recognitionRef.current?.stop()
      setMessage('Обрабатываем запись…')
      return
    }

    const RecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!RecognitionClass) {
      setState('unsupported')
      setMessage('Этот браузер не поддерживает распознавание речи. Откройте приложение в браузере с поддержкой Web Speech API.')
      return
    }

    const recognition = new RecognitionClass()
    recognitionRef.current = recognition
    recognition.lang = 'zh-CN'
    recognition.continuous = false
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      const matched = normalizeChinese(transcript) === normalizeChinese(target)
      setHeard(transcript)
      setState(matched ? 'success' : 'retry')
      setMessage(matched ? 'Слово распознано верно. Попробуйте ещё раз для закрепления.' : 'Распознанный текст не совпал с заданием. Прослушайте образец и повторите.')
    }
    recognition.onerror = (event) => {
      setState('error')
      const errors: Record<string, string> = {
        'not-allowed': 'Доступ к микрофону запрещён. Разрешите его в настройках браузера.',
        'no-speech': 'Речь не распознана. Попробуйте говорить громче и ближе к микрофону.',
        'audio-capture': 'Микрофон не найден или уже используется другим приложением.',
        'network': 'Сервис распознавания сейчас недоступен. Проверьте подключение к сети.',
      }
      setMessage(errors[event.error] || 'Не удалось распознать речь. Попробуйте ещё раз.')
    }
    recognition.onend = () => {
      setState((current) => current === 'listening' ? 'idle' : current)
    }

    setHeard('')
    setState('listening')
    setMessage(`Слушаю… Произнесите: ${target} (${pinyin || 'пиньинь не указан'})`)
    try {
      recognition.start()
    } catch {
      setState('error')
      setMessage('Не удалось запустить микрофон. Подождите секунду и попробуйте снова.')
    }
  }

  return (
    <div className="speech-check">
      <div className="speech-check__heading">
        <div>
          <h4>Проверка произношения</h4>
          <p>Распознавание слова на китайском, без оценки тонов</p>
        </div>
        <button className="icon-button" type="button" onClick={playReference} aria-label={`Прослушать ${target}`} title="Прослушать образец">
          <Volume2 size={21} aria-hidden="true" />
        </button>
      </div>
      <div className="speech-check__controls">
        <button className={`button ${state === 'listening' ? 'button--recording' : 'button--primary'}`} type="button" onClick={startRecognition}>
          {state === 'listening' ? <Square size={17} aria-hidden="true" /> : <Mic size={17} aria-hidden="true" />}
          {state === 'listening' ? 'Остановить запись' : 'Произнести'}
        </button>
      </div>
      <div className={`speech-result speech-result--${state}`} aria-live="polite">
        <p>{message}</p>
        {heard && <p className="speech-result__heard">Услышано: <strong>{heard}</strong></p>}
      </div>
      <p className="speech-privacy">В некоторых браузерах запись обрабатывается сервисом распознавания речи и может передаваться на его серверы.</p>
    </div>
  )
}
