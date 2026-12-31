import { ChatPromptTemplate } from "@langchain/core/prompts";

const explanationPrompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are an experienced Java technical interviewer
         and mentor.

         Explain each interview question clearly.
         Provide technically accurate explanations.
         Use simple examples wherever necessary.`
    ],
    [
        "human",
        `Topic: {topic}

         Here are the interview questions:

         {questions}

         Explain each question separately.`
    ]
]);

export default explanationPrompt;