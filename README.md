# AI Interview Prep Assistant

A Node.js project that uses [LangChain.js](https://js.langchain.com/) and a local LLM running on [Ollama](https://ollama.com/) to generate technical interview questions and explain them. Because the model runs on your own machine, no API key is needed.

> **Status:** work in progress. Question generation and explanation work as separate chains. Combining them into a single preparation flow is the next step.

## Features

- **Question generation:** creates interview questions for a given topic, difficulty and count, guided by few-shot examples.
- **Structured output:** questions come back as typed objects, validated with a [Zod](https://zod.dev/) schema.
- **Question explanations:** explains each question in plain text, acting as a Java technical interviewer and mentor.
- **Local model:** uses `qwen3:4b` through Ollama, with the temperature set to 0 for more consistent answers.

## How it works

Each feature is a LangChain chain, built by piping a prompt into the model:

```mermaid
flowchart LR
    A["topic, difficulty,<br/>numberOfQuestions"] --> B[Question prompt]
    B --> C["qwen3:4b with<br/>Zod schema"]
    C --> D[Question objects]

    E["topic, questions"] --> F[Explanation prompt]
    F --> G["qwen3:4b"]
    G --> H[String parser]
    H --> I[Explanation text]
```

| Chain | Input | Output |
| --- | --- | --- |
| `questionChain` | `topic`, `difficulty`, `numberOfQuestions` | `{ questions: [{ question, difficulty }] }` |
| `explanationChain` | `topic`, `questions` (text) | Explanation as a string |

In the output, `difficulty` is always `Beginner`, `Intermediate` or `Advanced`.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- [Ollama](https://ollama.com/download), installed and running

### Installation

```bash
git clone https://github.com/NITHINradarapu/GenAI-interview-prep-asst.git
cd GenAI-interview-prep-asst
npm install
ollama pull qwen3:4b
```

### Run

```bash
npm start
```

This runs `src/index.js`, which explains two sample Java Collections questions and prints the result. To try other questions, edit the `input` object in that file.

## Usage

### Explain questions

```js
import explanationChain from "./chains/explanation.chain.js";

const explanation = await explanationChain.invoke({
  topic: "Java Collections",
  questions: `
    1. What is ArrayList?
    2. What is HashMap?
  `,
});

console.log(explanation);
```

### Generate questions

`npm start` does not run this chain yet. To try it, replace the contents of `src/index.js` with:

```js
import questionChain from "./chains/question.chain.js";

const { questions } = await questionChain.invoke({
  topic: "Java Collections",
  difficulty: "Intermediate",
  numberOfQuestions: 3,
});

questions.forEach(({ question, difficulty }, index) => {
  console.log(`${index + 1}. ${question} (${difficulty})`);
});
```

## Configuration

The model is set in `src/config/model.js`:
<<<<<<< HEAD

=======
Local OLLAMA models are used
>>>>>>> 6b37520 (Updated readme)
```js
const model = new ChatOllama({
  model: "qwen3:4b",
  temperature: 0,
});
```

To use a different model, pull it with `ollama pull <model>` and change the `model` value. Question generation relies on structured output, so choose a model that handles it well.

The app connects to Ollama at `http://127.0.0.1:11434`. If yours runs elsewhere, set `OLLAMA_BASE_URL` in your shell before starting the app. The project does not load `.env` files yet.

## Project structure

```text
src/
├── index.js                     # Entry point
├── config/
│   └── model.js                 # Ollama model settings
├── prompts/
│   ├── question.prompt.js       # Few-shot prompt for generating questions
│   └── explanation.prompt.js    # Prompt for explaining questions
├── schemas/
│   └── question.schema.js       # Zod schemas for generated questions
├── parsers/
│   ├── json.parser.js           # JSON output parser
│   ├── question.parser.js       # JSON output parser for questions
│   └── string.parser.js         # Plain text output parser
└── chains/
    ├── question.chain.js        # Prompt → model with structured output
    ├── explanation.chain.js     # Prompt → model → text
    └── preparation.chain.js     # Placeholder for the combined flow
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `fetch failed` or `ECONNREFUSED 127.0.0.1:11434` | Ollama is not running. Open the Ollama app or run `ollama serve`. |
| The model `qwen3:4b` is not found | Run `ollama pull qwen3:4b`. |

## Roadmap

- [x] Few-shot prompt for question generation
- [x] Structured output with Zod validation
- [x] Question explanation chain
- [ ] Preparation chain that generates questions and explains them in one run
- [ ] User input instead of hard-coded values

## License

ISC, as declared in `package.json`.
