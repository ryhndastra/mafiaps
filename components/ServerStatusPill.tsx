interface ServerStatusPillProps {
  online?: boolean;
  players?: number | null;
  loading?: boolean;
}

export function ServerStatusPill({
  online = true,
  players = null,
  loading = false,
}: ServerStatusPillProps) {
  const statusLabel = loading
    ? "Checking Server"
    : online
      ? "Server Online"
      : "Server Offline";

  const dotClass = loading
    ? "bg-amber-400"
    : online
      ? "bg-status-online"
      : "bg-red-500";

  return (
    <div
      role="status"
      aria-live="polite"
      className="relative inline-flex items-center select-none"
    >
      {/* Top-left snow cap */}
      <svg
        aria-hidden="true"
        viewBox="0 0 110 26"
        className="pointer-events-none absolute -top-3.5 left-2 z-20 h-5 w-24 drop-shadow-[0_2px_4px_rgba(8,51,74,0.14)]"
      >
        <path
          d="M4,22 C8,10 22,12 34,8 C48,3 60,2 72,11 C80,16 90,12 100,19 C104,22 104,25 98,25 L8,25 C3,25 2,24 4,22 Z"
          fill="#ffffff"
        />
        <path
          d="M8,22 C24,20 42,19 60,21 C76,22 88,21 98,23 L98,25 L8,25 Z"
          fill="#cbe7f8"
        />
      </svg>

      {/* Top-right snow drift & frost crest */}
      <svg
        aria-hidden="true"
        viewBox="0 0 96 42"
        className="pointer-events-none absolute -top-5 -right-3 z-20 h-9 w-20 drop-shadow-[0_2px_5px_rgba(8,51,74,0.16)]"
      >
        <path
          d="M6,26 C18,16 32,4 44,4 C50,4 48,14 54,15 C61,16 66,11 72,14 C78,17 88,15 91,20 C94,25 84,33 78,38 C74,41 72,33 74,26 C72,22 60,22 46,24 C30,26 14,28 6,26 Z"
          fill="#ffffff"
        />
        <path
          d="M14,25 C32,23 54,21 76,24 C81,25 82,30 78,36 C76,32 76,28 73,26 C55,24 32,26 14,25 Z"
          fill="#cbe7f8"
        />
      </svg>

      {/* Bottom-left snow overhang & icicles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 34"
        className="pointer-events-none absolute -bottom-5 -left-3.5 z-0 h-8 w-28 drop-shadow-[0_3px_6px_rgba(8,51,74,0.18)]"
      >
        <path
          d="M22,2 L112,2 C100,11 82,16 66,19 C50,22 36,28 24,31 C19,32 21,25 17,25 C12,25 9,31 4,31 C1,31 7,21 9,16 C11,11 6,9 11,5 Z"
          fill="#e6f4fc"
        />
        <path
          d="M24,2 L106,2 C94,9 78,13 62,16 C48,19 36,23 26,26 C22,27 23,21 19,21 C15,21 13,26 9,26 C7,26 12,17 14,13 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Bottom-right small icicle drip */}
      <svg
        aria-hidden="true"
        viewBox="0 0 36 18"
        className="pointer-events-none absolute -bottom-3 right-5 z-0 h-4 w-9 drop-shadow-[0_2px_4px_rgba(8,51,74,0.14)]"
      >
        <path
          d="M2,1 L34,1 C30,6 26,15 19,16 C12,17 8,8 2,1 Z"
          fill="#e6f4fc"
        />
        <path
          d="M6,1 L30,1 C27,5 24,11 19,12 C14,13 10,6 6,1 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Frosted glass pill body */}
      <div className="relative z-10 inline-flex items-center gap-2.5 rounded-full border border-white/85 bg-white/75 px-5 py-2 text-xs sm:text-sm font-semibold text-text-primary shadow-[0_10px_28px_rgba(8,51,74,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
        <span
          aria-hidden="true"
          className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass} ring-2 ring-white/80`}
        />
        <span>{statusLabel}</span>
        <span aria-hidden="true" className="text-text-muted">
          ·
        </span>
        <span className="font-mono tabular-nums text-accent">
          {loading ? "..." : players === null ? "--" : players.toLocaleString()}
        </span>
        <span className="text-text-secondary font-medium">Players</span>
      </div>
    </div>
  );
}
