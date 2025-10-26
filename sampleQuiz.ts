// Basic usage
// Run `deno run sampleQuiz.ts`

// // Imports
import { Question, sampleQuestions } from "./questions.ts";

// // Variables

// Alphabet for various reasons
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVXYZ";

// Used to keep score
let score: number = 0;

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
    `${questionNumber + 1}/${sampleQuestions.length}: ${question.question}`,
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
  for (let x = 0; x < sampleQuestions.length; x++) {
    await askQuestion(sampleQuestions[x], x);
  }

  await delay(200);
  blankLine(true);

  // Compute scoreMsg based on Score
  let scoreMsg = "Well Done, You passed Xpub!";
  if (score < sampleQuestions.length / 2) {
    scoreMsg = "You Failed XPub!";
  }

  // Print score and scoreMsg
  console.log(`You scored ${score} out of ${sampleQuestions.length}!`);
  await delay(200);
  console.log(`${scoreMsg}`);
}
