import OpenAI from "openai";
import { OPENAI_API_KEY } from "./constant";

export const client = new OpenAI({
    apiKey: OPENAI_API_KEY,
 // apiKey: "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",
});