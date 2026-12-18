export type ExerciseContent = {
  chinese: string
  pinyin: string
  russian: string
}

export type ComprehensiveItem = {
  id: string
  parts: string[]
  pinyin: string
  translation: string
  multiline?: boolean
}

export type ComprehensiveSection = {
  id: string
  title: ExerciseContent
  description?: ExerciseContent
  wordBank?: ExerciseContent
  items: ComprehensiveItem[]
}

export const exerciseOne: ComprehensiveSection = {
  id: 'exercise-1',
  title: {
    chinese: '一、选词填空',
    pinyin: 'Yī, xuǎncí tiánkòng.',
    russian: '1. Выберите подходящие слова и заполните пропуски.',
  },
  description: {
    chinese: '“教室”的“室”是屋子的意思，可以组成的词有：办公室／图书室／会客室／会议室／浴室／室外……试着选择合适的词填到括号里。',
    pinyin: '“Jiàoshì” de “shì” shì wūzi de yìsi, kěyǐ zǔchéng de cí yǒu: bàngōngshì / túshūshì / huìkèshì / huìyìshì / yùshì / shìwài…… Shìzhe xuǎnzé héshì de cí tián dào kuòhào lǐ.',
    russian: 'Иероглиф 室 в слове 教室 означает «комната». С ним образуются слова: 办公室 — кабинет, 图书室 — библиотека, 会客室 — комната для гостей, 会议室 — переговорная, 浴室 — ванная, 室外 — на улице. Выберите подходящие слова и вставьте их в пропуски.',
  },
  items: [
    {
      id: '1-1',
      parts: ['1. 房间里没有（', '），洗澡不太方便。'],
      pinyin: 'Fángjiān lǐ méiyǒu ____, xǐzǎo bù tài fāngbiàn.',
      translation: 'В комнате нет ____, мыться не очень удобно.',
    },
    {
      id: '1-2',
      parts: ['2. 我去留学生（', '）报名。'],
      pinyin: 'Wǒ qù liúxuéshēng ____ bàomíng.',
      translation: 'Я иду регистрироваться в ____ для иностранных студентов.',
    },
    {
      id: '1-3',
      parts: ['3. （', '）里正在开会呢。'],
      pinyin: '____ lǐ zhèngzài kāihuì ne.',
      translation: 'В ____ сейчас идёт собрание.',
    },
    {
      id: '1-4',
      parts: ['4. 今天，（', '）里的人很多。'],
      pinyin: 'Jīntiān, ____ lǐ de rén hěn duō.',
      translation: 'Сегодня в ____ много людей.',
    },
    {
      id: '1-5',
      parts: ['5. A：小刘，有人找你。\nB：在哪儿呢？\nA：在（', '）。'],
      pinyin: 'A: Xiǎo Liú, yǒurén zhǎo nǐ.\nB: Zài nǎr ne?\nA: Zài ____.',
      translation: '— Сяо Лю, тебя кто-то ищет.\n— Где?\n— В ____.',
    },
    {
      id: '1-6',
      parts: ['6. 下课以后，最好做做（', '）活动。'],
      pinyin: 'Xiàkè yǐhòu, zuìhǎo zuòzuo ____ huódòng.',
      translation: 'После занятий лучше провести ____ мероприятие.',
    },
  ],
}

export const matchingExercise = {
  title: {
    chinese: '二、把下面左边带有“室”的词语和右边对词语的解释连线',
    pinyin: 'Èr, bǎ xiàmiàn zuǒbiān dài yǒu “shì” de cíyǔ hé yòubiān duì cíyǔ de jiěshì liánxiàn.',
    russian: '2. Соедините слова с иероглифом 室 слева с их объяснениями справа.',
  },
  words: [
    { id: '2-1', chinese: '室友', pinyin: 'shìyǒu', russian: 'сосед по комнате' },
    { id: '2-2', chinese: '室外', pinyin: 'shìwài', russian: 'на улице, вне помещения' },
    { id: '2-3', chinese: '阅览室', pinyin: 'yuèlǎnshì', russian: 'читальный зал' },
    { id: '2-4', chinese: '卧室', pinyin: 'wòshì', russian: 'спальня' },
  ],
  definitions: [
    { id: 'a', chinese: '屋子外面', pinyin: 'wūzi wàimiàn', russian: 'снаружи комнаты' },
    { id: 'b', chinese: '同屋', pinyin: 'tóngwū', russian: 'человек, живущий в одной комнате' },
    { id: 'c', chinese: '睡觉的房间', pinyin: 'shuìjiào de fángjiān', russian: 'комната для сна' },
    { id: 'd', chinese: '看书报或杂志的房间', pinyin: 'kàn shū bào huò zázhì de fángjiān', russian: 'комната для чтения книг, газет или журналов' },
  ],
}

