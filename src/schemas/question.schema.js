import {z} from "zod";

const questionSchema = z.object({
    question : z.string(),
    difficulty : z.enum([
        "Beginner",
        "Intermediate",
        "Advanced"
    ])
});

// Schema for multiple questions
const questionsSchema = z.object({
    questions: z.array(questionSchema).min(1)
});

export { questionsSchema };

export default questionSchema;