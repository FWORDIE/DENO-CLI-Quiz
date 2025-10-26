// // Types

// This is how we tell the computer what to expect for a Question type Object
export type Question = {
  question: string; // a string
  answers: string[]; // an array of strings
  correctAnswer: string; // a string
};

// This is an Array of Sample Questions
export const sampleQuestions: Question[] = [
  {
    question:
      `We really smashed our 'Sounds of Making' event at UBIK but what was the lighting tech, also known as Adidas Tarzan, called?`,
    answers: ["Toby", "Dirk", "Jan", "Ziggy"],
    correctAnswer: "D",
  },
  {
    question:
      `In class we read Jo Freeman's divisive 'Tyranny of Structurelessness' but What was Jo also known as?`,
    answers: [`Joreen`, `Jo Freewoman`, `JoJo`, `Firestone`],
    correctAnswer: "A",
  },
  {
    question:
      `We started the year with a chunky essay by Simon Yuill, but who did Simon think would solve all problems of notation?`,
    answers: [`Open Source Developers`, `The Masses`, `Marx`, `Archivists`],
    correctAnswer: "B",
  },
  {
    question:
      `Early on in our semester we were given the task to name our server. We choose CerealBox, but what was a close second?`,
    answers: [`Mother`, `The Nest`, `Corall`, `finalfinalfinal`],
    correctAnswer: "A",
  },
  {
    question:
      `One thing we explored lots this year was the API but what does API stand for?`,
    answers: [
      `Application Programming Interface`,
      `Advanced Porting Infrastructure`,
      `Applied Playing Intersection`,
      `Ahhh please internet`,
    ],
    correctAnswer: "A",
  },
  {
    question:
      `Josef loves showing us music during his prototyping days, but what is the name of the popular Japanese Genre of music he showed us that uses incredibly large number of notes as it's basis?`,
    answers: [`Noise Core`, `Black Midi`, `Note smash`, `Beep Boop Music`],
    correctAnswer: "B",
  },
  {
    question:
      `After much delay and anticipation week 10's radio show reacquainted us with our 'Lost Music' but which of these was not an emotional category?`,
    answers: [`Guilt`, `Shame`, `Lust`, `Sorrow`],
    correctAnswer: "C",
  },
  {
    question:
      `There have been many ongoing projects this year, but Kiara's Puzzle may have been the most labour intensive, but what does the puzzle depict?`,
    answers: [
      `The French Alps`,
      `The Black Forest`,
      `The Scottish Highlands`,
      `The Swiss Alps`,
    ],
    correctAnswer: "D",
  },
  {
    question:
      `The Laurence Rassel Show had many captivating readings on its themes of feminist anonymity and transgendered authorship but which of these was not featured?`,
    answers: [`Joan Smith`, `Michele Foucault`, `Virginia Woolf`, `bell hooks`],
    correctAnswer: "D",
  },
  {
    question:
      `As we make a home in our new studio, we are learning to adjust to WDKA's strange rules. Which of these is allowed in the studio?`,
    answers: [`Kettles`, `Soldering Irons`, `Beer`, `Chained extension cords`],
    correctAnswer: "B",
  },
];

// This is an Array of  Questions
export const questions: Question[] = [];

// This is a personality Quiz
export type PersonalityAnswer = {
  answer: string;
  score: Scores;
};

export type PersonalitySampleQuestion = {
  question: string;
  answers: PersonalityAnswer[];
};

export type Scores = {
  book: number;
  zine: number;
};

export const personalitySampleQuestions: PersonalitySampleQuestion[] = [
  {
    question: "How long is your publication?",
    answers: [
      {
        answer: "Really long",
        score: {
          book: 1,
          zine: 0,
        },
      },
      {
        answer: "Kinda short",
        score: {
          book: 0,
          zine: 1,
        },
      },
    ],
  },
  {
    question: "What is your publication about?",
    answers: [
      {
        answer: "A normie thing",
        score: {
          book: 1,
          zine: 0,
        },
      },
      {
        answer: "A super specific niche",
        score: {
          book: 0,
          zine: 1,
        },
      },
    ],
  },
  {
    question: "Where do you plan to distrobute your publication?",
    answers: [
      {
        answer: "Amazon",
        score: {
          book: 1,
          zine: 0,
        },
      },
      {
        answer: "Indie Bookstore",
        score: {
          book: 1,
          zine: 1,
        },
      },
      {
        answer: "Zine Fair",
        score: {
          book: 0,
          zine: 1,
        },
      },
    ],
  },
  {
    question: "How are you going to make your publication?",
    answers: [
      {
        answer: "Profesional print studio",
        score: {
          book: 1,
          zine: 0,
        },
      },
      {
        answer: "With whatever I can find",
        score: {
          book: 0,
          zine: 1,
        },
      },
    ],
  },
  {
    question: "How much is your publication",
    answers: [
      {
        answer: "$$$",
        score: {
          book: 1,
          zine: 0,
        },
      },
      {
        answer: "$",
        score: {
          book: 1,
          zine: 1,
        },
      },
      {
        answer: "Free",
        score: {
          book: 0,
          zine: 1,
        },
      },
    ],
  },
];
