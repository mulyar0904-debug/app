import { BookOpenCheck, CircleHelp, ListTree } from 'lucide-react'
import type { GrammarSelection } from '@/data/grammar'

type GrammarPanelProps = {
  grammar: GrammarSelection
}

export default function GrammarPanel({ grammar }: GrammarPanelProps) {
  const { guide, example } = grammar

  return (
    <section className="grammar-panel" aria-labelledby="grammar-panel-title">
      <div className="grammar-panel__heading">
        <BookOpenCheck size={23} aria-hidden="true" />
        <div>
          <span>Грамматический разбор</span>
          <h3 id="grammar-panel-title" lang="zh-CN">{guide.title}</h3>
          <p className="grammar-panel__pinyin">{guide.pinyin}</p>
          <p className="grammar-panel__translation">{guide.russian}</p>
        </div>
      </div>

      <div className="grammar-pattern">
        <span>Общая конструкция</span>
        <strong>{guide.pattern}</strong>
        <p>{guide.summary}</p>
      </div>

      <div className="grammar-sentence">
        <h4><ListTree size={19} aria-hidden="true" /> Структура предложения</h4>
        <p className="grammar-sentence__chinese" lang="zh-CN">{example.chinese}</p>
        <p className="grammar-sentence__pinyin">{example.pinyin}</p>
        <p className="grammar-sentence__russian">{example.russian}</p>
        <ol className="grammar-parts">
          {example.parts.map((part, index) => (
            <li key={`${part.chinese}-${part.role}`}>
              <span className="grammar-parts__number">{index + 1}</span>
              <div>
                <strong lang="zh-CN">{part.chinese}</strong>
                <span className="grammar-parts__role">{part.role}</span>
                <p>{part.explanation}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="grammar-why">
        <h4><CircleHelp size={19} aria-hidden="true" /> Почему слова стоят именно так</h4>
        <ul>
          {guide.why.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  )
}
