"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { googleFormTriggerChannel } from "@/inngest/channels/google-form-trigger";
import { inngest } from "@/inngest/client";

export type GoogleFormTriggerToken = ClientSubscriptionToken;

export async function fetchGoogleFormTriggerRealtimeToken(): Promise<GoogleFormTriggerToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: googleFormTriggerChannel,
    topics: ["status"],
  });

  return token;
}