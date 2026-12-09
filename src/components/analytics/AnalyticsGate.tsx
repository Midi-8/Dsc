"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useConsent } from "@/components/legal/ConsentProvider";

export function AnalyticsGate() {
  const { consent, hydrated } = useConsent();
  const enabled = process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS !== "false";

  // Strictly gate analytics until the user has explicitly consented to Statistics
  if (!enabled || !hydrated || !consent?.analytics) {
    return null;
  }

  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
