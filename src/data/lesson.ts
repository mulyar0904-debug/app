import type { GrammarSelection } from '@/data/grammar'

export type VocabularyItem = {
  id: number
  word: string
  pinyin: string
  part: string
  translation: string
}

export type CharacterSelection = {
  item: VocabularyItem
  character: string
  grammar?: GrammarSelection
}

export type LessonAnnotation = {
  pinyin: string
  translation: string
}

export const vocabulary: VocabularyItem[] = [
  { id: 1, word: '入乡随俗', pinyin: 'rù xiāng suí sú', part: 'идиома', translation: 'следовать местным обычаям, приспосабливаться к местной жизни' },
  { id: 2, word: '渐渐', pinyin: 'jiànjiàn', part: 'нареч.', translation: 'постепенно, мало-помалу' },
  { id: 3, word: '迟到', pinyin: 'chídào', part: 'гл.', translation: 'опаздывать' },
  { id: 4, word: '着', pinyin: 'zhe', part: 'частица', translation: 'показывает длящееся действие или состояние после глагола или прилагательного' },
  { id: 5, word: '不好意思', pinyin: 'bù hǎoyìsi', part: '', translation: 'неловко, стыдно; извините' },
  { id: 6, word: '为了', pinyin: 'wèile', part: 'предлог', translation: 'ради, для, в целях' },
  { id: 7, word: '闹钟', pinyin: 'nàozhōng', part: 'сущ.', translation: 'будильник' },
  { id: 8, word: '懒虫', pinyin: 'lǎnchóng', part: 'сущ.', translation: 'лентяй, соня' },
  { id: 9, word: '该', pinyin: 'gāi', part: 'мод. гл.', translation: 'должен, следует' },
  { id: 10, word: '感谢', pinyin: 'gǎnxiè', part: 'гл.', translation: 'благодарить' },
  { id: 11, word: '打招呼', pinyin: 'dǎ zhāohu', part: '', translation: 'здороваться, приветствовать' },
  { id: 12, word: '有些', pinyin: 'yǒuxiē', part: 'мест.', translation: 'некоторые, некоторое количество' },
  { id: 13, word: '问好', pinyin: 'wèn hǎo', part: 'гл.', translation: 'передавать привет, здороваться' },
  { id: 14, word: '而', pinyin: 'ér', part: 'союз', translation: 'соединяет противоположные по смыслу элементы; выражает противопоставление' },
  { id: 15, word: '奇怪', pinyin: 'qíguài', part: 'прил.', translation: 'странный, необычный' },
  { id: 16, word: '下面', pinyin: 'xiàmiàn', part: 'сущ.', translation: 'следующее, нижеследующее' },
  { id: 17, word: '邻居', pinyin: 'línjū', part: 'сущ.', translation: 'сосед' },
  { id: 18, word: '对话', pinyin: 'duìhuà', part: 'сущ.', translation: 'диалог, разговор' },
  { id: 19, word: '伞', pinyin: 'sǎn', part: 'сущ.', translation: 'зонт' },
  { id: 20, word: '肯定', pinyin: 'kěndìng', part: 'нареч.', translation: 'наверняка, обязательно, конечно' },
  { id: 21, word: '却', pinyin: 'què', part: 'нареч.', translation: 'однако, но, всё же' },
  { id: 22, word: '挺', pinyin: 'tǐng', part: 'нареч.', translation: 'довольно, весьма' },
  { id: 23, word: '亲切', pinyin: 'qīnqiè', part: 'прил.', translation: 'тёплый, сердечный, дружелюбный' },
  { id: 24, word: '熟人', pinyin: 'shúrén', part: 'сущ.', translation: 'знакомый человек' },
  { id: 25, word: '回答', pinyin: 'huídá', part: 'гл.', translation: 'отвечать' },
  { id: 26, word: '成语', pinyin: 'chéngyǔ', part: 'сущ.', translation: 'идиома, устойчивое выражение' },
  { id: 27, word: '适应', pinyin: 'shìyìng', part: 'гл.', translation: 'адаптироваться, привыкать' },
  { id: 28, word: '风俗', pinyin: 'fēngsú', part: 'сущ.', translation: 'обычаи, нравы' },
]

export const introduction = {
  chinese: '一个人到了新的地方，可能会遇到一些不习惯的事情，怎么办呢？最好的办法就是“入乡随俗”。',
  pinyin: 'Yí ge rén dào le xīn de dìfang, kěnéng huì yùdào yìxiē bù xíguàn de shìqing, zěnme bàn ne? Zuì hǎo de bànfǎ jiùshì “rù xiāng suí sú”.',
  russian: 'Когда человек приезжает в новое место, он может столкнуться с вещами, к которым не привык. Что же делать? Лучший выход — следовать местным обычаям.',
}

