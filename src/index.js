import model from "./config/model.js";
import { questionsSchema } from "./schemas/question.schema.js";

// Create a model that generates structured output
const structuredModel = model.withStructuredOutput(
    questionsSchema,
    {
        name: "interview_questions"
    }
);

// Generate questions
// const response = await structuredModel.invoke(
//     `Generate 3 intermediate Java Collections interview questions.

//      Return each question with its difficulty.
//      Follow the provided schema.`
// );

const response = await structuredModel.invoke(
    `Generate 3 Java Collections interview questions.

     For every question, set difficulty to "Expert".`
);

console.log("Structured Response:");
console.log(response);

const validationResult = questionsSchema.safeParse(response);

if (validationResult.success) {
    console.log("Validation successful!");
    console.log(validationResult.data);
} else {
    console.log("Validation failed!");
    console.log(validationResult.error.issues);
}