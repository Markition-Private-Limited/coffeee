"use client";

import { useEffect, useState } from "react";
import { HOURS, WEEKDAY_LABELS, type DayHours } from "./home-data";

const KARACHI_TZ = "Asia/Karachi";

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

// A day's shift as an absolute minute range inside a repeating 7×1440
// minute week, starting Sunday 00:00. A close time at or before its open
// time means the shift rolls past midnight into the next day.
function shiftRange(dayIndex: number, hours: DayHours) {
  const open = toMinutes(hours.open);
  const close = toMinutes(hours.close);
  const duration = close > open ? close - open : 1440 - open + close;
  const start = dayIndex * 1440 + open;
  return { start, end: start + duration };
}

function readKarachiNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: KARACHI_TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const weekdayShort = parts.find((p) => p.type === "weekday")!.value;
  const hour = Number(parts.find((p) => p.type === "hour")!.value);
  const minute = Number(parts.find((p) => p.type === "minute")!.value);
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekdayShort);

  return { dayIndex, minutesOfDay: hour * 60 + minute };
}

function computeStatus() {
  const { dayIndex, minutesOfDay } = readKarachiNow();
  const nowAbsolute = dayIndex * 1440 + minutesOfDay;

  // A shift that rolls past midnight can still be open from a start of
  // yesterday or today — check both, that's the only way the current
  // moment can fall inside an overnight shift.
  const todayShift = shiftRange(dayIndex, HOURS[dayIndex]);
  const yesterdayIndex = (dayIndex + 6) % 7;
  const yesterdayShift = shiftRange(yesterdayIndex, HOURS[yesterdayIndex]);

  const isOpen =
    (nowAbsolute >= todayShift.start && nowAbsolute < todayShift.end) ||
    (nowAbsolute >= yesterdayShift.start && nowAbsolute < yesterdayShift.end) ||
    // the yesterday shift's range can extend past the week boundary when
    // yesterday is Saturday (index 6) and today is Sunday (index 0)
    (nowAbsolute + 7 * 1440 >= yesterdayShift.start && nowAbsolute + 7 * 1440 < yesterdayShift.end);

  return { todayIndex: dayIndex, isOpen };
}

function formatHours(hours: DayHours) {
  const format = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return m === 0 ? `${h12} ${period}` : `${h12}:${String(m).padStart(2, "0")} ${period}`;
  };
  return `${format(hours.open)} – ${format(hours.close)}`;
}

export default function OpeningHours() {
  const [status, setStatus] = useState<{ todayIndex: number; isOpen: boolean } | null>(null);

  useEffect(() => {
    setStatus(computeStatus());
    const id = setInterval(() => setStatus(computeStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl">
          Opening hours
        </h2>
        {status && (
          <span
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${
              status.isOpen ? "bg-espresso text-white" : "bg-black/70 text-white"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${status.isOpen ? "bg-[#8fd99f]" : "bg-white/50"}`}
              aria-hidden
            />
            {status.isOpen ? "Open now" : "Closed now"}
          </span>
        )}
      </div>

      <ul className="mt-5 flex flex-col divide-y divide-espresso/10 overflow-hidden rounded-2xl border border-espresso/10 bg-paper">
        {WEEKDAY_LABELS.map((label, i) => {
          const isToday = status?.todayIndex === i;
          return (
            <li
              key={label}
              className={`flex items-center justify-between px-5 py-3 text-sm sm:text-base ${
                isToday ? "bg-espresso text-white" : "text-espresso/80"
              }`}
            >
              <span className={isToday ? "font-semibold" : ""}>{label}</span>
              <span className={isToday ? "font-semibold" : ""}>{formatHours(HOURS[i])}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
