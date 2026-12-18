export type NotePracticeAnswer = {
  accepted: string[]
  sample: {
    chinese: string
    pinyin: string
    russian: string
  }
}

export const notePracticeAnswers: NotePracticeAnswer[][] = [
  [
    {
      accepted: ['我带着伞呢', '我带着伞', '我带着呢'],
      sample: {
        chinese: '我带着伞呢。',
        pinyin: 'Wǒ dàizhe sǎn ne.',
        russian: 'Я взял зонт с собой.',
      },
    },
    {
      accepted: ['等着我呢', '等我呢'],
      sample: {
        chinese: '等着我呢。',
        pinyin: 'Děngzhe wǒ ne.',
        russian: 'Ждут меня.',
      },
    },
    {
      accepted: ['我听着呢', '我正听着呢', '我在听着呢'],
      sample: {
        chinese: '我听着呢。',
        pinyin: 'Wǒ tīngzhe ne.',
        russian: 'Я слушаю.',
      },
    },
  ],
  [
    {
      accepted: ['你不是不知道不吃早饭对身体不好'],
      sample: {
        chinese: '你不是不知道不吃早饭对身体不好。',
        pinyin: 'Nǐ bùshì bù zhīdào bù chī zǎofàn duì shēntǐ bù hǎo.',
        russian: 'Ты ведь знаешь, что не завтракать вредно для здоровья.',
      },
    },
    {
      accepted: ['明天的活动很重要，我不能不参加', '我不能不参加明天的活动'],
      sample: {
        chinese: '明天的活动很重要，我不能不参加。',
        pinyin: 'Míngtiān de huódòng hěn zhòngyào, wǒ bù néng bù cānjiā.',
        russian: 'Завтрашнее мероприятие очень важное, я не могу его пропустить.',
      },
    },
    {
      accepted: ['他不是不努力，可是因为学习方法不对，进步不快', '他不是不努力，但是因为学习方法不对，进步不快'],
      sample: {
        chinese: '他不是不努力，可是因为学习方法不对，进步不快。',
        pinyin: 'Tā bùshì bù nǔlì, kěshì yīnwèi xuéxí fāngfǎ bù duì, jìnbù bù kuài.',
        russian: 'Он старается, но из-за неправильного метода обучения прогрессирует медленно.',
      },
    },
    {
      accepted: ['我不是没给你打过电话，但你都不在', '我真的不是没给你打过电话，但你都不在'],
      sample: {
        chinese: '我不是没给你打过电话，但你都不在。',
        pinyin: 'Wǒ bùshì méi gěi nǐ dǎ guo diànhuà, dàn nǐ dōu bù zài.',
        russian: 'Я ведь звонил тебе, но тебя всё время не было на месте.',
      },
    },
  ],
  [
    {
      accepted: ['而是没有时间', '而是我没时间', '而是我太忙了', '而是去不了'],
      sample: {
        chinese: '而是没有时间。',
        pinyin: 'Érshì méiyǒu shíjiān.',
        russian: 'Просто у меня нет времени.',
      },
    },
    {
      accepted: ['不是因为路上堵车', '不是路上堵车', '他不是因为路上堵车'],
      sample: {
        chinese: '不是因为路上堵车。',
        pinyin: 'Bùshì yīnwèi lùshang dǔchē.',
        russian: 'Дело не в пробках на дороге.',
      },
    },
    {
      accepted: ['而是下个星期三', '而是这个星期四', '而是星期五'],
      sample: {
        chinese: '而是下个星期三。',
        pinyin: 'Érshì xià ge xīngqīsān.',
        russian: 'А в следующую среду.',
      },
    },
    {
      accepted: ['她不是病了', '她没病', '不是她病了', '不是病了'],
      sample: {
        chinese: '她不是病了。',
        pinyin: 'Tā bùshì bìng le.',
        russian: 'Она не больна.',
      },
    },
  ],
]
