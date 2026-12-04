import { InitialNode } from "@/components/initial-node";
import { NodeType } from "../../generated/prisma/enums";
import type { NodeTypes } from "@xyflow/react";
import { HttpRequestNode } from "@/features/executions/components/http-request/node";

export const nodeComponents = {
  [NodeType.INITIAL]: InitialNode,
  [NodeType.HTTP_REQUEST]: HttpRequestNode,
} as const satisfies NodeTypes

export type RegisterNodeType = keyof typeof nodeComponents;