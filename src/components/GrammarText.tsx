import InteractiveText from '@/components/InteractiveText'
import { getGrammarGuide } from '@/data/grammar'
import type { CharacterSelection } from '@/data/lesson'

type GrammarTextProps = {
  text: string
  noteTitle: string
  sentence?: string
  onSelect: (selection: CharacterSelection) => void
}

export default function GrammarText({ text, noteTitle, sentence, onSelect }: GrammarTextProps) {
  return (
    <InteractiveText
      text={text}
      onSelect={(selection) => onSelect({
        ...selection,
        grammar: getGrammarGuide(noteTitle, sentence),
      })}
    />
  )
}
