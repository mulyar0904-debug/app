import { useState } from 'react'
import { BookMarked, FileText, Plus, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { NotebookWord, RuleHighlight, RuleKind } from '@/hooks/useAuthorContent'

type NotebookTab = 'words' | 'rules'

type NotebookDialogProps = {
  initialTab: NotebookTab
  words: NotebookWord[]
  rules: RuleHighlight[]
  textCorpus: string
  onClose: () => void
  onAddWord: (word: Omit<NotebookWord, 'id'>) => void
  onRemoveWord: (id: string) => void
  onAddRule: (rule: Omit<RuleHighlight, 'id'>) => void
  onRemoveRule: (id: string) => void
}

export default function NotebookDialog({
  initialTab,
  words,
  rules,
  textCorpus,
  onClose,
  onAddWord,
  onRemoveWord,
  onAddRule,
  onRemoveRule,
}: NotebookDialogProps) {
  const [tab, setTab] = useState<NotebookTab>(initialTab)
  const [word, setWord] = useState('')
  const [pinyin, setPinyin] = useState('')
  const [translation, setTranslation] = useState('')
  const [ruleText, setRuleText] = useState('')
  const [ruleKind, setRuleKind] = useState<RuleKind>('new')
  const [ruleNote, setRuleNote] = useState('')
  const [feedback, setFeedback] = useState('')

  const submitWord = (event: React.FormEvent) => {
    event.preventDefault()
    if (!word.trim() || !translation.trim()) {
      setFeedback('Заполните слово и русский перевод.')
      return
    }
    onAddWord({ word: word.trim(), pinyin: pinyin.trim(), translation: translation.trim() })
    setWord('')
    setPinyin('')
    setTranslation('')
    setFeedback('Слово сохранено в «Моих материалах».')
  }

  const submitRule = (event: React.FormEvent) => {
    event.preventDefault()
    const fragment = ruleText.trim()
    if (!fragment) {
      setFeedback('Впишите фрагмент правила из текста.')
      return
    }
    if (!textCorpus.includes(fragment)) {
      setFeedback('Такой фрагмент не найден в тексте урока. Проверьте иероглифы и знаки препинания.')
      return
    }
    if (rules.some((rule) => rule.text === fragment)) {
      setFeedback('Этот фрагмент уже добавлен в правила.')
      return
    }
    onAddRule({ text: fragment, kind: ruleKind, note: ruleNote.trim() })
    setRuleText('')
    setRuleNote('')
    setFeedback('Правило сохранено и выделено в тексте.')
  }

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="notebook-dialog">
        <DialogHeader>
          <DialogTitle className="notebook-dialog__title">Мои материалы</DialogTitle>
          <DialogDescription>
            Ваши собственные слова, переводы и правила. Сохраняются только в этом браузере.
          </DialogDescription>
        </DialogHeader>

        <div className="notebook-tabs" role="tablist" aria-label="Тип материалов">
          <button type="button" role="tab" aria-selected={tab === 'words'} className={tab === 'words' ? 'notebook-tab notebook-tab--active' : 'notebook-tab'} onClick={() => { setTab('words'); setFeedback('') }}>
            <BookMarked size={18} aria-hidden="true" /> Слова <span>{words.length}</span>
          </button>
          <button type="button" role="tab" aria-selected={tab === 'rules'} className={tab === 'rules' ? 'notebook-tab notebook-tab--active' : 'notebook-tab'} onClick={() => { setTab('rules'); setFeedback('') }}>
            <FileText size={18} aria-hidden="true" /> Правила <span>{rules.length}</span>
          </button>
        </div>

        {tab === 'words' ? (
          <div className="notebook-panel" role="tabpanel">
            <form className="notebook-form" onSubmit={submitWord}>
              <div className="notebook-form__row">
                <label><span>Слово или иероглиф</span><input value={word} onChange={(event) => setWord(event.target.value)} placeholder="Например: 入乡随俗" lang="zh-CN" /></label>
                <label><span>Пиньинь</span><input value={pinyin} onChange={(event) => setPinyin(event.target.value)} placeholder="Ваш вариант пиньиня" /></label>
              </div>
              <label><span>Перевод на русский</span><textarea value={translation} onChange={(event) => setTranslation(event.target.value)} placeholder="Напишите перевод самостоятельно" rows={2} /></label>
              <button className="button button--primary" type="submit"><Plus size={17} aria-hidden="true" /> Добавить слово</button>
            </form>

            <div className="notebook-list" aria-live="polite">
              {words.length === 0 ? <p className="notebook-empty">Пока нет сохранённых слов. Добавьте первое через форму выше.</p> : words.map((item) => (
                <article className="notebook-word" key={item.id}>
                  <div><strong lang="zh-CN">{item.word}</strong><span>{item.pinyin}</span><p>{item.translation}</p></div>
                  <button className="icon-button icon-button--small" type="button" onClick={() => onRemoveWord(item.id)} aria-label={`Удалить слово ${item.word}`} title="Удалить"><Trash2 size={17} aria-hidden="true" /></button>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="notebook-panel" role="tabpanel">
            <form className="notebook-form" onSubmit={submitRule}>
              <label><span>Точный фрагмент из текста</span><textarea value={ruleText} onChange={(event) => setRuleText(event.target.value)} placeholder="Например: 因为……所以…… или точная фраза из текста" rows={2} lang="zh-CN" /></label>
              <div className="notebook-form__row">
                <label><span>Тип правила</span><select value={ruleKind} onChange={(event) => setRuleKind(event.target.value as RuleKind)}><option value="new">Новое правило</option><option value="review">Старое правило</option></select></label>
                <label><span>Ваше объяснение</span><textarea value={ruleNote} onChange={(event) => setRuleNote(event.target.value)} placeholder="Комментарий или правило своими словами" rows={2} /></label>
              </div>
              <p className="notebook-form__hint">Фрагмент должен точно совпадать с текстом урока — тогда он будет подсвечен.</p>
              <button className="button button--primary" type="submit"><Plus size={17} aria-hidden="true" /> Добавить правило</button>
            </form>

            <div className="rule-legend rule-legend--notebook" aria-label="Обозначения цветов">
              <span><i className="rule-dot rule-dot--new" />Новые правила</span>
              <span><i className="rule-dot rule-dot--review" />Старые правила</span>
            </div>
            <div className="notebook-list" aria-live="polite">
              {rules.length === 0 ? <p className="notebook-empty">Пока нет сохранённых правил. Добавьте фрагмент из текста и выберите его тип.</p> : rules.map((rule) => (
                <article className={`notebook-rule notebook-rule--${rule.kind}`} key={rule.id}>
                  <div><span className="rule-kind">{rule.kind === 'new' ? 'Новое' : 'Старое'}</span><strong lang="zh-CN">{rule.text}</strong>{rule.note && <p>{rule.note}</p>}</div>
                  <button className="icon-button icon-button--small" type="button" onClick={() => onRemoveRule(rule.id)} aria-label={`Удалить правило ${rule.text}`} title="Удалить"><Trash2 size={17} aria-hidden="true" /></button>
                </article>
              ))}
            </div>
          </div>
        )}

        {feedback && <p className="notebook-feedback" role="status">{feedback}</p>}
      </DialogContent>
    </Dialog>
  )
}
