import { Fragment, useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import InteractiveText from '@/components/InteractiveText'
import type { ComprehensiveSection } from '@/data/comprehensiveExercises'
import { exerciseAnswers, exerciseNumbers, exerciseSamples, openEndedExercises } from '@/data/exerciseAnswers'
import type { CharacterSelection } from '@/data/lesson'

type ExerciseSectionProps = {
  section: ComprehensiveSection
  onSelect: (selection: CharacterSelection) => void
}

type ExerciseResult = {
  correct: number
  total: number
}

const normalizeAnswer = (value: string) => value.replace(/[\s\p{P}\p{S}]/gu, '').toLocaleLowerCase('zh-CN')

export default function ExerciseSection({ section, onSelect }: ExerciseSectionProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<ExerciseResult | null>(null)
  const titleId = `${section.id}-title`
  const resultId = `${section.id}-result`
  const openEnded = openEndedExercises.has(section.id)
  const exerciseNumber = exerciseNumbers[section.id]

  const setAnswer = (key: string, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }))
    setResult(null)
  }

  const isCorrect = (itemId: string, answerIndex: number, value: string) => {
    const accepted = exerciseAnswers[itemId]?.[answerIndex] || []
    return accepted.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value))
  }

  const checkSection = () => {
    let correct = 0
    let total = 0
    section.items.forEach((item) => {
      item.parts.slice(0, -1).forEach((_, partIndex) => {
        total += 1
        if (isCorrect(item.id, partIndex, answers[`${item.id}-${partIndex}`] || '')) correct += 1
      })
    })
    setResult({ correct, total })
    window.setTimeout(() => document.getElementById(resultId)?.focus(), 0)
  }

  const resetSection = () => {
    setAnswers({})
    setResult(null)
  }

  return (
    <section id={section.id} className="comprehensive-exercise" aria-labelledby={titleId}>
      <div className="comprehensive-exercise__heading">
        <h3 id={titleId} lang="zh-CN"><InteractiveText text={section.title.chinese} onSelect={onSelect} /></h3>
      </div>

      {section.description && (
        <div className="comprehensive-exercise__description">
          <p lang="zh-CN"><InteractiveText text={section.description.chinese} onSelect={onSelect} /></p>
          <p className="annotation-pinyin">{section.description.pinyin}</p>
          <p className="annotation-translation">{section.description.russian}</p>
        </div>
      )}

      {section.wordBank && (
        <div className="comprehensive-exercise__word-bank">
          <strong lang="zh-CN"><InteractiveText text={section.wordBank.chinese} onSelect={onSelect} /></strong>
          <p className="annotation-pinyin">{section.wordBank.pinyin}</p>
          <p className="annotation-translation">{section.wordBank.russian}</p>
        </div>
      )}

      <div className="comprehensive-exercise__items">
        {section.items.map((item) => (
          <article className="comprehensive-exercise__item" key={item.id}>
            <div className={`comprehensive-exercise__chinese ${item.multiline ? 'comprehensive-exercise__chinese--multiline' : ''}`} lang="zh-CN">
              {item.parts.map((part, partIndex) => {
                const key = `${item.id}-${partIndex}`
                const isLast = partIndex === item.parts.length - 1
                const value = answers[key] || ''
                const stateClass = result && !openEnded
                  ? isCorrect(item.id, partIndex, value) ? 'exercise-input--correct' : 'exercise-input--incorrect'
                  : ''
                return (
                  <Fragment key={`${item.id}-${partIndex}`}>
                    <InteractiveText text={part} onSelect={onSelect} />
                    {!isLast && (item.multiline ? (
                      <textarea
                        className={`exercise-textarea ${stateClass}`}
                        rows={3}
                        value={value}
                        onChange={(event) => setAnswer(key, event.target.value)}
                        aria-label={`Ответ к заданию ${item.id}`}
                        placeholder="Напишите ответ"
                      />
                    ) : (
                      <input
                        className={`exercise-text-input ${stateClass}`}
                        value={value}
                        onChange={(event) => setAnswer(key, event.target.value)}
                        aria-label={`Задание ${item.id}, пропуск ${partIndex + 1}`}
                        placeholder="Вставьте слово"
                      />
                    ))}
                  </Fragment>
                )
              })}
            </div>
            <p className="annotation-pinyin">{item.pinyin}</p>
            <p className="annotation-translation">{item.translation}</p>
            {result && openEnded && exerciseSamples[item.id]?.map((sample) => (
              <div className="exercise-sample" key={`${item.id}-${sample.chinese}`}>
                <strong>Возможный ответ</strong>
                <p lang="zh-CN"><InteractiveText text={sample.chinese} onSelect={onSelect} /></p>
                <p className="annotation-pinyin">{sample.pinyin}</p>
                <p className="annotation-translation">{sample.russian}</p>
              </div>
            ))}
          </article>
        ))}
      </div>

      <div className="exercise-actions">
        <button type="button" className="button button--primary" onClick={checkSection}>
          <Check size={17} aria-hidden="true" /> {openEnded ? `Сверить задание ${exerciseNumber} с образцом` : `Проверить задание ${exerciseNumber}`}
        </button>
        <button type="button" className="button button--secondary" onClick={resetSection}>
          <RotateCcw size={17} aria-hidden="true" /> Сбросить
        </button>
      </div>
      {result && (
        <div id={resultId} className={`exercise-result ${openEnded || result.correct === result.total ? 'exercise-result--success' : ''}`} role="status" tabIndex={-1}>
          {openEnded || result.correct === result.total ? <Check size={23} aria-hidden="true" /> : <X size={23} aria-hidden="true" />}
          <div>
            <strong>{openEnded ? 'Сравните свои ответы с образцами' : `Результат задания ${exerciseNumber}: ${result.correct} из ${result.total}`}</strong>
            <p>{openEnded
              ? 'В этом задании возможны и другие правильные ответы.'
              : result.correct === result.total ? 'Отлично, все ответы верные!' : 'Исправьте ответы, отмеченные красным, и проверьте это задание снова.'}</p>
          </div>
        </div>
      )}
    </section>
  )
}