export const textParagraphs = [
  '来中国半年多了，我已经渐渐地习惯了这里的生活。',
  '刚来中国的时候，最不习惯的是早上八点钟上课。因为我是个夜猫子，喜欢晚睡晚起，所以经常迟到。你进教室的时候，别人正上着课呢，大家都看着你，真不好意思。为了不迟到，我买了一个闹钟。每天早上一到七点钟，它就大叫：“懒虫，该起床了！懒虫，该起床了！”虽然不好听，我还不能不感谢它。因为有了它，我现在已经很少迟到了。',
  '我还有一件不习惯的事，就是打招呼。有些中国人和我见面不是问好，而是问一些奇怪的问题。下面就是今天早上我和邻居的对话：',
  '“早！”\n“早上好！”\n“吃了吗？”\n“吃了。”\n“去上课呀？”\n“是。”\n“外面正下着雨呢，带伞了吗？”\n“谢谢，我带着呢。”',
  '这要是在半年以前，有人这样跟我打招呼，我肯定生气了。可是，现在我却觉得挺亲切的，因为我知道，他们跟熟人才这么打招呼。要是你不想回答他们的问题，问好就可以了。',
]

export const textAnnotations: LessonAnnotation[] = [
  {
    pinyin: 'Lái Zhōngguó bàn nián duō le, wǒ yǐjīng jiànjiàn de xíguàn le zhèlǐ de shēnghuó.',
    translation: 'Я живу в Китае уже больше полугода и постепенно привык к здешней жизни.',
  },
  {
    pinyin: 'Gāng lái Zhōngguó de shíhou, zuì bù xíguàn de shì zǎoshang bā diǎn zhōng shàngkè. Yīnwèi wǒ shì ge yèmāozi, xǐhuan wǎn shuì wǎn qǐ, suǒyǐ jīngcháng chídào. Nǐ jìn jiàoshì de shíhou, biérén zhèng shàngzhe kè ne, dàjiā dōu kànzhe nǐ, zhēn bù hǎoyìsi. Wèile bù chídào, wǒ mǎi le yí ge nàozhōng. Měitiān zǎoshang yí dào qī diǎn zhōng, tā jiù dà jiào: “Lǎnchóng, gāi qǐchuáng le! Lǎnchóng, gāi qǐchuáng le!” Suīrán bù hǎotīng, wǒ hái bù néng bù gǎnxiè tā. Yīnwèi yǒu le tā, wǒ xiànzài yǐjīng hěn shǎo chídào le.',
    translation: 'Когда я только приехал в Китай, труднее всего было привыкнуть к занятиям в восемь утра. Я сова, люблю поздно ложиться и поздно вставать, поэтому часто опаздывал. Когда я входил в аудиторию, остальные уже занимались, все смотрели на меня, и мне было очень неловко. Чтобы не опаздывать, я купил будильник. Каждое утро ровно в семь он громко кричит: «Лентяй, пора вставать! Лентяй, пора вставать!» Хотя звук неприятный, я всё же не могу не быть благодарен ему. Благодаря ему я теперь редко опаздываю.',
  },
  {
    pinyin: 'Wǒ hái yǒu yí jiàn bù xíguàn de shì, jiùshì dǎ zhāohu. Yǒuxiē Zhōngguórén hé wǒ jiànmiàn bùshì wènhǎo, érshì wèn yìxiē qíguài de wèntí. Xiàmiàn jiùshì jīntiān zǎoshang wǒ hé línjū de duìhuà:',
    translation: 'Ещё мне было непривычно здороваться. Некоторые китайцы при встрече не просто приветствуют меня, а задают странные вопросы. Вот мой сегодняшний утренний разговор с соседом:',
  },
  {
    pinyin: '“Zǎo!”\n“Zǎoshang hǎo!”\n“Chī le ma?”\n“Chī le.”\n“Qù shàngkè ya?”\n“Shì.”\n“Wàimiàn zhèng xiàzhe yǔ ne, dài sǎn le ma?”\n“Xièxie, wǒ dàizhe ne.”',
    translation: '— Доброе утро!\n— Доброе утро!\n— Поел?\n— Поел.\n— На занятия идёшь?\n— Да.\n— На улице дождь, зонт взял?\n— Спасибо, взял.',
  },
  {
    pinyin: 'Zhè yàoshi zài bàn nián yǐqián, yǒurén zhèyàng gēn wǒ dǎ zhāohu, wǒ kěndìng shēngqì le. Kěshì, xiànzài wǒ què juéde tǐng qīnqiè de, yīnwèi wǒ zhīdào, tāmen gēn shúrén cái zhème dǎ zhāohu. Yàoshi nǐ bù xiǎng huídá tāmen de wèntí, wènhǎo jiù kěyǐ le.',
    translation: 'Если бы кто-нибудь поздоровался со мной так полгода назад, я бы обязательно рассердился. Но теперь это кажется мне довольно дружелюбным, потому что я знаю: так китайцы здороваются только со знакомыми людьми. Если не хочешь отвечать на их вопросы, можно просто поздороваться в ответ.',
  },
]

