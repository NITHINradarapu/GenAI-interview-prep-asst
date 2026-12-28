import { ChatPromptTemplate } from "@langchain/core/prompts";

const questionPrompt = ChatPromptTemplate.fromMessages([
  // 1. System instructions
  [
    "system",
    `You are an experienced technical interviewer.

    Generate interview questions based on the given topic and difficulty.

    Generate exactly the requested number of questions.

    Follow the style and format demonstrated in the examples.

    Return only the numbered interview questions.
    Do not include answers or additional explanations.`,
  ],

  

  // 3. Example 2: Java Exception Handling
  [
    "human",
    `Topic: Java Exception Handling
   Difficulty: Intermediate
   Number of questions: 2`,
  ],
  [
    "ai",
    `- What is the difference between checked and unchecked exceptions?
   - Explain the purpose of the finally block.`,
  ],

  // 2. Example 1: Java OOP
  [
    "human",
    `Topic: Java OOP
    Difficulty: Beginner
    Number of questions: 2`,
  ],
  [
    "ai",
    `1. What is a class in Java?
    2. What is an object in Java?`,
  ],

  // 4. Actual user request
  [
    "human",
    `Generate interview questions using these details:

    Topic: {topic}
    Difficulty: {difficulty}
    Number of questions: {numberOfQuestions}`,
  ],
]);

export default questionPrompt;
