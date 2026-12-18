import { Fragment } from 'react'
import { allVocabulary } from '@/data/extraVocabulary'
import { type CharacterSelection, type VocabularyItem } from '@/data/lesson'
import type { RuleHighlight } from '@/hooks/useAuthorContent'

type InteractiveTextProps = {
  text: string
  onSelect: (selection: CharacterSelection) => void
  rules?: RuleHighlight[]
  onRuleSelect?: (rule: RuleHighlight) => void
}

type TextMatcher = {
  value: string
  item?: VocabularyItem
  rule?: RuleHighlight
}

type TextToken = TextMatcher & {
  suffix?: string
}

const isHan = (character: string) => /\p{Script=Han}/u.test(character)
const isClosingPunctuation = (character: string) => /[，。！？：；、,.!?;:”’》）】]/u.test(character)

export default function InteractiveText({ text, onSelect, rules = [], onRuleSelect }: InteractiveTextProps) {
  const tokens: TextToken[] = []
  let remaining = text
  const matchers: TextMatcher[] = [
    ...rules.map((rule) => ({ value: rule.text, rule })),
    ...allVocabulary.map((item) => ({ value: item.word, item })),
  ].sort((a: TextMatcher, b: TextMatcher) => b.value.length - a.value.length)

  while (remaining) {
    let earliestIndex = remaining.length
    let matched: { value: string; item?: VocabularyItem; rule?: RuleHighlight } | undefined

    for (const matcher of matchers) {
      const index = remaining.indexOf(matcher.value)
      if (index !== -1 && index < earliestIndex) {
        earliestIndex = index
        matched = matcher
      }
    }

    if (!matched) {
      tokens.push({ value: remaining })
      break
    }
    if (earliestIndex > 0) tokens.push({ value: remaining.slice(0, earliestIndex) })
    tokens.push({ value: matched.value, item: matched.item, rule: matched.rule })
    remaining = remaining.slice(earliestIndex + matched.value.length)
  }

  // Keep closing punctuation in the same unbreakable unit as the preceding glyph.
  for (let index = 1; index < tokens.length; index++) {
    const token = tokens[index]
    if (token.item || token.rule) continue
    const leadingPunctuation = token.value.match(/^[，。！？：；、,.!?;:”’》）】]+/u)?.[0]
    if (!leadingPunctuation) continue
    tokens[index - 1].suffix = `${tokens[index - 1].suffix || ''}${leadingPunctuation}`
    token.value = token.value.slice(leadingPunctuation.length)
  }

  return (
    <>
      {tokens.filter((token) => token.value || token.item || token.rule).map((token, tokenIndex) => {
        if (token.rule) {
          const isLessonGrammar = token.rule.id.startsWith('lesson-grammar-')
          const kindLabel = isLessonGrammar ? `Правило ${token.rule.marker || ''}` : token.rule.kind === 'new' ? 'Новое правило' : 'Старое правило'
          return (
            <span className="text-unit" key={`${token.value}-${tokenIndex}`}>
              <button
                type="button"
                className={`text-character rule-highlight ${isLessonGrammar ? 'rule-highlight--lesson' : `rule-highlight--${token.rule.kind}`}`}
                onClick={() => onRuleSelect?.(token.rule!)}
                aria-label={`${kindLabel}: ${token.value}. ${isLessonGrammar ? 'Перейти к объяснению' : 'Открыть в моих материалах'}`}
                title={token.rule.note || kindLabel}
                lang="zh-CN"
              >
                <span className="rule-highlight__text">{token.value}</span>
                {isLessonGrammar && token.rule.marker && <sup className="grammar-marker" aria-hidden="true">{token.rule.marker}</sup>}
              </button>
              {token.suffix}
            </span>
          )
        }

        if (token.item) {
          const isExtraWord = token.item.id >= 1000
          const className = [
            'text-character',
            isExtraWord ? '' : 'text-character--word',
          ].filter(Boolean).join(' ')
          return (
            <span className="text-unit" key={`${token.value}-${tokenIndex}`}>
              <button
                type="button"
                className={className}
                onClick={() => onSelect({ item: token.item!, character: Array.from(token.item!.word)[0] })}
                aria-label={`${token.value}. ${token.item.pinyin}. ${token.item.translation}. Открыть интерактивную карточку`}
                title={`${token.item.pinyin} — ${token.item.translation}`}
                lang="zh-CN"
              >
                {token.value}
              </button>
              {token.suffix}
            </span>
          )
        }

        const characters = Array.from(`${token.value}${token.suffix || ''}`)
        const parts = []
        for (let index = 0; index < characters.length; index++) {
          const character = characters[index]
          if (!isHan(character)) {
            parts.push(<Fragment key={`${character}-${tokenIndex}-${index}`}>{character}</Fragment>)
            continue
          }

          let suffix = ''
          while (index + 1 < characters.length && isClosingPunctuation(characters[index + 1])) {
            suffix += characters[index + 1]
            index += 1
          }
          const knownCharacter = allVocabulary.find((entry) => entry.word === character)
          const item: VocabularyItem = knownCharacter || {
            id: 0,
            word: character,
            pinyin: '',
            part: '',
            translation: 'Отдельный иероглиф из учебного материала; перевод зависит от слова',
          }
          parts.push(
            <span className="text-unit" key={`${character}-${tokenIndex}-${index}`}>
              <button
                type="button"
                className="text-character"
                onClick={() => onSelect({ item, character })}
                aria-label={`Иероглиф ${character}. Открыть тренировку`}
                lang="zh-CN"
              >
                {character}
              </button>
              {suffix}
            </span>,
          )
        }
        return parts
      })}
    </>
  )
}
