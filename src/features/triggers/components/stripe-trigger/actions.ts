"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { stripeTriggerChannel } from "@/inngest/channels/stripe-trigger";
import { inngest } from "@/inngest/client";

export type StripeTriggerToken = ClientSubscriptionToken;

export async function fetchStripeTriggerRealtimeToken(): Promise<StripeTriggerToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: stripeTriggerChannel,
    topics: ["status"],
  });

  return token;
}