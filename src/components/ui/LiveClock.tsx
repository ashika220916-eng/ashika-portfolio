"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const subscribe = (onTick: () => void): (() => void) => {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
};

const getTime = (): string => formatter.format(new Date());
const getServerTime = (): string => "--:--:--";

type LiveClockProps = {
  /** Show seconds (ticks every second either way). */
  seconds?: boolean;
  className?: string;
};

/** Local time in Chennai, e.g. `13:16 (IST)`. Rendered as <time> for screen readers. */
export function LiveClock({ seconds = false, className }: LiveClockProps) {
  const full = useSyncExternalStore(subscribe, getTime, getServerTime);
  const shown = seconds ? full : full.slice(0, 5);

  return (
    <span className={className}>
      <time suppressHydrationWarning aria-label={`Local time in ${site.location.city}: ${shown}`}>
        {shown}
      </time>{" "}
      <span aria-hidden="true">({site.location.timeZoneLabel})</span>
    </span>
  );
}
