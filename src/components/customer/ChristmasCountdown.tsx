import { useEffect, useState } from 'react';

interface CountdownState {
  mode: 'christmas' | 'christmas-day' | 'new-year';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  nextYear: number;
}

function getHolidayCountdown(): CountdownState {
  const now = new Date();
  const year = now.getFullYear();
  const christmasStart = new Date(year, 11, 25, 0, 0, 0);
  const christmasEnd = new Date(year, 11, 26, 0, 0, 0);

  if (now >= christmasStart && now < christmasEnd) {
    return {
      mode: 'christmas-day',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      nextYear: year + 1,
    };
  }

  let target = christmasStart;
  let mode: CountdownState['mode'] = 'christmas';

  if (now >= christmasEnd) {
    // Dec 26 - Dec 31: count down to New Year's Day
    target = new Date(year + 1, 0, 1, 0, 0, 0);
    mode = 'new-year';
  }

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    mode,
    days,
    hours,
    minutes,
    seconds,
    nextYear: year + 1,
  };
}

function pad(value: number) {
  return String(value).padStart(2, '0');
}

export function ChristmasCountdown() {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getHolidayCountdown(),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getHolidayCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (countdown.mode === 'christmas-day') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-300/45 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.28)]">
        🎅 Merry Christmas Today!
      </span>
    );
  }

  const label =
    countdown.mode === 'new-year'
      ? `to ${countdown.nextYear} 🎉`
      : 'to Christmas';

  return (
    <span
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sky-300/35 bg-slate-950/45 px-2.5 py-0.5 text-[10px] font-semibold text-sky-100 shadow-[0_0_12px_rgba(56,189,248,0.22)] backdrop-blur-sm"
      title={`Live countdown ${label}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
      <span className="font-mono font-bold tracking-tight text-amber-200 tabular-nums">
        {countdown.days}d : {pad(countdown.hours)}h : {pad(countdown.minutes)}m
        <span className="hidden md:inline"> : {pad(countdown.seconds)}s</span>
      </span>
      <span className="hidden sm:inline text-sky-200/90">{label}</span>
    </span>
  );
}
