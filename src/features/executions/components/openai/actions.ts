"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { inngest } from "@/inngest/client";
import { openaiChannel } from "@/inngest/channels/openai";

export type OpenAIToken = ClientSubscriptionToken;

export async function fetchOpenAIRealtimeToken(): Promise<OpenAIToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: openaiChannel,
    topics: ["status"],
  });

  return token;
}