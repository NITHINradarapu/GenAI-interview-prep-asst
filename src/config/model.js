import { ChatOllama } from "@langchain/ollama";

const model = new ChatOllama({
  model: "qwen3:4b",
  temperature: 0,
});

export default model;