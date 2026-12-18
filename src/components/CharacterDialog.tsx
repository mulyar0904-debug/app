import { useState } from 'react'
import { PenLine, Play } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { getGrammarGuideForWord } from '@/data/grammar'
import GrammarPanel from './GrammarPanel'
import HanziPractice from './HanziPractice'
import SpeechCheck from './SpeechCheck'
import WordReference from './WordReference'
import type { CharacterSelection } from '@/data/lesson'

type CharacterDialogProps = {
  selection: CharacterSelection | null
  onClose: () => void
  onQuizComplete: (character: string) => void
}

export default function CharacterDialog({ selection, onClose, onQuizComplete }: CharacterDialogProps) {
  const [character, setCharacter] = useState(selection?.character ?? '')
  const [mode, setMode] = useState<'animate' | 'quiz'>('animate')

  if (!selection) return null

  const { item } = selection
  const characters = Array.from(item.word)
  const grammar = selection.grammar || getGrammarGuideForWord(item.word)

  return (
    <Dialog open={Boolean(selection)} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className={`character-dialog ${grammar ? 'character-dialog--grammar' : ''}`} onOpenAutoFocus={(event) => {
        const closeButton = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('[data-slot="dialog-close"]')
        if (closeButton) {
          event.preventDefault()
          closeButton.focus()
        }
      }}>
        <DialogHeader className="character-dialog__header">
          <DialogTitle className="character-dialog__title">
            <span lang="zh-CN">{item.word}</span>
            <span>{item.pinyin || 'Иероглиф из текста'}</span>
          </DialogTitle>
          <DialogDescription className="character-dialog__description">
            {item.translation}{item.part ? ` · ${item.part}` : ''}
          </DialogDescription>
        </DialogHeader>

        {grammar && <GrammarPanel grammar={grammar} />}

        <div className="character-dialog__layout">
          <div className="character-picker">
            <p className="character-picker__label">Выберите иероглиф</p>
            <div className="character-picker__list" role="group" aria-label="Иероглифы в слове">
              {characters.map((char, index) => (
                <button
                  key={`${char}-${index}`}
                  type="button"
                  className={`character-chip ${character === char ? 'character-chip--active' : ''}`}
                  onClick={() => { setCharacter(char); setMode('animate') }}
                  aria-pressed={character === char}
                  lang="zh-CN"
                >
                  {char}
                </button>
              ))}
            </div>
            <p className="character-picker__tip">Сначала посмотрите анимацию, затем перейдите к самостоятельному написанию.</p>
          </div>

          <div className="character-workspace">
            <div className="practice-tabs" role="tablist" aria-label="Режим тренировки">
              <button type="button" role="tab" aria-selected={mode === 'animate'} className={mode === 'animate' ? 'practice-tab practice-tab--active' : 'practice-tab'} onClick={() => setMode('animate')}>
                <Play size={17} aria-hidden="true" /> Порядок черт
              </button>
              <button type="button" role="tab" aria-selected={mode === 'quiz'} className={mode === 'quiz' ? 'practice-tab practice-tab--active' : 'practice-tab'} onClick={() => setMode('quiz')}>
                <PenLine size={17} aria-hidden="true" /> Проверка написания
              </button>
            </div>
            {character && <HanziPractice key={`${character}-${mode}`} character={character} mode={mode} onQuizComplete={onQuizComplete} />}
          </div>
        </div>

        <WordReference item={item} />
        <SpeechCheck key={item.word} target={item.word} pinyin={item.pinyin} />
      </DialogContent>
    </Dialog>
  )
}
