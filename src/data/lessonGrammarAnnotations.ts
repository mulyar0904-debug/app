export type LessonGrammarAnnotationTarget = {
  text: string
  marker: string
  targetId: string
  note: string
  matchAll?: boolean
  context?: string
}

const causeNote = '因为……所以…… — причина и следствие'
const zheNote = 'Глагол + 着 — продолжающееся действие или состояние'

export const lessonGrammarPinyinHighlights: LessonGrammarAnnotationTarget[] = [
  { text: 'Yīnwèi', marker: '1', targetId: 'textbook-note-1', note: causeNote, matchAll: true },
  { text: 'yīnwèi', marker: '1', targetId: 'textbook-note-1', note: causeNote },
  { text: 'suǒyǐ', marker: '1', targetId: 'textbook-note-1', note: causeNote },
  { text: 'yèmāozi', marker: '2', targetId: 'textbook-note-2', note: '夜猫子 — человек, который поздно ложится спать' },
  { text: 'què', marker: '3', targetId: 'textbook-note-3', note: '却 — противопоставление' },
  { text: 'biérén zhèng shàngzhe kè ne', marker: '4', targetId: 'comprehensive-note-1', note: zheNote },
  { text: 'Wàimiàn zhèng xiàzhe yǔ ne', marker: '4', targetId: 'comprehensive-note-1', note: zheNote },
  { text: 'wǒ dàizhe ne', marker: '4', targetId: 'comprehensive-note-1', note: zheNote },
  { text: 'wǒ hái bù néng bù gǎnxiè tā', marker: '5', targetId: 'comprehensive-note-2', note: '不能不 — двойное отрицание' },
  { text: 'Yǒuxiē Zhōngguórén hé wǒ jiànmiàn bùshì wènhǎo, érshì wèn yìxiē qíguài de wèntí', marker: '6', targetId: 'comprehensive-note-3', note: '不是 A，而是 B — отрицание варианта A и выбор варианта B' },
]

export const lessonGrammarRussianHighlights: LessonGrammarAnnotationTarget[] = [
  { text: 'поэтому', marker: '1', targetId: 'textbook-note-1', note: causeNote },
  { text: 'Благодаря', marker: '1', targetId: 'textbook-note-1', note: causeNote },
  { text: 'потому что', marker: '1', targetId: 'textbook-note-1', note: causeNote },
  { text: 'сова', marker: '2', targetId: 'textbook-note-2', note: '夜猫子 — человек, который поздно ложится спать' },
  { text: 'Но', marker: '3', targetId: 'textbook-note-3', note: '却 — противопоставление', context: 'Но теперь' },
  { text: 'остальные уже занимались', marker: '4', targetId: 'comprehensive-note-1', note: zheNote },
  { text: 'На улице дождь', marker: '4', targetId: 'comprehensive-note-1', note: zheNote },
  { text: 'взял', marker: '4', targetId: 'comprehensive-note-1', note: zheNote, context: 'Спасибо, взял' },
  { text: 'я всё же не могу не быть благодарен ему', marker: '5', targetId: 'comprehensive-note-2', note: '不能不 — двойное отрицание' },
  { text: 'Некоторые китайцы при встрече не просто приветствуют меня, а задают странные вопросы.', marker: '6', targetId: 'comprehensive-note-3', note: '不是 A，而是 B — отрицание варианта A и выбор варианта B' },
]
