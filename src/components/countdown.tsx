"use client";

import { useEffect, useState } from "react";

type Parts = { days: string; hours: string; minutes: string; seconds: string };

const PLACEHOLDER: Parts = { days: "--", hours: "--", minutes: "--", seconds: "--" };

const pad = (n: number) => String(n).padStart(2, "0");

/** Time left until `end` (ms since epoch), or null once it has passed. */
function timeLeft(end: number): Parts | null {
  const diff = end - Date.now();
  if (diff <= 0) return null;
  const s = Math.floor(diff / 1000);
  return {
    days: String(Math.floor(s / 86400)),
    hours: pad(Math.floor((s % 86400) / 3600)),
    minutes: pad(Math.floor((s % 3600) / 60)),
    seconds: pad(s % 60),
  };
}

/** Ticking days/hours/minutes/seconds until `target` (an ISO 8601 date-time). */
export function Countdown({ target }: { target: string }) {
  // Placeholders until the first client tick, so server and client render the same HTML.
  const [parts, setParts] = useState<Parts | null>(PLACEHOLDER);

  useEffect(() => {
    const end = new Date(target).getTime();
    const id = setInterval(tick, 1000);
    function tick() {
      const next = timeLeft(end);
      setParts(next);
      if (!next) clearInterval(id);
    }
    tick();
    return () => clearInterval(id);
  }, [target]);

  if (!parts) {
    return (
      <p className="countdown-done">Any moment now. Refresh and cross your hooves.</p>
    );
  }

  return (
    <ul className="timer" aria-live="off">
      <li>
        <span className="num">{parts.days}</span>
        <span className="unit">Days</span>
      </li>
      <li>
        <span className="num">{parts.hours}</span>
        <span className="unit">Hours</span>
      </li>
      <li>
        <span className="num">{parts.minutes}</span>
        <span className="unit">Min</span>
      </li>
      <li>
        <span className="num">{parts.seconds}</span>
        <span className="unit">Sec</span>
      </li>
    </ul>
  );
}
