import { useState, useEffect } from "react";

export default function useCountdown(targetDate, onComplete) {
  const countDownDate = new Date(targetDate).getTime();

  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = countDownDate - Date.now();
    return diff > 0 ? diff : 0;
  });

  useEffect(() => {
    if (isNaN(countDownDate)) return;

    const interval = setInterval(() => {
      const diff = countDownDate - Date.now();
      setTimeLeft(diff > 0 ? diff : 0);

      if (diff <= 0) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [countDownDate, onComplete]);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return { days, hours, minutes, seconds };
}
