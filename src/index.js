// import questionChain from "./chains/question.chain.js";
// import { questionsSchema } from "./schemas/question.schema.js";

// // User input
// const input = {
//     topic: "Java Collections",
//     difficulty: "Intermediate",
//     numberOfQuestions: 3
// };

// // Execute the chain
// const response = await questionChain.invoke(input);

// // Validate the response
// const result = questionsSchema.safeParse(response);

// if (result.success) {
//     console.log("\nGenerated Interview Questions:\n");

//     result.data.questions.forEach((item, index) => {
//         console.log(`${item.question}`);
//         console.log(`   Difficulty: ${item.difficulty}\n`);
//     });

//     console.log("Validation successful!");
// } else {
//     console.log("Validation failed!");
//     console.log(result.error.issues);
// }


// import model from "./config/model.js";
// import jsonParser from "./parsers/question.parser.js";

// const prompt = `
// Generate three Java Collections interview questions.

// Return ONLY valid JSON in this exact structure:

// {
//     "topic": "Java Collections",
//     "questions": [
//         "Question 1",
//         "Question 2",
//         "Question 3"
//     ]
// }
// `;

// const chain = model.pipe(jsonParser);

// const response = await chain.invoke(prompt);

// console.log(response);

// console.log("\nTopic:", response.topic);

// console.log("\nQuestions:");

// response.questions.forEach((question, index) => {
//     console.log(`${index + 1}. ${question}`);
// });

// console.log("\nType:", typeof response);

import explanationChain from "./chains/explanation.chain.js";

const input = {
    topic: "Java Collections",
    questions: `
        1. What is ArrayList?
        2. What is HashMap?
    `
};

const response = await explanationChain.invoke(input);

console.log("\nInterview Question Explanations:\n");
console.log(response);