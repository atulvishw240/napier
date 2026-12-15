import type { GetStepTools, Inngest } from "inngest";

export type WorkflowContext = Record<string, unknown>;

export type StepTools = GetStepTools<Inngest.Any>;

export type NodeStatus = "loading" | "success" | "error";

export interface NodeExecutorParams<TData = Record<string, unknown>> {
  data: TData;
  nodeId: string;
  userId: string;
  context: WorkflowContext;
  step: StepTools;
  publish?: NodePublisher;
}

export type NodeExecutor<TData = Record<string, unknown>> = (
  params: NodeExecutorParams<TData>,
) => Promise<WorkflowContext>;

export type NodePublisher<TPayload = any> = (data: TPayload,) => Promise<void>;

export type PublisherFactory = (
  step: StepTools,
  nodeId: string,
) => NodePublisher;