export const exerciseThree: ComprehensiveSection = {
  id: 'exercise-3',
  title: {
    chinese: '三、选择课文中学过的下列词语填空',
    pinyin: 'Sān, xuǎnzé kèwén zhōng xué guo de xiàliè cíyǔ tiánkòng.',
    russian: '3. Заполните пропуски следующими словами, изученными в тексте.',
  },
  wordBank: {
    chinese: '不好意思 · 为了 · 感谢 · 有些 · 对话 · 肯定 · 挺 · 回答 · 适应',
    pinyin: 'bù hǎoyìsi · wèile · gǎnxiè · yǒuxiē · duìhuà · kěndìng · tǐng · huídá · shìyìng',
    russian: 'неловко · ради, для · благодарить · некоторые · диалог · наверняка · довольно · отвечать · адаптироваться',
  },
  items: [
    {
      id: '3-1',
      parts: ['1. （', '）学习汉语，我来到了中国。'],
      pinyin: '____ xuéxí Hànyǔ, wǒ lái dào le Zhōngguó.',
      translation: '____ изучения китайского языка я приехал в Китай.',
    },
    {
      id: '3-2',
      parts: ['2. 我来晚了，真（', '）！'],
      pinyin: 'Wǒ lái wǎn le, zhēn ____!',
      translation: 'Я опоздал, мне очень ____!',
    },
    {
      id: '3-3',
      parts: ['3. 您给了我很多帮助，太（', '）了！'],
      pinyin: 'Nín gěi le wǒ hěn duō bāngzhù, tài ____ le!',
      translation: 'Вы мне очень помогли, я очень ____!',
    },
    {
      id: '3-4',
      parts: ['4. 周末，（', '）人喜欢去郊游，（', '）人喜欢在家里休息。'],
      pinyin: 'Zhōumò, ____ rén xǐhuan qù jiāoyóu, ____ rén xǐhuan zài jiā lǐ xiūxi.',
      translation: 'В выходные ____ люди любят ездить на природу, а ____ люди любят отдыхать дома.',
    },
    {
      id: '3-5',
      parts: ['5. 请听下面的（', '），然后（', '）问题。'],
      pinyin: 'Qǐng tīng xiàmiàn de ____, ránhòu ____ wèntí.',
      translation: 'Прослушайте следующий ____, затем ____ на вопросы.',
    },
    {
      id: '3-6',
      parts: ['6. 我刚来北京，还不太（', '）这里的生活。'],
      pinyin: 'Wǒ gāng lái Běijīng, hái bù tài ____ zhèlǐ de shēnghuó.',
      translation: 'Я только приехал в Пекин и ещё не совсем ____ к здешней жизни.',
    },
    {
      id: '3-7',
      parts: ['7. 他说来，就（', '）会来，我们再等一会儿吧。'],
      pinyin: 'Tā shuō lái, jiù ____ huì lái, wǒmen zài děng yíhuìr ba.',
      translation: 'Он сказал, что придёт, значит, ____ придёт. Давайте подождём ещё немного.',
    },
    {
      id: '3-8',
      parts: ['8. 老师说，我口语（', '）好的，可是听力不太好。'],
      pinyin: 'Lǎoshī shuō, wǒ kǒuyǔ ____ hǎo de, kěshì tīnglì bù tài hǎo.',
      translation: 'Учитель сказал, что моя устная речь ____ хорошая, но понимание на слух не очень хорошее.',
    },
  ],
}