export const notes = [
  {
    title: '别人正上着课呢',
    titlePinyin: 'Biérén zhèng shàngzhe kè ne.',
    titleRussian: 'Другие как раз занимаются.',
    chinese: '“V+着”，表示动作或状态的持续。例如：',
    pinyin: '“V + zhe”, biǎoshì dòngzuò huò zhuàngtài de chíxù. Lìrú:',
    russian: 'Конструкция «глагол + 着» показывает продолжение действия или состояния.',
    examples: [
      {
        chinese: '他闭着眼睛，在想什么呢？',
        pinyin: 'Tā bìzhe yǎnjing, zài xiǎng shénme ne?',
        russian: 'Он закрыл глаза и о чём-то думает.',
      },
      {
        chinese: '玛丽背着一个大包站在路口，好像在等人。',
        pinyin: 'Mǎlì bēizhe yí ge dà bāo zhàn zài lùkǒu, hǎoxiàng zài děng rén.',
        russian: 'Мэри стоит на перекрёстке с большой сумкой на спине и, кажется, кого-то ждёт.',
      },
      {
        chinese: '她穿着一件漂亮的新衣服。',
        pinyin: 'Tā chuānzhe yí jiàn piàoliang de xīn yīfu.',
        russian: 'На ней красивая новая одежда.',
      },
      {
        chinese: '他拿着一束花去看老师。',
        pinyin: 'Tā názhe yí shù huā qù kàn lǎoshī.',
        russian: 'Он пошёл навестить учителя с букетом цветов.',
      },
    ],
    practiceTitle: '根据提示和所给的动词完成带“着”的句子',
    practicePinyin: 'Gēnjù tíshì hé suǒ gěi de dòngcí wánchéng dài “zhe” de jùzi.',
    practiceRussian: 'Закончите предложения с 着, используя подсказки и данные глаголы.',
    practice: [
      '（1）A：外面正下着雨呢，________________。（带）\nB：雨快要停了，不用带伞了。',
      '（2）我该走了，朋友们在________________。（等）',
      '（3）A：我在跟你说话呢，你想什么呢？\nB：________________。（听）',
    ],
  },
  {
    title: '我还不能不感谢它',
    titlePinyin: 'Wǒ hái bù néng bù gǎnxiè tā.',
    titleRussian: 'Я всё же не могу не поблагодарить его.',
    chinese: '“不/没……不/没……”，双重否定，表示强调肯定。例如：',
    pinyin: '“Bù/méi…… bù/méi……”, shuāngchóng fǒudìng, biǎoshì qiángdiào kěndìng. Lìrú:',
    russian: 'Конструкция «不/没……不/没……» — это двойное отрицание, которое усиливает утверждение.',
    examples: [
      {
        chinese: '这件事他不会不知道。（他肯定知道）',
        pinyin: 'Zhè jiàn shì tā bù huì bù zhīdào. (Tā kěndìng zhīdào.)',
        russian: 'Он не может не знать об этом. (Он наверняка знает.)',
      },
      {
        chinese: '我们没有人不愿意。（我们都愿意）',
        pinyin: 'Wǒmen méiyǒu rén bù yuànyì. (Wǒmen dōu yuànyì.)',
        russian: 'Среди нас нет никого, кто не согласен. (Мы все согласны.)',
      },
      {
        chinese: '我又不是没告诉过你，怎么忘了呢？（我告诉过你）',
        pinyin: 'Wǒ yòu búshì méi gàosu guo nǐ, zěnme wàng le ne? (Wǒ gàosu guo nǐ.)',
        russian: 'Я ведь говорил тебе, как же ты забыл? (Я говорил тебе.)',
      },
    ],
    practiceTitle: '用指定词语改写句子',
    practicePinyin: 'Yòng zhǐdìng cíyǔ gǎixiě jùzi.',
    practiceRussian: 'Перепишите предложения с указанными конструкциями.',
    practice: [
      '（1）不吃早饭对身体不好，你应该知道。（不是不）\n→ ________________________________________',
      '（2）明天的活动很重要，我必须参加。（不能不）\n→ ________________________________________',
      '（3）他虽然很努力，可是因为学习方法不对，进步不快。（不是不）\n→ ________________________________________',
      '（4）我真的给你打过电话，但你都不在。（不是没）\n→ ________________________________________',
    ],
  },
  {
    title: '有些中国人和我见面不是问好，而是问一些奇怪的问题',
    titlePinyin: 'Yǒuxiē Zhōngguórén hé wǒ jiànmiàn bùshì wènhǎo, érshì wèn yìxiē qíguài de wèntí.',
    titleRussian: 'Некоторые китайцы при встрече со мной не здороваются, а задают странные вопросы.',
    chinese: '“不是A，而是B”，用在对立复句中，强调B是正确的。例如：',
    pinyin: '“Bùshì A, érshì B”, yòng zài duìlì fùjù zhōng, qiángdiào B shì zhèngquè de. Lìrú:',
    russian: 'Конструкция «不是 A，而是 B» используется при противопоставлении и подчёркивает, что правильным является именно B.',
    examples: [
      {
        chinese: 'A：昨天你怎么没来？\nB：不是我没来，而是你没看见我。',
        pinyin: 'A: Zuótiān nǐ zěnme méi lái?\nB: Bùshì wǒ méi lái, érshì nǐ méi kànjian wǒ.',
        russian: '— Почему ты вчера не пришёл?\n— Я приходил, просто ты меня не увидел.',
      },
      {
        chinese: '他不是不会说汉语，而是不好意思说。',
        pinyin: 'Tā bùshì bù huì shuō Hànyǔ, érshì bù hǎoyìsi shuō.',
        russian: 'Дело не в том, что он не умеет говорить по-китайски, а в том, что он стесняется.',
      },
      {
        chinese: '他不是普通人，而是一个非常有名的画家。',
        pinyin: 'Tā bùshì pǔtōngrén, érshì yí ge fēicháng yǒumíng de huàjiā.',
        russian: 'Он не обычный человек, а очень известный художник.',
      },
    ],
    practiceTitle: '用“不是……，而是……”完成对话',
    practicePinyin: 'Yòng “bùshì……, érshì……” wánchéng duìhuà.',
    practiceRussian: 'Закончите диалоги с конструкцией «不是……，而是……».',
    practice: [
      '（1）A：别人都去旅行了，你不想去吗？\nB：我不是不想去，________________。',
      '（2）A：他为什么总是迟到？是不是因为路上堵车？\nB：________________，而是起床太晚了。',
      '（3）A：我们是这个星期三有考试吧？\nB：不是这个星期三，________________。',
      '（4）A：她是不是病了？为什么越来越瘦呢？\nB：________________，而是在减肥呢。',
    ],
  },
]

