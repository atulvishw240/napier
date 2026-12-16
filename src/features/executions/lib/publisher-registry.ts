import { manualTriggerChannel } from "@/inngest/channels/manual-trigger";
import { NodeType } from "../../../../generated/prisma/enums";
import type { PublisherFactory } from "../types";
import { StepTools } from "../types";

import { httpRequestChannel } from "@/inngest/channels/http-request";
import { googleFormTriggerChannel } from "@/inngest/channels/google-form-trigger";
import { stripeTriggerChannel } from "@/inngest/channels/stripe-trigger";
import { geminiChannel } from "@/inngest/channels/gemini";
import { openaiChannel } from "@/inngest/channels/openai";
import { anthropicChannel } from "@/inngest/channels/anthropic";
import { discordChannel } from "@/inngest/channels/discord";
import { slackChannel } from "@/inngest/channels/slack";

// Import other node channels here as you create them.
const publishers: Partial<Record<NodeType, PublisherFactory>> = {
  // Http node
  [NodeType.HTTP_REQUEST]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `http-request-${nodeId}-${data.status}`,
      httpRequestChannel.status,
      data,
    );
  },

  // Gemini node
  [NodeType.GEMINI]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `gemini-${nodeId}-${data.status}`,
      geminiChannel.status,
      data,
    );
  },

  // Openai node
  [NodeType.OPENAI]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `openai-${nodeId}-${data.status}`,
      openaiChannel.status,
      data,
    );
  },

  // Openai node
  [NodeType.ANTHROPIC]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `anthropic-${nodeId}-${data.status}`,
      anthropicChannel.status,
      data,
    );
  },

  // Discord node
  [NodeType.DISCORD]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `discord-${nodeId}-${data.status}`,
      discordChannel.status,
      data,
    );
  },

  // Slack Node
  [NodeType.SLACK]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `slack-${nodeId}-${data.status}`,
      slackChannel.status,
      data,
    );
  },

  // Manual trigger node
  [NodeType.MANUAL_TRIGGER]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `manual-trigger-${nodeId}-${data.status}`,
      manualTriggerChannel.status,
      data,
    );
  },

  // Google Form trigger node
  [NodeType.GOOGLE_FORM_TRIGGER]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `google-form-trigger-${nodeId}-${data.status}`,
      googleFormTriggerChannel.status,
      data,
    );
  },

  // Stripe trigger node
  [NodeType.STRIPE_TRIGGER]: (step, nodeId) => async (data) => {
    await step.realtime.publish(
      `stripe-trigger-${nodeId}-${data.status}`,
      stripeTriggerChannel.status,
      data,
    );
  },
};

export function getPublisher(type: NodeType, step: StepTools, nodeId: string) {
  const factory = publishers[type];

  if (!factory) {
    return undefined;
  }

  return factory(step, nodeId);
}
