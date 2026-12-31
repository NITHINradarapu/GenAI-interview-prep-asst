import model from "../config/model.js";
import explanationPrompt from "../prompts/explanation.prompt.js";
import stringParser from "../parsers/string.parser.js";

const explanationChain = explanationPrompt
    .pipe(model)
    .pipe(stringParser);

export default explanationChain;