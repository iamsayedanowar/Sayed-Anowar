"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTextMorph } from "torph/react";

import { InlineScript } from "@/components/inline-script";

import { IntroItem, IntroItemContent, IntroItemIcon } from "./intro-item";

export function CurrentLocalTimeItem({ timeZone }: CurrentLocalTimeItemProps) {
  const uid = useId();
  const ids = {
    hour: `lt-hour-${uid}`,
    colon: `lt-colon-${uid}`,
    minute: `lt-minute-${uid}`,
    period: `lt-period-${uid}`,
    diff: `lt-diff-${uid}`,
    hands: `lt-hands-${uid}`,
  };

  const [time, setTime] = useState({ hour: "", minute: "", period: "" });
  const [diffText, setDiffText] = useState("");
  // Deterministic 12:00 for SSR; the inline script corrects it before paint.
  const [handsPath, setHandsPath] = useState(() => clockHandsPath(12, 0));
  const colonRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const updateTime = () => {
      const { time, diff, hour, minute } = computeClock(timeZone);
      setTime(time);
      setDiffText(diff);
      setHandsPath(clockHandsPath(hour, minute));
      // Every tick, so a system clock change can't leave the blink off-beat.
      syncBlink(colonRef.current);

      // Aligned to the wall-clock minute so the morph lands when the minute
      // actually changes, not up to 59s later.
      timeout = setTimeout(updateTime, 60000 - (Date.now() % 60000));
    };

    updateTime();

    return () => clearTimeout(timeout);
  }, [timeZone]);

  return (
    <IntroItem>
      <IntroItemIcon>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="10" />
          <path id={ids.hands} d={handsPath} suppressHydrationWarning />
        </svg>
      </IntroItemIcon>

      <IntroItemContent>
        {/* Split so each number rolls by place value; torph treats "11:05"
            as text because of the colon. */}
        <MorphText id={ids.hour} value={time.hour} />
        <span
          ref={colonRef}
          id={ids.colon}
          className="motion-safe:animate-blink"
        >
          :
        </span>
        <MorphText id={ids.minute} value={time.minute} />{" "}
        <MorphText id={ids.period} value={time.period} />
        <span
          id={ids.diff}
          className="text-muted-foreground"
          aria-hidden
          suppressHydrationWarning
        >
          {diffText}
        </span>
      </IntroItemContent>

      <InlineScript html={getInlineScript(timeZone, ids)} />
    </IntroItem>
  );
}

function MorphText({ id, value }: { id: string; value: string }) {
  const { ref, update } = useTextMorph({ duration: 600 });

  // The first value adopts the text painted by the inline script, unanimated.
  useEffect(() => {
    update(value);
  }, [value, update]);

  return (
    <span
      ref={ref}
      id={id}
      // Empty innerHTML leaves the children to torph instead of React.
      dangerouslySetInnerHTML={{ __html: "" }}
      suppressHydrationWarning
    />
  );
}

type CurrentLocalTimeItemProps = {
  timeZone: string;
};

type ClockIds = {
  hour: string;
  colon: string;
  minute: string;
  period: string;
  diff: string;
  hands: string;
};

// The functions below are serialized via `.toString()` into the pre-hydration
// script, so they must stay self-contained: globals and arguments only, no
// module-scope references.

function clockHandsPath(hour: number, minute: number) {
  const h = hour % 12;
  const round = (n: number) => Math.round(n * 1000) / 1000;

  const minuteAngle = (minute / 60) * 2 * Math.PI;
  const hourAngle = ((h + minute / 60) / 12) * 2 * Math.PI;

  const hx = round(12 + 3.6 * Math.sin(hourAngle));
  const hy = round(12 - 3.6 * Math.cos(hourAngle));
  const mx = round(12 + 6 * Math.sin(minuteAngle));
  const my = round(12 - 6 * Math.cos(minuteAngle));

  return `M12 12 L${hx} ${hy} M12 12 L${mx} ${my}`;
}

export function computeClock(timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const h24 = Number(part("hour")) % 24;
  const hour12 = h24 % 12 || 12;
  const time = {
    hour: String(hour12).padStart(2, "0"),
    minute: part("minute"),
    period: h24 >= 12 ? "PM" : "AM",
  };

  // Compute target UTC offset from its wall-clock fields via Date.UTC so the
  // viewer's local DST parser cannot shift the value around DST transitions.
  const viewerOffset = -now.getTimezoneOffset();
  const targetWallUtc = Date.UTC(
    Number(part("year")),
    Number(part("month")) - 1,
    Number(part("day")),
    h24,
    Number(part("minute")),
    Number(part("second")),
  );
  const targetOffset = Math.round((targetWallUtc - now.getTime()) / 60000);
  const diffMinutes = Math.round(targetOffset - viewerOffset);
  const absMinutes = Math.abs(diffMinutes);
  const hours = Math.floor(absMinutes / 60);
  const minutes = absMinutes % 60;
  const formattedDiff =
    hours > 0 && minutes > 0
      ? `${hours}h ${minutes}m`
      : hours > 0
        ? `${hours}h`
        : `${minutes}m`;
  const diff =
    diffMinutes === 0
      ? " // same time"
      : ` // ${formattedDiff} ${diffMinutes > 0 ? "ahead" : "behind"}`;

  return {
    time,
    diff,
    hour: hour12,
    minute: parseInt(time.minute, 10),
  };
}

// CSS starts the blink whenever the element is styled; pinning it to the wall
// clock shows the colon on even seconds like macOS, so it is visible as the
// minute ticks over. `document.timeline.currentTime` is the frame start and
// lags by the whole parse or hydration task, hence `performance.now()`.
function syncBlink(el: Element | null) {
  const startTime = performance.now() - (Date.now() % 2000);
  el?.getAnimations().forEach((animation) => {
    animation.startTime = startTime;
  });
}

function runClockScript(
  timeZone: string,
  ids: ClockIds,
  compute: typeof computeClock,
  handsPath: typeof clockHandsPath,
  sync: typeof syncBlink,
) {
  try {
    const { time, diff, hour, minute } = compute(timeZone);
    const setText = (id: string, text: string) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText(ids.hour, time.hour);
    setText(ids.minute, time.minute);
    setText(ids.period, time.period);
    setText(ids.diff, diff);
    document
      .getElementById(ids.hands)
      ?.setAttribute("d", handsPath(hour, minute));
    sync(document.getElementById(ids.colon));
  } catch {}
}

// Blocking inline script that paints the viewer-local clock before hydration
// (Next.js "prevent flash before hydration"). Sharing `computeClock` with the
// effect guarantees the pre-hydration value matches what React renders.
function getInlineScript(timeZone: string, ids: ClockIds) {
  return `(${runClockScript.toString()})(${JSON.stringify(timeZone)},${JSON.stringify(ids)},${computeClock.toString()},${clockHandsPath.toString()},${syncBlink.toString()})`;
}
