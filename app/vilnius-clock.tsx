"use client";

import { useEffect, useState } from "react";

const minute = 60_000;
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Vilnius",
  timeZoneName: "shortOffset",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function VilniusClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: number;

    function update() {
      window.clearTimeout(timer);
      if (document.hidden) return;

      const time = new Date();
      setNow(time);
      timer = window.setTimeout(update, minute - time.getTime() % minute);
    }

    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const parts = now && Object.fromEntries(formatter.formatToParts(now).map(({ type, value }) => [type, value]));

  return (
    <div className="footer-links clock">
      <p>{parts ? `${parts.timeZoneName}, Vilnius` : "Vilnius"}</p>
      {now && parts && (
        <time dateTime={now.toISOString()}>
          {parts.month} {parts.day} at {parts.hour}:{parts.minute}
        </time>
      )}
    </div>
  );
}
