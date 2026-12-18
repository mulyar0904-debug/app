import type { RuleHighlight } from '@/hooks/useAuthorContent'

export type LessonGrammarHighlight = RuleHighlight & {
  targetId: string
  marker: string
}

export const lessonGrammarHighlights: LessonGrammarHighlight[] = [
  {
    id: 'lesson-grammar-zhe-main',
    marker: '4',
    text: '别人正上着课呢',
    kind: 'new',
    note: '正 + глагол + 着 + …呢 — действие происходит прямо сейчас',
    targetId: 'comprehensive-note-1',
  },
  {
    id: 'lesson-grammar-zhe-rain',
    marker: '4',
    text: '外面正下着雨呢',
    kind: 'new',
    note: '正 + глагол + 着 + …呢 — действие происходит прямо сейчас',
    targetId: 'comprehensive-note-1',
  },
  {
    id: 'lesson-grammar-zhe-carry',
    marker: '4',
    text: '我带着呢',
    kind: 'new',
    note: 'Глагол + 着 — продолжающееся действие или состояние',
    targetId: 'comprehensive-note-1',
  },
  {
    id: 'lesson-grammar-double-negation',
    marker: '5',
    text: '我还不能不感谢它',
    kind: 'new',
    note: '不能不 — двойное отрицание с усиленным утвердительным смыслом',
    targetId: 'comprehensive-note-2',
  },
  {
    id: 'lesson-grammar-not-but',
    marker: '6',
    text: '有些中国人和我见面不是问好，而是问一些奇怪的问题',
    kind: 'new',
    note: '不是 A，而是 B — отвергается вариант A и подчёркивается правильный вариант B',
    targetId: 'comprehensive-note-3',
  },
  {
    id: 'lesson-grammar-cause',
    marker: '1',
    text: '因为',
    kind: 'new',
    note: '因为 вводит причину; 所以 может быть опущено',
    targetId: 'textbook-note-1',
  },
  {
    id: 'lesson-grammar-result',
    marker: '1',
    text: '所以',
    kind: 'new',
    note: '所以 вводит результат или следствие',
    targetId: 'textbook-note-1',
  },
  {
    id: 'lesson-grammar-night-owl',
    marker: '2',
    text: '夜猫子',
    kind: 'new',
    note: 'Разговорное название человека, который поздно ложится спать',
    targetId: 'textbook-note-2',
  },
  {
    id: 'lesson-grammar-contrast',
    marker: '3',
    text: '却',
    kind: 'new',
    note: '却 — наречие противопоставления перед глаголом или прилагательным',
    targetId: 'textbook-note-3',
  },
]
