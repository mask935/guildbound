import { useEffect, useState } from "react";

function getRemainingTime(targetDate) {
  const difference = new Date(targetDate).getTime() - new Date().getTime();

  if (difference <= 0) {
    return { expired: true, hours: 0, minutes: 0, seconds: 0 };
  }

  const hours = Math.floor(difference / (1000 * 60 * 60));
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return { expired: false, hours, minutes, seconds };
}

export default function FlashSaleBanner() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemainingTime("2026-04-30T23:59:59")
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getRemainingTime("2026-04-30T23:59:59"));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="panel glow-purple p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Flash Sale</p>
      <h3 className="mt-2 text-2xl font-bold">Limited guild merchant event</h3>
      <p className="mt-3 text-white/70">
        Time-limited offers are live for featured relics and apparel.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        {timeLeft.expired ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
            Sale ended
          </div>
        ) : (
          <>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs text-white/50">Hours</p>
              <p className="text-xl font-bold">{timeLeft.hours}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs text-white/50">Minutes</p>
              <p className="text-xl font-bold">{timeLeft.minutes}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs text-white/50">Seconds</p>
              <p className="text-xl font-bold">{timeLeft.seconds}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}