export const noteStudyTips = [
  [
    '着 ставится сразу после глагола и показывает, что действие или состояние продолжается. Например, 闭着眼睛 — «с закрытыми глазами», а 拿着花 — «держа цветы в руках».',
    '着 часто описывает не само действие, а состояние или положение: 穿着 — «быть одетым во что-то», 背着 — «нести на спине», 站着 — «стоять».',
    'Конструкция 正/在 + глагол + 着 + …呢 означает «прямо сейчас происходит…». Поэтому 别人正上着课呢 — «другие в этот момент занимаются».',
    'Не путайте: 了 обычно показывает завершение или изменение, 过 — наличие опыта, а 着 — продолжающееся действие или состояние.',
  ],
  [
    'Два отрицания вместе дают не отрицание, а усиленное утверждение: «не могу не сделать» означает «обязан сделать».',
    '不能不 — «должен, вынужден»; 不会不 — «наверняка»; 不是不 — «на самом деле да»; 不是没 — «на самом деле это было».',
    'В фразе 我还不能不感谢它 говорящий подчёркивает: хотя будильник неприятно звонит, он действительно помогает, поэтому благодарность неизбежна.',
    'Такая конструкция звучит сильнее обычного утверждения и часто выражает неизбежность, убеждённость или эмоциональное усиление.',
  ],
  [
    'В конструкции 不是 A，而是 B вариант A отвергается, а вариант B объявляется правильным: «не A, а именно B».',
    'Её удобно использовать, чтобы исправить чужое неверное предположение или объяснить настоящую причину.',
    'Например, 不是我没来，而是你没看见我 означает: «Я приходил — просто ты меня не увидел». Первое утверждение отменяется, второе подтверждается.',
    'Не заменяйте 而是 на 但是: 但是 означает просто «но», а 而是 специально вводит правильный вариант после отрицания.',
  ],
]

