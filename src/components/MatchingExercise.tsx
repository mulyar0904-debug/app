import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import InteractiveText from '@/components/InteractiveText'
import { matchingExercise } from '@/data/comprehensiveExercises'
import type { CharacterSelection } from '@/data/lesson'

type MatchingExerciseProps = {
  onSelect: (selection: CharacterSelection) => void
}

const correctMatches: Record<string, string> = {
  '2-1': 'b',
  '2-2': 'a',
  '2-3': 'd',
  '2-4': 'c',
}

export default function MatchingExercise({ onSelect }: MatchingExerciseProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<{ correct: number; total: number } | null>(null)

  const setAnswer = (id: string, value: string) => {
    setAnswers((current) => ({ ...current, [id]: value }))
    setResult(null)
  }

  const checkAnswers = () => {
    const correct = matchingExercise.words.filter((word) => answers[word.id] === correctMatches[word.id]).length
    setResult({ correct, total: matchingExercise.words.length })
    window.setTimeout(() => document.getElementById('exercise-2-result')?.focus(), 0)
  }

  const resetAnswers = () => {
    setAnswers({})
    setResult(null)
  }

  return (
    <section className="comprehensive-exercise" aria-labelledby="exercise-2-title">
      <div className="comprehensive-exercise__heading">
        <h3 id="exercise-2-title" lang="zh-CN"><InteractiveText text={matchingExercise.title.chinese} onSelect={onSelect} /></h3>
      </div>

      <div className="matching-exercise">
        <div className="matching-exercise__words">
          {matchingExercise.words.map((word, index) => {
            const stateClass = result
              ? answers[word.id] === correctMatches[word.id] ? 'answer-select--correct' : 'answer-select--incorrect'
              : ''
            return (
              <div className="matching-exercise__word" key={word.id}>
                <span className="matching-exercise__number">{index + 1}.</span>
                <div>
                  <strong lang="zh-CN"><InteractiveText text={word.chinese} onSelect={onSelect} /></strong>
                  <p className="annotation-pinyin">{word.pinyin}</p>
                  <p className="annotation-translation">{word.russian}</p>
                </div>
                <select
                  className={`answer-select ${stateClass}`}
                  value={answers[word.id] || ''}
                  onChange={(event) => setAnswer(word.id, event.target.value)}
                  aria-label={`Выберите объяснение слова ${word.chinese}`}
                >
                  <option value="">Выбрать…</option>
                  {matchingExercise.definitions.map((definition) => (
                    <option key={definition.id} value={definition.id}>{definition.id} — {definition.russian}</option>
                  ))}
                </select>
              </div>
            )
          })}
        </div>

        <ol className="matching-exercise__definitions">
          {matchingExercise.definitions.map((definition) => (
            <li key={definition.id}>
              <span className="matching-exercise__letter">{definition.id}.</span>
              <div>
                <p lang="zh-CN"><InteractiveText text={definition.chinese} onSelect={onSelect} /></p>
                <p className="annotation-pinyin">{definition.pinyin}</p>
                <p className="annotation-translation">{definition.russian}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="exercise-actions">
        <button type="button" className="button button--primary" onClick={checkAnswers}><Check size={17} aria-hidden="true" /> Проверить задание 2</button>
        <button type="button" className="button button--secondary" onClick={resetAnswers}><RotateCcw size={17} aria-hidden="true" /> Сбросить</button>
      </div>
      {result && (
        <div id="exercise-2-result" className={`exercise-result ${result.correct === result.total ? 'exercise-result--success' : ''}`} role="status" tabIndex={-1}>
          {result.correct === result.total ? <Check size={23} aria-hidden="true" /> : <X size={23} aria-hidden="true" />}
          <div>
            <strong>Результат задания 2: {result.correct} из {result.total}</strong>
            <p>{result.correct === result.total ? 'Отлично, все соответствия верные!' : 'Исправьте варианты, отмеченные красным, и проверьте это задание снова.'}</p>
          </div>
        </div>
      )}
    </section>
  )
}
