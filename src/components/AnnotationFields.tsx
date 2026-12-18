import { useLayoutEffect, useRef, type ChangeEvent, type ReactNode } from 'react'
import type { LessonGrammarAnnotationTarget } from '@/data/lessonGrammarAnnotations'
import type { Annotation } from '@/hooks/useAuthorContent'

type AnnotationFieldsProps = {
  id: string
  annotation?: Annotation
  authorMode: boolean
  showPinyin: boolean
  showTranslation: boolean
  onChange: (id: string, field: keyof Annotation, value: string) => void
  compact?: boolean
  pinyinHighlights?: LessonGrammarAnnotationTarget[]
  translationHighlights?: LessonGrammarAnnotationTarget[]
  onHighlightSelect?: (target: LessonGrammarAnnotationTarget) => void
}

type AutoGrowTextareaProps = {
  value: string
  onChange: (value: string) => void
  placeholder: string
  ariaLabel: string
}

type AnnotationRange = {
  start: number
  end: number
  target: LessonGrammarAnnotationTarget
}

function AutoGrowTextarea({ value, onChange, placeholder, ariaLabel }: AutoGrowTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    const resize = () => {
      textarea.style.height = 'auto'
      textarea.style.height = `${textarea.scrollHeight}px`
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [value])

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      rows={1}
      aria-label={ariaLabel}
    />
  )
}

function rangesForTarget(text: string, target: LessonGrammarAnnotationTarget): AnnotationRange[] {
  if (target.context) {
    const contextStart = text.indexOf(target.context)
    const valueStart = target.context.indexOf(target.text)
    if (contextStart < 0 || valueStart < 0) return []
    const start = contextStart + valueStart
    return [{ start, end: start + target.text.length, target }]
  }

  if (!target.matchAll) {
    const start = text.indexOf(target.text)
    return start < 0 ? [] : [{ start, end: start + target.text.length, target }]
  }

  const ranges: AnnotationRange[] = []
  let cursor = 0
  while (cursor < text.length) {
    const start = text.indexOf(target.text, cursor)
    if (start < 0) break
    ranges.push({ start, end: start + target.text.length, target })
    cursor = start + target.text.length
  }
  return ranges
}

function GrammarAnnotationText({ text, targets, onSelect }: { text: string; targets: LessonGrammarAnnotationTarget[]; onSelect?: (target: LessonGrammarAnnotationTarget) => void }) {
  const ranges = targets
    .flatMap((target) => rangesForTarget(text, target))
    .sort((a, b) => a.start - b.start || b.end - a.end)
  const parts: ReactNode[] = []
  let cursor = 0

  ranges.forEach((range) => {
    if (range.start < cursor) return
    if (range.start > cursor) parts.push(text.slice(cursor, range.start))
    const value = text.slice(range.start, range.end)
    parts.push(
      <button
        type="button"
        className="grammar-annotation-link"
        key={`${range.start}-${range.end}`}
        onClick={() => onSelect?.(range.target)}
        aria-label={`Правило ${range.target.marker}: ${value}. Перейти к объяснению`}
        title={range.target.note}
      >
        <span className="grammar-annotation-link__text">{value}</span>
        <sup className="grammar-marker" aria-hidden="true">{range.target.marker}</sup>
      </button>,
    )
    cursor = range.end
  })
  if (cursor < text.length) parts.push(text.slice(cursor))

  return <>{parts.length ? parts : text}</>
}

export default function AnnotationFields({
  id,
  annotation,
  authorMode,
  showPinyin,
  showTranslation,
  onChange,
  compact = false,
  pinyinHighlights = [],
  translationHighlights = [],
  onHighlightSelect,
}: AnnotationFieldsProps) {
  const pinyin = annotation?.pinyin || ''
  const translation = annotation?.translation || ''

  if (authorMode) {
    return (
      <div className={`annotation-editor ${compact ? 'annotation-editor--compact' : ''}`}>
        <label>
          <span>Пиньинь</span>
          <AutoGrowTextarea
            value={pinyin}
            onChange={(value) => onChange(id, 'pinyin', value)}
            placeholder="Напишите пиньинь самостоятельно"
            ariaLabel={`Пиньинь: ${id}`}
          />
        </label>
        <label>
          <span>Перевод на русский</span>
          <AutoGrowTextarea
            value={translation}
            onChange={(value) => onChange(id, 'translation', value)}
            placeholder="Напишите свой перевод"
            ariaLabel={`Перевод: ${id}`}
          />
        </label>
      </div>
    )
  }

  if (!((showPinyin && pinyin) || (showTranslation && translation))) return null

  return (
    <div className={`annotation-display ${compact ? 'annotation-display--compact' : ''}`}>
      {showPinyin && pinyin && <p className="annotation-pinyin"><GrammarAnnotationText text={pinyin} targets={pinyinHighlights} onSelect={onHighlightSelect} /></p>}
      {showTranslation && translation && <p className="annotation-translation"><GrammarAnnotationText text={translation} targets={translationHighlights} onSelect={onHighlightSelect} /></p>}
    </div>
  )
}
