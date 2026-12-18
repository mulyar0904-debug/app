import GrammarText from '@/components/GrammarText'
import InteractiveText from '@/components/InteractiveText'
import { textbookNotes } from '@/data/textbookNotes'
import type { CharacterSelection } from '@/data/lesson'

type TextbookGrammarNotesProps = {
  onSelect: (selection: CharacterSelection) => void
}

export default function TextbookGrammarNotes({ onSelect }: TextbookGrammarNotesProps) {
  return (
    <section className="textbook-notes" aria-labelledby="textbook-notes-title">
      <div className="textbook-notes__heading">
        <span className="textbook-notes__eyebrow">Разбор из учебника</span>
        <h3 id="textbook-notes-title" lang="zh-CN"><InteractiveText text="课文注释" onSelect={onSelect} /></h3>
        <p className="annotation-pinyin">Kèwén zhùshì.</p>
        <p className="annotation-translation">Грамматические комментарии из учебника</p>
        <p className="textbook-notes__hint">Нажмите на слово в правиле или примере — откроется подробный разбор всей конструкции.</p>
      </div>

      {textbookNotes.map((note, index) => (
        <article className="note-item textbook-note" id={`textbook-note-${index + 1}`} key={note.title}>
          <span className="note-item__number">{String(index + 1).padStart(2, '0')}</span>
          <div className="note-item__content">
            <div className="note-rule">
              <span className="note-section-label">Правило из учебника</span>
              <h4 lang="zh-CN"><GrammarText text={note.title} noteTitle={note.title} onSelect={onSelect} /></h4>
              <p className="note-item__title-pinyin">{note.titlePinyin}</p>
              <p className="note-item__title-russian">{note.titleRussian}</p>
            </div>

            <div className="note-explanation">
              <span className="note-section-label">Грамматический комментарий</span>
              <p lang="zh-CN"><GrammarText text={note.chinese} noteTitle={note.title} onSelect={onSelect} /></p>
              <p className="annotation-pinyin">{note.pinyin}</p>
              <p className="annotation-translation">{note.russian}</p>
            </div>

            <div className="note-simple">
              <h4>Объяснение простыми словами</h4>
              <ul>
                {note.simple.map((tip, tipIndex) => (
                  <li key={tip}>
                    <GrammarText text={tip} noteTitle={note.title} onSelect={onSelect} />
                    {note.simplePinyin[tipIndex] && <p className="annotation-pinyin note-simple__pinyin">{note.simplePinyin[tipIndex]}</p>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="note-examples">
              <h4>Примеры для запоминания</h4>
              <ol>
                {note.examples.map((example) => (
                  <li key={example.chinese}>
                    <p lang="zh-CN"><GrammarText text={example.chinese} noteTitle={note.title} sentence={example.chinese} onSelect={onSelect} /></p>
                    <p className="annotation-pinyin">{example.pinyin}</p>
                    <p className="annotation-translation">{example.russian}</p>
                  </li>
                ))}
              </ol>
            </div>

          </div>
        </article>
      ))}
    </section>
  )
}