export const exerciseFive: ComprehensiveSection = {
  id: 'exercise-5',
  title: {
    chinese: '五、用指定词语改写句子',
    pinyin: 'Wǔ, yòng zhǐdìng cíyǔ gǎixiě jùzi.',
    russian: '5. Перепишите предложения с указанными словами и конструкциями.',
  },
  items: [
    {
      id: '5-1',
      parts: ['1. 他说来，就一定会来。（不会不）', ''],
      pinyin: 'Tā shuō lái, jiù yídìng huì lái. (bù huì bù)',
      translation: 'Он сказал, что придёт, значит, обязательно придёт. Используйте 不会不.',
      multiline: true,
    },
    {
      id: '5-2',
      parts: ['2. 应该说对不起的是我，不是你。（不是……，而是……）', ''],
      pinyin: 'Yīnggāi shuō duìbuqǐ de shì wǒ, bùshì nǐ. (bùshì……, érshì……)',
      translation: 'Извиниться должен я, а не ты. Используйте 不是……，而是…….',
      multiline: true,
    },
    {
      id: '5-3',
      parts: ['3. 我正在开车，不能给你打电话。（着）', ''],
      pinyin: 'Wǒ zhèngzài kāichē, bù néng gěi nǐ dǎ diànhuà. (zhe)',
      translation: 'Я сейчас веду машину и не могу тебе позвонить. Используйте 着.',
      multiline: true,
    },
    {
      id: '5-4',
      parts: ['4. 我的汉语听力不太好，经常听错。（因为……，所以……）', ''],
      pinyin: 'Wǒ de Hànyǔ tīnglì bù tài hǎo, jīngcháng tīng cuò. (yīnwèi……, suǒyǐ……)',
      translation: 'Я не очень хорошо понимаю китайскую речь на слух и часто слышу неправильно. Используйте 因为……，所以…….',
      multiline: true,
    },
  ],
}

export const exerciseSix: ComprehensiveSection = {
  id: 'exercise-6',
  title: {
    chinese: '六、根据提示完成对话',
    pinyin: 'Liù, gēnjù tíshì wánchéng duìhuà.',
    russian: '6. Завершите диалоги, используя подсказки.',
  },
  items: [
    {
      id: '6-1',
      parts: ['1. A：你上课怎么不发言呢？\nB：因为怕说错，所以', '。（不好意思）'],
      pinyin: 'A: Nǐ shàngkè zěnme bù fāyán ne?\nB: Yīnwèi pà shuōcuò, suǒyǐ ____. (bù hǎoyìsi)',
      translation: '— Почему ты не выступаешь на занятии?\n— Потому что боюсь сказать неправильно, поэтому ____. Используйте 不好意思.',
    },
    {
      id: '6-2',
      parts: ['2. A：马克怎么还没来呢？\nB：', '。（因为……，所以……）'],
      pinyin: 'A: Mǎkè zěnme hái méi lái ne?\nB: ____. (yīnwèi……, suǒyǐ……)',
      translation: '— Почему Марк ещё не пришёл?\n— ____. Используйте 因为……，所以…….',
    },
    {
      id: '6-3',
      parts: ['3. A：飞机是1点半起飞吗？\nB：', '，而是7点半起飞。（不是……）'],
      pinyin: 'A: Fēijī shì yī diǎn bàn qǐfēi ma?\nB: ____, érshì qī diǎn bàn qǐfēi. (bùshì……)',
      translation: '— Самолёт вылетает в 1:30?\n— ____, а вылетает в 7:30. Используйте 不是…….',
    },
    {
      id: '6-4',
      parts: ['4. A：我送给她巧克力，她会喜欢吗？\nB：她最爱吃巧克力，', '。（不会不）'],
      pinyin: 'A: Wǒ sòng gěi tā qiǎokèlì, tā huì xǐhuan ma?\nB: Tā zuì ài chī qiǎokèlì, ____. (bù huì bù)',
      translation: '— Если я подарю ей шоколад, ей понравится?\n— Она больше всего любит шоколад, ____. Используйте 不会不.',
    },
  ],
}

export const exerciseSevenQuestions: ComprehensiveSection = {
  id: 'exercise-7-questions',
  title: {
    chinese: '七、情境表达',
    pinyin: 'Qī, qíngjìng biǎodá.',
    russian: '7. Выражения для разных ситуаций.',
  },
  description: {
    chinese: '1. 下面的句子在什么情况下可以说？',
    pinyin: 'Xiàmiàn de jùzi zài shénme qíngkuàng xià kěyǐ shuō?',
    russian: 'В каких ситуациях можно сказать следующие фразы? Напишите ответ.',
  },
  items: [
    {
      id: '7-1-1',
      parts: ['（1）吃饭了吗？', ''],
      pinyin: 'Chīfàn le ma?',
      translation: 'Ты поел? В какой ситуации говорят эту фразу?',
      multiline: true,
    },
    {
      id: '7-1-2',
      parts: ['（2）不早了，我该走了。', ''],
      pinyin: 'Bù zǎo le, wǒ gāi zǒu le.',
      translation: 'Уже поздно, мне пора идти. В какой ситуации говорят эту фразу?',
      multiline: true,
    },
    {
      id: '7-1-3',
      parts: ['（3）去上课呀？', ''],
      pinyin: 'Qù shàngkè ya?',
      translation: 'Идёшь на занятия? В какой ситуации говорят эту фразу?',
      multiline: true,
    },
  ],
}

