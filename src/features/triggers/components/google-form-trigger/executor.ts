import type { NodeExecutor } from "@/features/executions/types";

type GoogleFormTriggerData = Record<string, unknown>;

export const googleFormTriggerExecutor: NodeExecutor<GoogleFormTriggerData> =
async ({
  nodeId,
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

  const result = await step.run("google-form-trigger", async () => context);

  await publish({
    nodeId,
    status: "success",
  });

  return result;
};