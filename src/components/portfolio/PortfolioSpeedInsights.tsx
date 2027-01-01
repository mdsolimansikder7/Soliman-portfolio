"use client";

import { SpeedInsights } from "@vercel/speed-insights/next";

export default function PortfolioSpeedInsights() {
  return (
    <SpeedInsights
      beforeSend={(event) => {
        if (
          event.url.includes("/admon") ||
          event.url.includes("/admin")
        ) {
          return null;
        }
        return event;
      }}
    />
  );
}
