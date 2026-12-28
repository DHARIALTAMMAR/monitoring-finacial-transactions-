"use client";

import { useEffect, useState } from "react";

/** The current time, refreshed often enough for a clock that shows minutes. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const update = () => setNow(Date.now());
    const timer = setInterval(update, 10_000);
    // Timers slow down in hidden tabs, so catch up on return.
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return now;
}
