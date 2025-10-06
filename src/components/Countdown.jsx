import React from "react";
import useCountdown from "./useCountdown";

export default function Countdown({
  targetDate,
  title = "Nuestra boda comienza en:", // 👈 nuevo texto configurable
  showLabels = true,
}) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  const format = (n) => String(n).padStart(2, "0");

  return (
    <div className="flex flex-col items-center text-center text-white gap-4">
      {/* 🔹 Título arriba del contador */}
      {title && (
        <p className="text-2xl font-medium text-rose-700 mb-2 underline">
          {title}
        </p>
      )}

      {/* 🔹 Contador */}
      <div className="flex gap-4 justify-center">
        {days > 0 && (
          <>
            <div>
              <div className="text-4xl md:text-6xl text-rose-700">
                {format(days)}
              </div>
              {showLabels && (
                <div className="text-xs uppercase tracking-widest text-black">
                  Días
                </div>
              )}
            </div>
            <span className="text-3xl font-semibold text-black">:</span>
          </>
        )}

        <div>
          <div className="text-4xl md:text-6xl  text-rose-700">
            {format(hours)}
          </div>
          {showLabels && (
            <div className="text-xs uppercase tracking-widest text-black">
              Horas
            </div>
          )}
        </div>

        <span className="text-3xl font-semibold text-black">:</span>

        <div>
          <div className="text-4xl md:text-6xl  text-rose-700">
            {format(minutes)}
          </div>
          {showLabels && (
            <div className="text-xs uppercase tracking-widest text-black">
              Min
            </div>
          )}
        </div>

        <span className="text-3xl font-semibold text-black">:</span>

        <div>
          <div className="text-4xl md:text-6xl text-rose-700">
            {format(seconds)}
          </div>
          {showLabels && (
            <div className="text-xs uppercase tracking-widest text-black">
              Seg
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
