// Basic usage
// Run `deno run personalitySampleQuiz.ts`

// // Ref = https://thisvsthat.io/book-vs-zine

// // Imports
import {
  PersonalityAnswer,
  PersonalitySampleQuestion,
  personalitySampleQuestions,
  Scores,
} from "./questions.ts";

// // Types

// // Variables

// Alphabet for various reasons
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVXYZ";

const scores: Scores = {
  book: 0,
  zine: 0,
};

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
const askQuestion = async (
  question: PersonalitySampleQuestion,
  questionNumber: number,
) => {
  blankLine(true);

  // Prints the Question
  console.log(
    `${
      questionNumber + 1
    }/${personalitySampleQuestions.length}: ${question.question}`,
  );

  await delay(200);
  blankLine();

  // Lists the possible answers with Letters
  // Loops over all answers in the Array
  question.answers.forEach((answer: PersonalityAnswer, index: number) => {
    console.log(`${alphabet[index]}: ${answer.answer}`);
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
  if (answer) {
    const answerIndex = alphabet.indexOf(answer.toUpperCase());
    const thisScore = question.answers[answerIndex].score;
    for (const [key, value] of Object.entries(thisScore)) {
      //@ts-ignore // Cheeky way of telling TS to piss off
      scores[key] += value;
    }
  }

  await delay(1000);
  blankLine();
};

// This detects if you are running this file as the main program
if (import.meta.main) {
  // Welcome Msg
  console.log(
    "Time to find out if your publication you're making is a Zine or a Book!",
  );

  await delay(200);
  alert("Got a publication in mind?");

  await delay(200);
  blankLine(true);

  // Loop over all questions and call the askQuestion function with a question object
  for (let x = 0; x < personalitySampleQuestions.length; x++) {
    await askQuestion(personalitySampleQuestions[x], x);
  }

  await delay(200);
  blankLine(true);

  // Compute scoreMsg based on Score
  let scoreMsg = "You're making a zine!";
  if (scores.zine < scores.book) {
    scoreMsg = "You're making a book!";
  }
  await delay(200);
  console.log(`${scoreMsg}`);
}
