// Basic usage
// Run `deno run quiz.ts`

// // Imports

// // Types

// This is how we tell the computer what to expect for a Question type Object
type Question = {
  question: string; // a string
  answers: string[]; // an array of strings
  correctAnswer: string; // a string
};

// // Variables

// Alphabet for various reasons
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVXYZ";

// Used to keep score
let score: number = 0;

// This is an Array of Questions
const questions: Question[] = [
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

// // Functions

// A small delay function
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// A small function create blank lines in the console
const blankLine = (dashed = false) => {
  if (dashed) {
    console.log(" ");
    console.log("- - - - -");
    console.log(" ");
  } else {
    console.log(" ");
  }
};

// A function which contains the code to ask questions
const askQuestion = async (question: Question, questionNumber: number) => {
  blankLine(true);

  // Prints the Question
  console.log(
    `${questionNumber + 1}/${questions.length}: ${question.question}`,
  );

  await delay(200);
  blankLine();

  // Lists the possible answers with Letters
  // Loops over all answers in the Array
  question.answers.forEach((answer: string, index: number) => {
    console.log(`${alphabet[index]}: ${answer}`);
  });

  await delay(200);
  blankLine();

  // Prompts for your answer
  // Answer equals what ever you type and submit
  const answer = prompt(
    `Type Your Answer & Press Enter (e.g. 'A','B','C',...)`,
  );

  await delay(200);
  blankLine();

  // Checks if correct answer
  if (answer?.toUpperCase() == question.correctAnswer) {
    console.log("Correct Well Done");
    score++; // Adds to score if correct
  } else {
    console.log(`Wrong! The correct answer was ${question.correctAnswer}`);
  }

  await delay(1000);
  blankLine();
};

// This detects if you are running this file as the main program
if (import.meta.main) {
  // Welcome Msg
  console.log("Welcome to my amazing Quiz!");

  await delay(200);
  alert("Ready to Get Quizy!");

  await delay(200);
  blankLine(true);

  // Loop over all questions and call the askQuestion function with a question object
  for (let x = 0; x < questions.length; x++) {
    await askQuestion(questions[x], x);
  }

  await delay(200);
  blankLine(true);

  // Compute scoreMsg based on Score
  let scoreMsg = "Well Done, You passed Xpub!";
  if (score < questions.length / 2) {
    scoreMsg = "You Failed XPub!";
  }

  // Print score and scoreMsg
  console.log(`You scored ${score} out of ${questions.length}!`);
  await delay(200);
  console.log(`${scoreMsg}`);
}
