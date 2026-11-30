"use client";

import { useEffect, useState } from "react";

const timeZone = "Europe/Kyiv";
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone, month: "long", day: "numeric" });
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZoneName: "shortOffset",
});
export function KyivTime() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let nextMinute: number;

    function tick() {
      const current = new Date();
      setNow(current);
      nextMinute = window.setTimeout(tick, 60_000 - (current.getTime() % 60_000));
    }

    tick();
    return () => window.clearTimeout(nextMinute);
  }, []);

  const parts = now ? timeFormat.formatToParts(now) : [];
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value;
  const offset = part("timeZoneName");
  return (
    <div className="footer-group kyiv-time">
      <h2>{offset ? `${offset}, Kyiv` : "Kyiv"}</h2>
      {now && <time dateTime={now.toISOString()}>{dateFormat.format(now)} at {part("hour")}:{part("minute")}</time>}
    </div>
  );
}
