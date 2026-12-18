import { useEffect, useRef, useState } from 'react'
import HanziWriter from 'hanzi-writer'
import { Play, RotateCcw, StepForward } from 'lucide-react'

type PracticeMode = 'animate' | 'quiz'
type LoadStatus = 'loading' | 'ready' | 'error' | 'complete'

type HanziPracticeProps = {
  character: string
  mode: PracticeMode
  onQuizComplete?: (character: string) => void
}

export default function HanziPractice({ character, mode, onQuizComplete }: HanziPracticeProps) {
  const targetRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<HanziWriter | null>(null)
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [strokeCount, setStrokeCount] = useState(0)
  const [strokeIndex, setStrokeIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [correctStrokes, setCorrectStrokes] = useState(0)
  const [session, setSession] = useState(0)

  useEffect(() => {
    const target = targetRef.current
    if (!target || !character) return

    let disposed = false
    target.innerHTML = ''

    const writer = HanziWriter.create(target, character, {
      width: 264,
      height: 264,
      padding: 18,
      showOutline: true,
      showCharacter: mode === 'animate',
      strokeColor: '#173f47',
      radicalColor: '#08a6c2',
      outlineColor: '#b8dfe5',
      drawingColor: '#08a6c2',
      highlightColor: '#f2a93b',
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 180,
      charDataLoader: async (char) => {
        const response = await fetch(`${import.meta.env.BASE_URL}hanzi/${encodeURIComponent(char)}.json`)
        if (!response.ok) throw new Error(`Нет данных для иероглифа ${char}`)
        return response.json()
      },
      onLoadCharDataSuccess: (data) => {
        if (disposed) return
        setStrokeCount(data.strokes.length)
        setStatus('ready')
      },
      onLoadCharDataError: () => {
        if (!disposed) setStatus('error')
      },
    })
    writerRef.current = writer

    if (mode === 'quiz') {
      void writer.quiz({
        showHintAfterMisses: 2,
        leniency: 1,
        onMistake: () => setMistakes((value) => value + 1),
        onCorrectStroke: (stroke) => setCorrectStrokes(stroke.strokeNum + 1),
        onComplete: () => {
          setStatus('complete')
          onQuizComplete?.(character)
        },
      })
    }

    return () => {
      disposed = true
      writer.cancelQuiz()
      void writer.pauseAnimation()
      target.innerHTML = ''
      writerRef.current = null
    }
  }, [character, mode, session, onQuizComplete])

  const resetQuiz = () => {
    setStatus('loading')
    setStrokeCount(0)
    setStrokeIndex(0)
    setMistakes(0)
    setCorrectStrokes(0)
    setSession((value) => value + 1)
  }

  const isLoading = status === 'loading'
  const hasError = status === 'error'

  return (
    <div className="practice-area">
      <div className="writer-frame" aria-label={`Тренажёр иероглифа ${character}`}>
        <div ref={targetRef} className="writer-target" />
        {isLoading && <p className="writer-message">Загружаем порядок черт…</p>}
        {hasError && <p className="writer-message writer-message--error">Не удалось загрузить данные иероглифа.</p>}
      </div>

      {mode === 'animate' ? (
        <>
          <div className="practice-actions">
            <button className="button button--primary" type="button" disabled={isLoading || hasError} onClick={() => void writerRef.current?.animateCharacter()}>
              <Play size={17} aria-hidden="true" /> Показать целиком
            </button>
            <button
              className="button button--secondary"
              type="button"
              disabled={isLoading || hasError || strokeCount === 0}
              onClick={() => {
                void writerRef.current?.animateStroke(strokeIndex)
                setStrokeIndex((value) => (value + 1) % strokeCount)
              }}
            >
              <StepForward size={17} aria-hidden="true" /> По чертам
            </button>
          </div>
          <p className="practice-hint">
            {strokeCount > 0 ? `Всего черт: ${strokeCount}. Нажимайте «По чертам», чтобы смотреть последовательно.` : 'Анимация покажет направление и порядок каждой черты.'}
          </p>
        </>
      ) : (
        <>
          <div className="practice-actions">
            <button className="button button--secondary" type="button" onClick={resetQuiz}>
              <RotateCcw size={17} aria-hidden="true" /> Начать заново
            </button>
          </div>
          <div className="quiz-stats" aria-live="polite">
            <span>Черты: {correctStrokes}/{strokeCount || '—'}</span>
            <span>Ошибки: {mistakes}</span>
          </div>
          <p className={`practice-hint ${status === 'complete' ? 'practice-hint--success' : ''}`} aria-live="polite">
            {status === 'complete'
              ? `Готово! Иероглиф ${character} написан полностью.`
              : 'Пишите мышью или пальцем. Проверяются порядок, форма и направление черт.'}
          </p>
        </>
      )}
    </div>
  )
}