export const exerciseInstruction: LessonAnnotation = {
  pinyin: 'Sì, xuǎnzé yìsi xiāngjìn de cíyǔ tiánkòng.',
  translation: '4. Выберите близкие по смыслу слова и заполните пропуски.',
}

export type ExerciseItem = {
  parts: string[]
  answers: string[]
  pinyin: string
  translation: string
}

export type ExerciseGroup = {
  options: string[]
  optionsPinyin: string
  optionsRussian: string
  items: ExerciseItem[]
}

export const exerciseGroups: ExerciseGroup[] = [
  {
    options: ['感谢', '谢谢'],
    optionsPinyin: 'gǎnxiè / xièxie',
    optionsRussian: 'благодарить / спасибо',
    items: [
      {
        parts: ['您做的菜太好吃了，', '！'],
        answers: ['谢谢'],
        pinyin: 'Nín zuò de cài tài hǎochī le, ____!',
        translation: 'Блюда, которые вы приготовили, очень вкусные, ____!',
      },
      {
        parts: ['在北京的时候，您给了我很多帮助，非常', '！'],
        answers: ['感谢'],
        pinyin: 'Zài Běijīng de shíhou, nín gěi le wǒ hěn duō bāngzhù, fēicháng ____!',
        translation: 'Когда я был в Пекине, вы мне очень помогли, я очень ____!',
      },
    ],
  },
  {
    options: ['渐渐', '慢慢'],
    optionsPinyin: 'jiànjiàn / mànmàn',
    optionsRussian: 'постепенно / медленно',
    items: [
      {
        parts: ['他', '地走着，在打电话。'],
        answers: ['慢慢'],
        pinyin: 'Tā ____ de zǒuzhe, zài dǎ diànhuà.',
        translation: 'Он ____ шёл и разговаривал по телефону.',
      },
      {
        parts: ['天气', '地热了。'],
        answers: ['渐渐'],
        pinyin: 'Tiānqì ____ de rè le.',
        translation: '____ становится жарко.',
      },
    ],
  },
  {
    options: ['习惯', '适应'],
    optionsPinyin: 'xíguàn / shìyìng',
    optionsRussian: 'привыкать / адаптироваться',
    items: [
      {
        parts: ['我', '了早睡早起。'],
        answers: ['习惯'],
        pinyin: 'Wǒ ____ le zǎo shuì zǎo qǐ.',
        translation: 'Я ____ рано ложиться и рано вставать.',
      },
      {
        parts: ['我很快', '了这里的生活。'],
        answers: ['适应'],
        pinyin: 'Wǒ hěn kuài ____ le zhèlǐ de shēnghuó.',
        translation: 'Я быстро ____ к здешней жизни.',
      },
    ],
  },
  {
    options: ['为了', '因为'],
    optionsPinyin: 'wèile / yīnwèi',
    optionsRussian: 'ради, для / потому что',
    items: [
      {
        parts: ['我来这儿，不是', '找工作，而是', '学习。'],
        answers: ['为了', '因为'],
        pinyin: 'Wǒ lái zhèr, bùshì ____ zhǎo gōngzuò, érshì ____ xuéxí.',
        translation: 'Я приехал сюда не ____ найти работу, а ____ учёбы.',
      },
      {
        parts: ['我', '喜欢中国文化，所以来中国留学。'],
        answers: ['因为'],
        pinyin: 'Wǒ ____ xǐhuan Zhōngguó wénhuà, suǒyǐ lái Zhōngguó liúxué.',
        translation: 'Я приехал учиться в Китай, ____ люблю китайскую культуру.',
      },
    ],
  },
]

export const lessonSections = [
  { id: 'introduction', chinese: '题解', russian: 'Введение' },
  { id: 'vocabulary', chinese: '词语学习', russian: 'Словарь' },
  { id: 'text', chinese: '走进课文', russian: 'Текст' },
  { id: 'notes', chinese: '综合注释', russian: 'Комментарии' },
  { id: 'exercises', chinese: '综合练习', russian: 'Упражнения' },
]
