import { useCallback, useEffect, useState } from 'react'
import { ArrowUp, BookOpen, Check, Eye, EyeOff, Headphones, Languages, Notebook, PenLine, RotateCcw, Type, X } from 'lucide-react'
import AnnotationFields from '@/components/AnnotationFields'
import CharacterDialog from '@/components/CharacterDialog'
import ExerciseSection from '@/components/ExerciseSection'
import GrammarText from '@/components/GrammarText'
import InteractiveText from '@/components/InteractiveText'
import MatchingExercise from '@/components/MatchingExercise'
import NotebookDialog from '@/components/NotebookDialog'
import NotePractice from '@/components/NotePractice'
import TextbookGrammarNotes from '@/components/TextbookGrammarNotes'
import useAuthorContent, { type RuleHighlight } from '@/hooks/useAuthorContent'
import { lessonGrammarHighlights } from '@/data/lessonGrammar'
import { lessonGrammarPinyinHighlights, lessonGrammarRussianHighlights } from '@/data/lessonGrammarAnnotations'
import { notePracticeAnswers } from '@/data/notePracticeAnswers'
import {
  exerciseEight,
  exerciseFive,
  exerciseOne,
  exerciseSevenAnswers,
  exerciseSevenQuestions,
  exerciseSix,
  exerciseThree,
} from '@/data/comprehensiveExercises'
import {
  exerciseGroups,
  exerciseInstruction,
  introduction,
  lessonSections,
  notes,
  noteStudyTips,
  textAnnotations,
  textParagraphs,
  vocabulary,
  type CharacterSelection,
  type LessonAnnotation,
} from '@/data/lesson'
import { noteStudyTipPinyin, practiceItemPinyin } from '@/data/studyPinyin'

const navItems = lessonSections

function SectionHeading({ chinese, russian, id, onSelect }: { chinese: string; russian: string; id?: string; onSelect: (selection: CharacterSelection) => void }) {
  return (
    <div className="section-heading">
      <h2 id={id} lang="zh-CN"><InteractiveText text={chinese} onSelect={onSelect} /></h2>
      <p>{russian}</p>
    </div>
  )
}

