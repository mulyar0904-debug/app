export type TextbookNote = {
  title: string
  titlePinyin: string
  titleRussian: string
  chinese: string
  pinyin: string
  russian: string
  simple: string[]
  simplePinyin: string[]
  examples: {
    chinese: string
    pinyin: string
    russian: string
  }[]
}

export const textbookNotes: TextbookNote[] = [
  {
    title: '因为……，所以……',
    titlePinyin: 'yīnwèi……, suǒyǐ……',
    titleRussian: 'потому что…, поэтому…',
    chinese: '“因为”表示原因，“所以”表示结果，共同构成因果复句。有时候“因为”和“所以”可以不同时出现。',
    pinyin: '“Yīnwèi” biǎoshì yuányīn, “suǒyǐ” biǎoshì jiéguǒ, gòngtóng gòuchéng yīnguǒ fùjù. Yǒu shíhou “yīnwèi” hé “suǒyǐ” kěyǐ bù tóngshí chūxiàn.',
    russian: '因为 обозначает причину, а 所以 — результат. Вместе они образуют причинно-следственное сложное предложение. Иногда 因为 и 所以 необязательно использовать одновременно.',
    simple: [
      '因为 называет причину, а 所以 — то, что из неё следует: 因为天气不好，所以运动会不开了 — «Из-за плохой погоды соревнования отменили».',
      'Можно оставить только одну часть конструкции: 他太忙，所以没来 — здесь причина названа без слова 因为.',
      'Не нужно механически переводить оба слова. В естественном русском предложении часто достаточно «потому что», «поэтому» или «из-за».',
    ],
    simplePinyin: [
      'Yīnwèi tiānqì bù hǎo, suǒyǐ yùndònghuì bù kāi le.',
      'Tā tài máng, suǒyǐ méi lái.',
      'yīnwèi / suǒyǐ',
    ],
    examples: [
      {
        chinese: '因为天气不好，所以运动会不开了。',
        pinyin: 'Yīnwèi tiānqì bù hǎo, suǒyǐ yùndònghuì bù kāi le.',
        russian: 'Из-за плохой погоды спортивные соревнования отменили.',
      },
      {
        chinese: '他太忙，所以没来。',
        pinyin: 'Tā tài máng, suǒyǐ méi lái.',
        russian: 'Он был слишком занят, поэтому не пришёл.',
      },
      {
        chinese: '因为一件小事，他就生气了。',
        pinyin: 'Yīnwèi yí jiàn xiǎo shì, tā jiù shēngqì le.',
        russian: 'Он рассердился из-за какого-то пустяка.',
      },
    ],
  },
  {
    title: '夜猫子',
    titlePinyin: 'yèmāozi',
    titleRussian: 'сова, человек, который поздно ложится спать',
    chinese: '口语里比喻经常睡得很晚的人。',
    pinyin: 'Kǒuyǔ lǐ bǐyù jīngcháng shuì de hěn wǎn de rén.',
    russian: 'В разговорной речи так образно называют человека, который часто ложится спать очень поздно.',
    simple: [
      '夜猫子 — это разговорное название человека, который любит бодрствовать ночью и поздно ложится спать.',
      'Слово не обязательно осуждает человека: его можно использовать дружелюбно о себе или о знакомом.',
      'Например, 我是个夜猫子 буквально сообщает: «Я сова», то есть «Я обычно поздно ложусь».',
    ],
    simplePinyin: [
      'yèmāozi / shuìjiào',
      'yèmāozi',
      'Wǒ shì ge yèmāozi.',
    ],
    examples: [
      {
        chinese: '他是个夜猫子，常常夜里三四点钟才睡觉。',
        pinyin: 'Tā shì ge yèmāozi, chángcháng yèlǐ sān sì diǎnzhōng cái shuìjiào.',
        russian: 'Он сова: часто ложится спать только в три или четыре часа ночи.',
      },
    ],
  },
  {
    title: '却',
    titlePinyin: 'què',
    titleRussian: 'однако, но, всё же',
    chinese: '副词，表示转折。用在动词、形容词前。',
    pinyin: 'Fùcí, biǎoshì zhuǎnzhé. Yòng zài dòngcí, xíngróngcí qián.',
    russian: '却 — наречие, которое выражает противопоставление. Оно ставится перед глаголом или прилагательным.',
    simple: [
      '却 показывает неожиданный контраст: результат отличается от того, чего можно было ожидать.',
      'Оно обычно стоит перед глаголом или прилагательным: 文章虽然短，却很难 — «Статья хоть и короткая, но трудная».',
      '却 часто усиливает вторую часть фразы с 虽然: «хотя…, но всё же…». В русском переводе его можно передать словами «но», «однако», «всё же».',
    ],
    simplePinyin: [
      'què / zhuǎnzhé',
      'Wénzhāng suīrán duǎn, què hěn nán.',
      'què / suīrán',
    ],
    examples: [
      {
        chinese: '文章虽然短，却很难。',
        pinyin: 'Wénzhāng suīrán duǎn, què hěn nán.',
        russian: 'Статья хотя и короткая, но очень трудная.',
      },
      {
        chinese: '我虽然知道这个字的意思，却不知道怎么读。',
        pinyin: 'Wǒ suīrán zhīdào zhè ge zì de yìsi, què bù zhīdào zěnme dú.',
        russian: 'Хотя я знаю значение этого иероглифа, я не знаю, как его произносить.',
      },
    ],
  },
]
