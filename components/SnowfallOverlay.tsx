import type { CSSProperties } from "react";

const SNOWFLAKES = [
  { left: "5%", size: 2.5, duration: "16s", delay: "-3s", drift: "10px", opacity: 0.36 },
  { left: "14%", size: 3, duration: "18s", delay: "-11s", drift: "-12px", opacity: 0.4 },
  { left: "26%", size: 2.5, duration: "15s", delay: "-6s", drift: "14px", opacity: 0.34 },
  { left: "39%", size: 3, duration: "17s", delay: "-14s", drift: "-10px", opacity: 0.38 },
  { left: "53%", size: 2.5, duration: "19s", delay: "-2s", drift: "12px", opacity: 0.34 },
  { left: "68%", size: 3, duration: "16s", delay: "-9s", drift: "-14px", opacity: 0.38 },
  { left: "82%", size: 2.5, duration: "17s", delay: "-5s", drift: "11px", opacity: 0.35 },
  { left: "93%", size: 3, duration: "15s", delay: "-12s", drift: "-12px", opacity: 0.38 },
  { left: "10%", size: 5, duration: "11s", delay: "-2s", drift: "18px", opacity: 0.65 },
  { left: "28%", size: 5.5, duration: "10.5s", delay: "-7s", drift: "-16px", opacity: 0.68 },
  { left: "47%", size: 5, duration: "12s", delay: "-4s", drift: "20px", opacity: 0.62 },
  { left: "64%", size: 5.5, duration: "10s", delay: "-9s", drift: "-18px", opacity: 0.68 },
  { left: "79%", size: 5, duration: "11.5s", delay: "-1s", drift: "16px", opacity: 0.62 },
  { left: "91%", size: 5.5, duration: "10.5s", delay: "-6s", drift: "-18px", opacity: 0.66 },
];

export function SnowfallOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden [contain:strict]"
    >
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="snowflake absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
