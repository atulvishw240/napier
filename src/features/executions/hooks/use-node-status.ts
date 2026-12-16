
import {
  useRealtime,
  type ClientSubscriptionToken,
} from "inngest/react";

import { useEffect, useState } from "react";
import { httpRequestChannel } from "@/inngest/channels/http-request";
import type { NodeStatus } from "@/components/react-flow/node-status-indicator";
import { manualTriggerChannel } from "@/inngest/channels/manual-trigger";
import { googleFormTriggerChannel } from "@/inngest/channels/google-form-trigger";
import { stripeTriggerChannel } from "@/inngest/channels/stripe-trigger";
import { geminiChannel } from "@/inngest/channels/gemini";
import { openaiChannel } from "@/inngest/channels/openai";
import { anthropicChannel } from "@/inngest/channels/anthropic";
import { discordChannel } from "@/inngest/channels/discord";
import { slackChannel } from "@/inngest/channels/slack";

type NodeStatusChannel =
  | typeof httpRequestChannel
  | typeof manualTriggerChannel
  | typeof googleFormTriggerChannel
  | typeof stripeTriggerChannel
  | typeof geminiChannel
  | typeof openaiChannel
  | typeof anthropicChannel
  | typeof discordChannel
  | typeof slackChannel

interface UseNodeStatusOptions {
  nodeId: string;
  channel: NodeStatusChannel;
  refreshToken: () => Promise<ClientSubscriptionToken>;
}

export function useNodeStatus({
  nodeId,
  channel,
  refreshToken,
}: UseNodeStatusOptions) {
  const [status, setStatus] = useState<NodeStatus>("initial");

  const { messages } = useRealtime({
    channel: channel,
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

  return status;
}