export default function Home() {
  const author = useAuthorContent()
  const [selection, setSelection] = useState<CharacterSelection | null>(null)
  const [notebookTab, setNotebookTab] = useState<'words' | 'rules' | null>(null)
  const [activeSection, setActiveSection] = useState('introduction')
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({})
  const [exerciseResult, setExerciseResult] = useState<{ correct: number; total: number } | null>(null)
  const [practiced, setPracticed] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('developing-chinese-practiced') || '[]') as string[]
    } catch {
      return []
    }
  })

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]?.target.id) setActiveSection(visible[0].target.id)
    }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.1, 0.4] })
    navItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const handleQuizComplete = useCallback((character: string) => {
    setPracticed((current) => {
      if (current.includes(character)) return current
      const next = [...current, character]
      try {
        localStorage.setItem('developing-chinese-practiced', JSON.stringify(next))
      } catch {
        // The prototype still works when browser storage is unavailable.
      }
      return next
    })
  }, [])

  const scrollToSection = (id: string) => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  const handleRuleSelect = (rule: RuleHighlight) => {
    const lessonRule = lessonGrammarHighlights.find((item) => item.id === rule.id)
    if (lessonRule) {
      scrollToSection(lessonRule.targetId)
      return
    }
    setNotebookTab('rules')
  }

  const setAnswer = (key: string, value: string) => {
    setExerciseAnswers((current) => ({ ...current, [key]: value }))
    setExerciseResult(null)
  }

  const checkExercises = () => {
    let correct = 0
    let total = 0
    exerciseGroups.forEach((group, groupIndex) => {
      group.items.forEach((item, itemIndex) => {
        item.answers.forEach((answer, answerIndex) => {
          total += 1
          if (exerciseAnswers[`${groupIndex}-${itemIndex}-${answerIndex}`] === answer) correct += 1
        })
      })
    })
    setExerciseResult({ correct, total })
    document.getElementById('exercise-result')?.focus()
  }

  const resetExercises = () => {
    setExerciseAnswers({})
    setExerciseResult(null)
  }

  const annotationProps = {
    authorMode: author.authorMode,
    showPinyin: author.showPinyin,
    showTranslation: author.showTranslation,
    onChange: author.updateAnnotation,
  }

  const annotationFor = (id: string, fallback: LessonAnnotation): LessonAnnotation => ({
    pinyin: author.annotations[id]?.pinyin || fallback.pinyin,
    translation: author.annotations[id]?.translation || fallback.translation,
  })

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="К началу урока">
          <span className="brand__seal" lang="zh-CN">发展<br />汉语</span>
          <span className="brand__text">
            <strong>Развивающий китайский</strong>
            <small>Основной комплексный курс II</small>
          </span>
        </button>
        <div className="topbar__meta">
          <span className="prototype-label">Интерактивный учебник</span>
          <span className="practice-progress" title="Количество иероглифов, полностью написанных в тренажёре">
            <Check size={16} aria-hidden="true" /> Написано: {practiced.length}
          </span>
        </div>
      </header>

      <div className="lesson-tools" aria-label="Инструменты автора и отображения">
        <button className="tool-button tool-button--notebook" type="button" onClick={() => setNotebookTab('words')}>
          <Notebook size={18} aria-hidden="true" /> Мои материалы
          <span>{author.notebookWords.length + author.rules.length}</span>
        </button>
        <div className="view-toggles" aria-label="Показ аннотаций">
          <button className={author.showPinyin ? 'tool-button tool-button--active' : 'tool-button'} type="button" aria-pressed={author.showPinyin} onClick={() => author.setShowPinyin(!author.showPinyin)}>
            {author.showPinyin ? <Eye size={17} aria-hidden="true" /> : <EyeOff size={17} aria-hidden="true" />}<Type size={16} aria-hidden="true" /> Пиньинь
          </button>
          <button className={author.showTranslation ? 'tool-button tool-button--active' : 'tool-button'} type="button" aria-pressed={author.showTranslation} onClick={() => author.setShowTranslation(!author.showTranslation)}>
            {author.showTranslation ? <Eye size={17} aria-hidden="true" /> : <EyeOff size={17} aria-hidden="true" />}<Languages size={17} aria-hidden="true" /> Перевод
          </button>
        </div>
        <button className={author.authorMode ? 'tool-button tool-button--author tool-button--active' : 'tool-button tool-button--author'} type="button" aria-pressed={author.authorMode} onClick={() => author.setAuthorMode(!author.authorMode)}>
          <PenLine size={17} aria-hidden="true" /> Режим автора
          <span>{author.authorMode ? 'включён' : 'выключен'}</span>
        </button>
      </div>
      {author.authorMode && <p className="author-mode-note">Здесь можно изменить готовые пиньинь и переводы. Изменения сохраняются автоматически в этом браузере.</p>}

      <div className="lesson-layout">
        <aside className="lesson-sidebar">
          <div className="lesson-sidebar__title">
            <BookOpen size={19} aria-hidden="true" />
            <div><strong>Урок 1</strong><span><InteractiveText text="入乡随俗" onSelect={setSelection} /></span></div>
          </div>
          <nav className="section-nav" aria-label="Разделы урока">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeSection === item.id ? 'section-nav__item section-nav__item--active' : 'section-nav__item'}
                onClick={() => scrollToSection(item.id)}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                <span>{item.russian}</span>
                <small lang="zh-CN">{item.chinese}</small>
              </button>
            ))}
          </nav>
          <p className="sidebar-tip">Нажмите на иероглиф для тренировки. Готовые переводы и пиньинь можно изменить в режиме автора.</p>
        </aside>

        <main className="lesson-paper">
          <section className="lesson-hero" aria-labelledby="lesson-title">
            <div className="lesson-number" aria-label="Урок 1">1</div>
            <div className="lesson-hero__title">
              <p className="lesson-kicker">ОСНОВНОЙ КОМПЛЕКСНЫЙ КУРС II</p>
              <h1 id="lesson-title" lang="zh-CN"><InteractiveText text="入乡随俗" onSelect={setSelection} /></h1>
            </div>
            <span className="lesson-hero__line" aria-hidden="true" />
          </section>

          <section id="introduction" className="lesson-section lesson-section--introduction" aria-labelledby="introduction-heading">
            <SectionHeading onSelect={setSelection} id="introduction-heading" chinese="题解" russian="Введение" />
            <div className="introduction-box">
              <InteractiveText text={introduction.chinese} onSelect={setSelection} />
              <AnnotationFields id="introduction" annotation={annotationFor('introduction', { pinyin: introduction.pinyin, translation: introduction.russian })} {...annotationProps} />
            </div>
          </section>

          <section id="vocabulary" className="lesson-section" aria-labelledby="vocabulary-heading">
            <div className="section-heading-with-icon">
              <SectionHeading onSelect={setSelection} id="vocabulary-heading" chinese="词语学习" russian="Словарь" />
              <span className="audio-symbol" aria-hidden="true"><Headphones size={27} /></span>
            </div>
            <p className="interaction-note">Нажмите на китайское слово, чтобы посмотреть порядок черт и потренировать произношение.</p>
            <div className="vocabulary-list">
              {vocabulary.map((item) => (
                <div className={`vocabulary-row ${item.id % 2 === 0 ? 'vocabulary-row--accent' : ''}`} key={item.id}>
                  <span className="vocabulary-row__number">{item.id}</span>
                  <button type="button" className="vocabulary-word" onClick={() => setSelection({ item, character: Array.from(item.word)[0] })} lang="zh-CN" aria-label={`${item.word}. Открыть карточку слова`}>
                    {item.word}
                  </button>
                  <span className="vocabulary-row__pinyin">{item.pinyin}</span>
                  <span className="vocabulary-row__part">{item.part}</span>
                  <span className="vocabulary-row__translation">{author.vocabularyRussian[item.id] || item.translation}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="text" className="lesson-section" aria-labelledby="text-heading">
            <SectionHeading onSelect={setSelection} id="text-heading" chinese="走进课文" russian="Текст" />
            <h3 className="text-title" lang="zh-CN"><InteractiveText text="入乡随俗" onSelect={setSelection} /></h3>
            <div className="rule-legend" aria-label="Обозначения правил">
              <span><i className="rule-legend__underline" />Правила урока · нажмите на фразу или номер</span>
              {author.rules.length > 0 && (
                <>
                  <span><i className="rule-dot rule-dot--new" />Новые правила</span>
                  <span><i className="rule-dot rule-dot--review" />Старые правила</span>
                </>
              )}
              <button type="button" onClick={() => setNotebookTab('rules')}>Добавить выделение</button>
            </div>
            <div className="text-layout">
              <div className="lesson-text">
                {textParagraphs.map((paragraph, index) => (
                  <p className={index === 3 ? 'dialogue-lines' : ''} key={index}>
                    <InteractiveText text={paragraph} onSelect={setSelection} rules={[...lessonGrammarHighlights, ...author.rules]} onRuleSelect={handleRuleSelect} />
                  </p>
                ))}
                <div className="text-full-annotation">
                  <AnnotationFields
                    id="text-full"
                    annotation={annotationFor('text-full', {
                      pinyin: textAnnotations.map((item) => item.pinyin).join('\n\n'),
                      translation: textAnnotations.map((item) => item.translation).join('\n\n'),
                    })}
                    {...annotationProps}
                    showPinyin={true}
                    showTranslation={true}
                    pinyinHighlights={lessonGrammarPinyinHighlights}
                    translationHighlights={lessonGrammarRussianHighlights}
                    onHighlightSelect={(target) => scrollToSection(target.targetId)}
                  />
                </div>
                <figure className="lesson-illustration">
                  <img src={`${import.meta.env.BASE_URL}assets/lesson-dialogue.jpg`} alt="Два соседа разговаривают на улице" />
                </figure>
              </div>
            </div>
          </section>

          <TextbookGrammarNotes onSelect={setSelection} />

          <section id="notes" className="lesson-section notes-section" aria-labelledby="notes-heading">
            <SectionHeading onSelect={setSelection} id="notes-heading" chinese="综合注释" russian="Комплексные комментарии" />
            <p className="notes-section__purpose">Нажмите на слово в правиле или примере, чтобы открыть разбор конструкции и структуры предложения. Пропуски находятся только в практике.</p>
            <div className="notes-list">
              {notes.map((note, index) => (
                <article className="note-item" id={`comprehensive-note-${index + 1}`} key={note.title}>
                  <span className="note-item__number">{String(index + 4).padStart(2, '0')}</span>
                  <div className="note-item__content">
                    <div className="note-rule">
                      <span className="note-section-label">Правило</span>
                      <h3 lang="zh-CN"><GrammarText text={note.title} noteTitle={note.title} onSelect={setSelection} /></h3>
                      {author.showPinyin && <p className="note-item__title-pinyin">{note.titlePinyin}</p>}
                      {author.showTranslation && <p className="note-item__title-russian">{note.titleRussian}</p>}
                    </div>

                    <div className="note-explanation">
                      <span className="note-section-label">Грамматический комментарий</span>
                      <p lang="zh-CN"><GrammarText text={note.chinese} noteTitle={note.title} onSelect={setSelection} /></p>
                      {author.showPinyin && <p className="annotation-pinyin">{note.pinyin}</p>}
                      {author.showTranslation && <p className="annotation-translation">{note.russian}</p>}
                    </div>

                    {author.showTranslation && (
                      <div className="note-simple">
                        <h4>Объяснение простыми словами</h4>
                        <ul>
                          {noteStudyTips[index].map((tip, tipIndex) => (
                            <li key={tip}>
                              <GrammarText text={tip} noteTitle={note.title} onSelect={setSelection} />
                              {noteStudyTipPinyin[index][tipIndex] && <p className="annotation-pinyin note-simple__pinyin">{noteStudyTipPinyin[index][tipIndex]}</p>}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="note-examples">
                      <h4>Примеры для запоминания</h4>
                      <ol>
                        {note.examples.map((example) => (
                          <li key={example.chinese}>
                            <p lang="zh-CN"><GrammarText text={example.chinese} noteTitle={note.title} sentence={example.chinese} onSelect={setSelection} /></p>
                            <p className="annotation-pinyin">{example.pinyin}</p>
                            {author.showTranslation && <p className="annotation-translation">{example.russian}</p>}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="note-practice">
                      <h4>Практика <span>с пропусками</span></h4>
                      <p lang="zh-CN"><GrammarText text={note.practiceTitle} noteTitle={note.title} onSelect={setSelection} /></p>
                      <p className="annotation-pinyin">{note.practicePinyin}</p>
                      {author.showTranslation && <p className="annotation-translation">{note.practiceRussian}</p>}
                      <div className="note-practice__items">
                        {note.practice.map((item, itemIndex) => (
                          <div className="note-practice__item" key={item}>
                            <p lang="zh-CN"><GrammarText text={item} noteTitle={note.title} onSelect={setSelection} /></p>
                            <p className="annotation-pinyin">{practiceItemPinyin[index][itemIndex]}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="exercises" className="lesson-section" aria-labelledby="exercises-heading">
            <SectionHeading onSelect={setSelection} id="exercises-heading" chinese="综合练习" russian="Упражнения" />
            <ExerciseSection section={exerciseOne} onSelect={setSelection} />
            <MatchingExercise onSelect={setSelection} />
            <ExerciseSection section={exerciseThree} onSelect={setSelection} />
            <div className="exercise-heading comprehensive-exercise">
              <h3 lang="zh-CN"><InteractiveText text="四、选择意思相近的词语填空" onSelect={setSelection} /></h3>
              <AnnotationFields id="exercise-instruction" annotation={annotationFor('exercise-instruction', exerciseInstruction)} {...annotationProps} showPinyin={true} showTranslation={true} />
            </div>
            <div className="exercise-groups">
              {exerciseGroups.map((group, groupIndex) => (
                <fieldset className="exercise-group" key={group.options.join('-')}>
                  <legend>
                    <span>{groupIndex + 1}</span>
                    <span className="exercise-group__legend-text">
                      <strong lang="zh-CN"><InteractiveText text={group.options.join(' / ')} onSelect={setSelection} /></strong>
                      <small>{group.optionsPinyin} · {group.optionsRussian}</small>
                    </span>
                  </legend>
                  <div className="exercise-group__items">
                    {group.items.map((item, itemIndex) => (
                      <div className="exercise-sentence" key={item.parts.join('')}>
                        <span className="exercise-sentence__number">({itemIndex + 1})</span>
                        <div className="exercise-sentence__content">
                          <p lang="zh-CN">
                            {item.parts.map((part, partIndex) => (
                              <span key={`${part}-${partIndex}`}>
                                <InteractiveText text={part} onSelect={setSelection} />
                                {partIndex < item.answers.length && (() => {
                                  const key = `${groupIndex}-${itemIndex}-${partIndex}`
                                  const value = exerciseAnswers[key] || ''
                                  const stateClass = exerciseResult
                                    ? value === item.answers[partIndex] ? 'answer-select--correct' : 'answer-select--incorrect'
                                    : ''
                                  return (
                                    <select
                                      className={`answer-select ${stateClass}`}
                                      value={value}
                                      onChange={(event) => setAnswer(key, event.target.value)}
                                      aria-label={`Пропуск ${itemIndex + 1}.${partIndex + 1}, варианты ${group.options.join(' или ')}`}
                                    >
                                      <option value="">Выбрать…</option>
                                      {group.options.map((option) => <option key={option} value={option}>{option}</option>)}
                                    </select>
                                  )
                                })()}
                              </span>
                            ))}
                          </p>
                          <AnnotationFields id={`exercise-${groupIndex}-${itemIndex}`} annotation={annotationFor(`exercise-${groupIndex}-${itemIndex}`, { pinyin: item.pinyin, translation: item.translation })} compact {...annotationProps} showPinyin={true} showTranslation={true} />
                        </div>
                      </div>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <div className="exercise-actions">
              <button type="button" className="button button--primary" onClick={checkExercises}><Check size={17} aria-hidden="true" /> Проверить задание 4</button>
              <button type="button" className="button button--secondary" onClick={resetExercises}><RotateCcw size={17} aria-hidden="true" /> Сбросить</button>
            </div>
            {exerciseResult && (
              <div id="exercise-result" className={`exercise-result ${exerciseResult.correct === exerciseResult.total ? 'exercise-result--success' : ''}`} role="status" tabIndex={-1}>
                {exerciseResult.correct === exerciseResult.total ? <Check size={23} aria-hidden="true" /> : <X size={23} aria-hidden="true" />}
                <div>
                  <strong>Результат: {exerciseResult.correct} из {exerciseResult.total}</strong>
                  <p>{exerciseResult.correct === exerciseResult.total ? 'Отлично, все ответы верные!' : 'Исправьте ответы, отмеченные красным, и проверьте снова.'}</p>
                </div>
              </div>
            )}
            <ExerciseSection section={exerciseFive} onSelect={setSelection} />
            <ExerciseSection section={exerciseSix} onSelect={setSelection} />
            <ExerciseSection section={exerciseSevenQuestions} onSelect={setSelection} />
            <ExerciseSection section={exerciseSevenAnswers} onSelect={setSelection} />
            <ExerciseSection section={exerciseEight} onSelect={setSelection} />
          </section>

          <footer className="lesson-footer">
            <span>Урок 1 · Интерактивный учебник</span>
            <span lang="zh-CN"><InteractiveText text="发展汉语 · 初级综合 II" onSelect={setSelection} /></span>
          </footer>
        </main>
      </div>

      <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Наверх" title="Наверх">
        <ArrowUp size={21} aria-hidden="true" />
      </button>

      <CharacterDialog key={selection ? `${selection.item.word}-${selection.character}` : 'closed'} selection={selection} onClose={() => setSelection(null)} onQuizComplete={handleQuizComplete} />
      {notebookTab && (
        <NotebookDialog
          key={notebookTab}
          initialTab={notebookTab}
          words={author.notebookWords}
          rules={author.rules}
          textCorpus={textParagraphs.join('\n')}
          onClose={() => setNotebookTab(null)}
          onAddWord={author.addNotebookWord}
          onRemoveWord={author.removeNotebookWord}
          onAddRule={author.addRule}
          onRemoveRule={author.removeRule}
        />
      )}
    </div>
  )
}
