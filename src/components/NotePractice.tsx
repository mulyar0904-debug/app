import { useState } from 'react'
import { Check } from 'lucide-react'
import GrammarText from '@/components/GrammarText'
import type { CharacterSelection } from '@/data/lesson'
import type { NotePracticeAnswer } from '@/data/notePracticeAnswers'

type NotePracticeProps = {
  items: string[]
  pinyin: string[]
  answers: NotePracticeAnswer[]
  noteTitle: string
  onSelect: (selection: CharacterSelection) => void
}

type PracticeResult = 'empty' | 'correct' | 'review'

const normalizeAnswer = (value: string) => value.replace(/[\s\p{P}\p{S}]/gu, '').toLocaleLowerCase('zh-CN')

export default function NotePractice({ items, pinyin, answers, noteTitle, onSelect }: NotePracticeProps) {
  const [values, setValues] = useState<Record<number, string>>({})
  const [results, setResults] = useState<Record<number, PracticeResult>>({})

  const updateAnswer = (index: number, value: string) => {
    setValues((current) => ({ ...current, [index]: value }))
    setResults((current) => {
      const next = { ...current }
      delete next[index]
      return next
    })
  }

  const checkAnswer = (index: number) => {
    const value = values[index]?.trim() || ''
    if (!value) {
      setResults((current) => ({ ...current, [index]: 'empty' }))
      return
    }
    const correct = answers[index].accepted.some((answer) => normalizeAnswer(answer) === normalizeAnswer(value))
    setResults((current) => ({ ...current, [index]: correct ? 'correct' : 'review' }))
  }

  return (
    <div className="note-practice__items">
      {items.map((item, index) => {
        const result = results[index]
        const answer = answers[index]
        return (
          <div className="note-practice__item" key={item}>
            <p lang="zh-CN"><GrammarText text={item} noteTitle={noteTitle} onSelect={onSelect} /></p>
            <p className="annotation-pinyin">{pinyin[index]}</p>
            <div className="note-practice__answer-row">
              <textarea
                rows={2}
                value={values[index] || ''}
                onChange={(event) => updateAnswer(index, event.target.value)}
                placeholder="Напишите ответ на китайском"
                aria-label={`Ответ к строке ${index + 1} практики ${noteTitle}`}
              />
              <button className="note-practice__check" type="button" onClick={() => checkAnswer(index)}>
                <Check size={17} aria-hidden="true" /> Проверить
              </button>
            </div>
            {result && (
              <div className={`note-practice__feedback ${result === 'correct' ? 'note-practice__feedback--correct' : ''}`} role="status">
                <strong>
                  {result === 'correct' ? 'Ответ совпал с образцом!' : result === 'empty' ? 'Сначала напишите свой ответ.' : 'Сравните с возможным ответом.'}
                </strong>
                {result !== 'empty' && (
                  <>
                    <p lang="zh-CN"><GrammarText text={answer.sample.chinese} noteTitle={noteTitle} sentence={answer.sample.chinese} onSelect={onSelect} /></p>
                    <p className="annotation-pinyin">{answer.sample.pinyin}</p>
                    <p className="annotation-translation">{answer.sample.russian}</p>
                    {result === 'review' && <small>В этом задании возможны и другие правильные варианты.</small>}
                  </>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
