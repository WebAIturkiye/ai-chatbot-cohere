export const DEFAULT_CHAT_MODEL: string = "chat-model";

export type ChatModel = {
  id: string;
  name: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "chat-model",
    name: "Command R Plus",
    description: "Advanced model with text capabilities",
  },
  {
    id: "chat-model-reasoning",
    name: "Command R Plus (Reasoning)",
    description:
      "Uses advanced chain-of-thought reasoning for complex problems",
  },
];
