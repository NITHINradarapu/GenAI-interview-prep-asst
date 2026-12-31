import model from "../config/model.js";
import questionPrompt from "../prompts/question.prompt.js";
import { questionsSchema } from "../schemas/question.schema.js";
import jsonParser from "../parsers/json.parser.js";

// Configure the model for structured output
const structuredModel = model.withStructuredOutput(
    questionsSchema,
    {
        name: "interview_questions"
    }
);

// Connect prompt template with structured model
const questionChain = questionPrompt.pipe(structuredModel);

export default questionChain;