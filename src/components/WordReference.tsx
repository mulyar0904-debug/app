import { useEffect, useState } from 'react'
import { Volume2 } from 'lucide-react'
import type { VocabularyItem } from '@/data/lesson'

type WordReferenceProps = {
  item: VocabularyItem
}

export default function WordReference({ item }: WordReferenceProps) {
  const [message, setMessage] = useState('')

  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  const playWord = () => {
    if (!('speechSynthesis' in window)) {
      setMessage('В этом браузере озвучивание недоступно.')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(item.word)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.72
    const chineseVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('zh'))
    if (chineseVoice) utterance.voice = chineseVoice
    utterance.onstart = () => setMessage('Воспроизводим слово…')
    utterance.onend = () => setMessage('Можно прослушать ещё раз и повторить.')
    utterance.onerror = () => setMessage('Не удалось воспроизвести слово. Попробуйте ещё раз.')
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="word-reference">
      <div className="word-reference__content">
        <span className="word-reference__label">Слово и перевод</span>
        <div className="word-reference__word-line">
          <strong lang="zh-CN">{item.word}</strong>
          <span>{item.pinyin || 'Пиньинь не указан'}</span>
        </div>
        <p>{item.translation}{item.part ? ` · ${item.part}` : ''}</p>
      </div>
      <button className="word-reference__listen" type="button" onClick={playWord} aria-label={`Прослушать слово ${item.word}`}>
        <Volume2 size={21} aria-hidden="true" />
        <span>Прослушать</span>
      </button>
      {message && <p className="word-reference__message" role="status">{message}</p>}
    </div>
  )
}
