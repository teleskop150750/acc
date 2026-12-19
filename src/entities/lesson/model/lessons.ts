import type { Lesson } from "./lesson";

export const lessons: Lesson[] = [
  {
    id: "today",
    title: "Сегодняшний день",
    description: "Дата, день недели и счёт",
    tag: "Начнём вместе",
    color: "sage",
    icon: "calendar",
    titleAudio: "lesson.today",
    exercises: [
      {
        id: "name_date",
        kind: "speak",
        instruction: "instruction.name_date",
        autoPlayStep: false,
        steps: [
          {
            id: "display-today",
            display: "display.today",
          },
        ],
      },
      {
        id: "name_weekday",
        kind: "speak",
        instruction: "instruction.name_weekday",
        autoPlayStep: false,
        steps: [
          {
            id: "display-weekday",
            display: "display.weekday",
          },
        ],
      },
      {
        id: "name_time",
        kind: "speak",
        instruction: "instruction.name_time",
        autoPlayStep: false,
        steps: [
          {
            id: "display-time",
            display: "display.time",
          },
        ],
      },
      {
        id: "count_up",
        kind: "repeat",
        instruction: "instruction.count_up",
        autoPlayStep: true,
        steps: [
          {
            id: "number-1",
            display: "number.1",
          },
          {
            id: "number-2",
            display: "number.2",
          },
          {
            id: "number-3",
            display: "number.3",
          },
          {
            id: "number-4",
            display: "number.4",
          },
          {
            id: "number-5",
            display: "number.5",
          },
          {
            id: "number-6",
            display: "number.6",
          },
          {
            id: "number-7",
            display: "number.7",
          },
          {
            id: "number-8",
            display: "number.8",
          },
          {
            id: "number-9",
            display: "number.9",
          },
          {
            id: "number-10",
            display: "number.10",
          },
        ],
      },
      {
        id: "count_down",
        kind: "repeat",
        instruction: "instruction.count_down",
        autoPlayStep: true,
        steps: [
          {
            id: "number-10",
            display: "number.10",
          },
          {
            id: "number-9",
            display: "number.9",
          },
          {
            id: "number-8",
            display: "number.8",
          },
          {
            id: "number-7",
            display: "number.7",
          },
          {
            id: "number-6",
            display: "number.6",
          },
          {
            id: "number-5",
            display: "number.5",
          },
          {
            id: "number-4",
            display: "number.4",
          },
          {
            id: "number-3",
            display: "number.3",
          },
          {
            id: "number-2",
            display: "number.2",
          },
          {
            id: "number-1",
            display: "number.1",
          },
        ],
      },
    ],
  },
  {
    id: "week",
    title: "Дни недели",
    description: "Слушаем и повторяем",
    tag: "Говорим вместе",
    color: "peach",
    icon: "calendarDays",
    titleAudio: "lesson.week",
    exercises: [
      {
        id: "listen_repeat",
        kind: "repeat",
        instruction: "instruction.listen_repeat",
        autoPlayStep: true,
        steps: [
          {
            id: "weekday-monday",
            display: "weekday.monday",
          },
          {
            id: "weekday-tuesday",
            display: "weekday.tuesday",
          },
          {
            id: "weekday-wednesday",
            display: "weekday.wednesday",
          },
          {
            id: "weekday-thursday",
            display: "weekday.thursday",
          },
          {
            id: "weekday-friday",
            display: "weekday.friday",
          },
          {
            id: "weekday-saturday",
            display: "weekday.saturday",
          },
          {
            id: "weekday-sunday",
            display: "weekday.sunday",
          },
        ],
      },
    ],
  },
  {
    id: "words",
    title: "Слова и фразы",
    description: "Произносим знакомые слова",
    tag: "Говорим вместе",
    color: "lavender",
    icon: "speech",
    titleAudio: "lesson.words",
    exercises: [
      {
        id: "listen_repeat",
        kind: "repeat",
        instruction: "instruction.listen_repeat",
        autoPlayStep: true,
        steps: [
          {
            id: "word-house",
            display: "word.house",
          },
          {
            id: "word-sun",
            display: "word.sun",
          },
          {
            id: "word-mother",
            display: "word.mother",
          },
          {
            id: "word-cup",
            display: "word.cup",
          },
          {
            id: "phrase-good_morning",
            display: "phrase.good_morning",
          },
          {
            id: "phrase-want_water",
            display: "phrase.want_water",
          },
          {
            id: "phrase-thank_you",
            display: "phrase.thank_you",
          },
        ],
      },
    ],
  },
  {
    id: "reading",
    title: "Читаем вслух",
    description: "Слова и короткие фразы",
    tag: "В своём темпе",
    color: "blue",
    icon: "book",
    titleAudio: "lesson.reading",
    exercises: [
      {
        id: "read_aloud",
        kind: "repeat",
        instruction: "instruction.read_aloud",
        autoPlayStep: false,
        steps: [
          {
            id: "word-water",
            display: "word.water",
          },
          {
            id: "word-window",
            display: "word.window",
          },
          {
            id: "word-flowers",
            display: "word.flowers",
          },
          {
            id: "phrase-cup_on_table",
            display: "phrase.cup_on_table",
          },
          {
            id: "phrase-good_weather",
            display: "phrase.good_weather",
          },
        ],
      },
    ],
  },
  {
    id: "sentences",
    title: "Подберите слово",
    description: "Заканчиваем предложения",
    tag: "Выбираем ответ",
    color: "butter",
    icon: "text",
    titleAudio: "lesson.sentences",
    exercises: [
      {
        id: "choose_word",
        kind: "choice",
        instruction: "instruction.choose_word",
        autoPlayStep: false,
        steps: [
          {
            id: "sentence-sun_outside",
            display: "sentence.sun_outside",
            options: ["answer.sun", "answer.porridge", "answer.river"],
            answer: "answer.sun",
          },
          {
            id: "sentence-porridge",
            display: "sentence.porridge",
            options: ["answer.stamp", "answer.porridge_accusative", "answer.sun"],
            answer: "answer.porridge_accusative",
          },
          {
            id: "sentence-volga",
            display: "sentence.volga",
            options: ["answer.river", "answer.music", "answer.porridge"],
            answer: "answer.river",
          },
          {
            id: "sentence-envelope",
            display: "sentence.envelope",
            options: ["answer.river", "answer.stamp", "answer.premiere"],
            answer: "answer.stamp",
          },
          {
            id: "sentence-jazz",
            display: "sentence.jazz",
            options: [
              "answer.music_accusative",
              "answer.stamp_accusative",
              "answer.porridge_accusative",
            ],
            answer: "answer.music_accusative",
          },
          {
            id: "sentence-girl_hair",
            display: "sentence.girl_hair",
            options: ["answer.hair", "answer.river", "answer.sun"],
            answer: "answer.hair",
          },
          {
            id: "sentence-theatre",
            display: "sentence.theatre",
            options: ["answer.premiere", "answer.music_accusative", "answer.stamp"],
            answer: "answer.premiere",
          },
        ],
      },
    ],
  },
  {
    id: "pictures",
    title: "Слушаем и выбираем",
    description: "Находим знакомые предметы",
    tag: "Выбираем ответ",
    color: "peach",
    icon: "image",
    titleAudio: "lesson.pictures",
    exercises: [
      {
        id: "choose_picture",
        kind: "picture",
        instruction: "instruction.choose_picture",
        autoPlayStep: true,
        steps: [
          {
            id: "word-cup",
            display: "word.cup",
            options: ["word.cup", "word.house", "word.sun"],
            answer: "word.cup",
          },
          {
            id: "word-sun",
            display: "word.sun",
            options: ["word.flowers", "word.sun", "word.house"],
            answer: "word.sun",
          },
          {
            id: "word-house",
            display: "word.house",
            options: ["word.house", "word.cup", "word.flowers"],
            answer: "word.house",
          },
        ],
      },
    ],
  },
  {
    id: "numbers",
    title: "Цифры и кружки",
    description: "Соединяем количество и цифру",
    tag: "Считаем вместе",
    color: "sage",
    icon: "numbers",
    titleAudio: "lesson.numbers",
    exercises: [
      {
        id: "match_number",
        kind: "match",
        instruction: "instruction.match_number",
        autoPlayStep: false,
        steps: [
          {
            id: "2",
            display: "2",
            options: ["4", "2", "1"],
            answer: "2",
          },
          {
            id: "6",
            display: "6",
            options: ["3", "5", "6"],
            answer: "6",
          },
          {
            id: "1",
            display: "1",
            options: ["1", "4", "3"],
            answer: "1",
          },
          {
            id: "4",
            display: "4",
            options: ["2", "4", "5"],
            answer: "4",
          },
          {
            id: "8",
            display: "8",
            options: ["6", "8", "5"],
            answer: "8",
          },
          {
            id: "3",
            display: "3",
            options: ["5", "3", "2"],
            answer: "3",
          },
          {
            id: "5",
            display: "5",
            options: ["8", "5", "4"],
            answer: "5",
          },
        ],
      },
    ],
  },
];
