// Basic usage
// Run `deno run quizParts.ts`

// // Imports
import { Question, questions } from "./questions.ts";

// // Variables

// Alphabet for various reasons
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVXYZ";

// Used to keep score
let score: number = 0;

// // Functions

// A small delay function
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// UNFINISHED
// A small function create blank lines in the console
const blankLine = (dashed = false) => {
};

// UNFINISHED
// A function which contains the code to ask questions
const askQuestion = async (question: Question, questionNumber: number) => {
  // Print the Question

  // List the possible answers with typing idicators
  // Loop over all answers in the Array

  // Prompt for your answer (using prompt())
  // Answer equals what ever you type and submit

  // Checks if correct answer
  // Maybe tell the user if it is right
};

// This detects if you are running this file as the main program
if (import.meta.main) {
  // Welcome Msg
  //

  // Loop over all questions
  // then call the askQuestion function with a question object
  // Remeber Async!!!

  // Compute scoreMsg based on Score
  // Print score and score Msg
}
