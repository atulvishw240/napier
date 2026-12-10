import type { NodeExecutor } from "@/features/executions/types";

type ManualTriggerData = Record<string, unknown>;

export const manualTriggerExecutor: NodeExecutor<ManualTriggerData> =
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

  const result = await step.run("manual-trigger", async () => context);

  await publish({
    nodeId,
    status: "success",
  });

  return result;
};