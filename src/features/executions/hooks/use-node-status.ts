
import {
  useRealtime,
  type ClientSubscriptionToken,
} from "inngest/react";

import { useEffect, useState } from "react";
import { httpRequestChannel } from "@/inngest/channels/http-request";
import type { NodeStatus } from "@/components/react-flow/node-status-indicator";

interface UseNodeStatusOptions {
  nodeId: string;
  refreshToken: () => Promise<ClientSubscriptionToken>;
}

export function useNodeStatus({
  nodeId,
  refreshToken,
}: UseNodeStatusOptions) {
  const [status, setStatus] = useState<NodeStatus>("initial");

  const { messages } = useRealtime({
    channel: httpRequestChannel,
    topics: ["status"],
    token: refreshToken,
    enabled: true,
  });

  useEffect(() => {
    const latestMessage = messages.all
      .filter(
        (msg) =>
          msg.kind === "data" &&
          msg.data.nodeId === nodeId,
      )
      .at(-1);

    if (latestMessage?.kind === "data") {
      setStatus(latestMessage.data.status as NodeStatus);
    }
  }, [messages.all, nodeId]);

  console.log("Error code: ", status);
  return status;
}
