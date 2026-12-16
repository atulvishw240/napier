import Handlebars from "handlebars";
import type { NodeExecutor } from "@/features/executions/types";
import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { NonRetriableError } from "inngest";
import { prisma } from "@/lib/prisma";
import { decrypt } from "@/lib/encryption";

Handlebars.registerHelper("json", (context) => {
  const jsonString = JSON.stringify(context, null, 2);
  const safeString = new Handlebars.SafeString(jsonString);

  return safeString;
});

type OpenAIData = {
  variableName?: string;
  credentialId?: string;
  systemPrompt?: string;
  userPrompt?: string;
}

export const openaiExecutor: NodeExecutor<OpenAIData> =
async ({
  data,
  nodeId,
  userId,
  context,
  step,
  publish,
}) => {

  if (!publish) {
    throw new Error("Publisher not configured for this node");
  }
  
  await publish({
    nodeId,
    status: "loading",
  });

  if (!data.variableName) {
    await publish({
      nodeId,
      status: "error",
    });

    throw new NonRetriableError("OpenAI node: Variable name is missing");
  }

  if (!data.credentialId) {
    await publish({
      nodeId,
      status: "error",
    });

    throw new NonRetriableError("OpenAI node: Credential is required");
  }

  if (!data.userPrompt) {
    await publish({
      nodeId,
      status: "error",
    });

    throw new NonRetriableError("OpenAI node: User prompt is missing");
  }

  const systemPrompt = data.systemPrompt
    ? Handlebars.compile(data.systemPrompt)(context)
    : "You are a helpful assistant.";
  const userPrompt = Handlebars.compile(data.userPrompt)(context);

  const credential = await step.run("get-credential", () => {
    return prisma.credential.findUnique({
      where: {
        id: data.credentialId,
        userId,
      },
    });
  });

  if (!credential) {
    await publish({
      nodeId,
      status: "error",
    });
    
    throw new NonRetriableError("OpenAI node: Credential not found");
  }

  const openai = createOpenAI({
    apiKey: decrypt(credential.value),
  });

  try {
    const { steps } = await step.ai.wrap(
      "openai-generate-text",
      generateText,
      {
        model: openai("gpt-4.1"),
        system: systemPrompt,
        prompt: userPrompt,
        experimental_telemetry: {
          isEnabled: true,
          recordInputs: true,
          recordOutputs: true,
        },
      },
    );

    const text = 
      steps[0].content[0].type === "text"
        ? steps[0].content[0].text
        : "";

    await publish({
      nodeId,
      status: "success",
    }); 

    return {
      ...context,
      [data.variableName]: {
        text,
      },
    }
  } catch (error) {
    await publish({
      nodeId,
      status: "error",
    });

    throw error;
  }
};