import { cohere } from "@ai-sdk/cohere";
import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from "ai";
import { isTestEnvironment } from "../constants";

const cohereApiKey = process.env.COHERE_API_KEY;

if (!isTestEnvironment && !cohereApiKey) {
  console.error(
    "COHERE_API_KEY environment variable is not set. Please add it to your .env.local file."
  );
}

export const myProvider = isTestEnvironment
  ? (() => {
      const {
        artifactModel,
        chatModel,
        reasoningModel,
        titleModel,
      } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "chat-model-reasoning": reasoningModel,
          "title-model": titleModel,
          "artifact-model": artifactModel,
        },
      });
    })()
  : customProvider({
      languageModels: {
        "chat-model": cohere("command-r-plus", {
          apiKey: cohereApiKey,
        }),
        "chat-model-reasoning": wrapLanguageModel({
          model: cohere("command-r-plus", {
            apiKey: cohereApiKey,
          }),
          middleware: extractReasoningMiddleware({ tagName: "think" }),
        }),
        "title-model": cohere("command-r", {
          apiKey: cohereApiKey,
        }),
        "artifact-model": cohere("command-r-plus", {
          apiKey: cohereApiKey,
        }),
      },
    });
