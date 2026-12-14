import { realtime, staticSchema } from "inngest";

export const openaiChannel = realtime.channel({
  name: "openai-execution",
  topics: {
    status: {
      schema: staticSchema<{
        nodeId: string;
        status: "loading" | "success" | "error";
      }>(),
    },
  },
});