export const exerciseSevenAnswers: ComprehensiveSection = {
  id: 'exercise-7-answers',
  title: {
    chinese: '2. 下面的情境下该怎么说？',
    pinyin: 'Xiàmiàn de qíngjìng xià gāi zěnme shuō?',
    russian: 'Что нужно сказать в следующих ситуациях? Напишите подходящую фразу.',
  },
  items: [
    {
      id: '7-2-1',
      parts: ['（1）如果不马上走，就要迟到了，怎么说？（该……了）', ''],
      pinyin: 'Rúguǒ bù mǎshàng zǒu, jiù yào chídào le, zěnme shuō? (gāi……le)',
      translation: 'Если не уйти сейчас, можно опоздать. Что сказать? Используйте 该……了.',
      multiline: true,
    },
    {
      id: '7-2-2',
      parts: ['（2）有人提醒你别忘了带照相机，你带了，该怎么说？（着）', ''],
      pinyin: 'Yǒurén tíxǐng nǐ bié wàng le dài zhàoxiàngjī, nǐ dài le, gāi zěnme shuō? (zhe)',
      translation: 'Кто-то напоминает тебе не забыть фотоаппарат, но ты его взял. Что ответить? Используйте 着.',
      multiline: true,
    },
    {
      id: '7-2-3',
      parts: ['（3）告诉朋友你一定来参加晚会，让他放心。（不会不）', ''],
      pinyin: 'Gàosu péngyou nǐ yídìng lái cānjiā wǎnhuì, ràng tā fàngxīn. (bù huì bù)',
      translation: 'Скажи другу, что обязательно придёшь на вечеринку, чтобы он не волновался. Используйте 不会不.',
      multiline: true,
    },
  ],
}

export const exerciseEight: ComprehensiveSection = {
  id: 'exercise-8',
  title: {
    chinese: '八、根据课文内容完成对话',
    pinyin: 'Bā, gēnjù kèwén nèiróng wánchéng duìhuà.',
    russian: '8. Завершите диалог по содержанию текста.',
  },
  items: [
    {
      id: '8-dialogue',
      parts: [
        'A：我刚来中国的时候，',
        '。\nB：是吗？都有什么事情觉得不习惯呢？\nA：我不习惯的有两件事，一个是',
        '，还有一个是',
        '。\nB：八点上课有什么不习惯的？\nA：因为',
        '，所以',
        '。后来我',
        '，现在',
        '了。\nB：那，你为什么对中国人打招呼的方式不习惯呢？\nA：中国人见面不是',
        '，而是',
        '，比如',
        '。\nB：我觉得挺亲切的。\nA：可是我开始的时候',
        '，现在',
        '。\nB：看来你已经“入乡随俗”了。',
      ],
      pinyin: 'A: Wǒ gāng lái Zhōngguó de shíhou, ____.\nB: Shì ma? Dōu yǒu shénme shìqing juéde bù xíguàn ne?\nA: Wǒ bù xíguàn de yǒu liǎng jiàn shì, yí ge shì ____, hái yǒu yí ge shì ____.\nB: Bā diǎn shàngkè yǒu shénme bù xíguàn de?\nA: Yīnwèi ____, suǒyǐ ____. Hòulái wǒ ____, xiànzài ____ le.\nB: Nà, nǐ wèishénme duì Zhōngguórén dǎ zhāohu de fāngshì bù xíguàn ne?\nA: Zhōngguórén jiànmiàn bùshì ____, érshì ____, bǐrú ____.\nB: Wǒ juéde tǐng qīnqiè de.\nA: Kěshì wǒ kāishǐ de shíhou ____, xiànzài ____.\nB: Kànlái nǐ yǐjīng “rù xiāng suí sú” le.',
      translation: '— Когда я только приехал в Китай, ____.\n— Правда? К чему тебе было непривычно?\n— Мне было непривычно две вещи: во-первых, ____, а во-вторых, ____.\n— Что непривычного в занятиях в восемь?\n— Потому что ____, поэтому ____. Потом я ____, а теперь ____.\n— А почему тебе был непривычен китайский способ здороваться?\n— Китайцы при встрече не ____, а ____, например, ____.\n— Мне это кажется довольно дружелюбным.\n— Но сначала я ____, а теперь ____.\n— Похоже, ты уже следуешь местным обычаям.',
    },
  ],
}
