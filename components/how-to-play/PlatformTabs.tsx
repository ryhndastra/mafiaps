import Image from "next/image";
import {
  RiAndroidLine,
  RiAppleLine,
  RiMacbookLine,
  RiWindowsLine,
} from "@remixicon/react";
import { PLATFORM_CONFIGS, PLATFORM_ORDER } from "./data";
import type { GuideMethod, PlatformId } from "./types";

interface PlatformTabsProps {
  activePlatform: PlatformId;
  onSelectPlatform: (id: PlatformId) => void;
}

function PlatformIcon({ platform }: { platform: PlatformId }) {
  if (platform === "windows") return <RiWindowsLine size={22} aria-hidden="true" />;
  if (platform === "android") return <RiAndroidLine size={22} aria-hidden="true" />;
  if (platform === "ios") return <RiAppleLine size={22} aria-hidden="true" />;
  return <RiMacbookLine size={22} aria-hidden="true" />;
}

export function PlatformTabs({
  activePlatform,
  onSelectPlatform,
}: PlatformTabsProps) {
  return (
    <div className="relative w-full">
      <div
        aria-hidden="true"
        className="htp-peek-left pointer-events-none absolute left-4 sm:left-8 -top-[70px] sm:-top-[82px] z-0 select-none will-change-transform"
      >
        <Image
          src="/images/tutorial-peek-left.png"
          alt=""
          width={817}
          height={901}
          className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_6px_12px_rgba(8,51,74,0.16)]"
        />
      </div>

      <div
        aria-hidden="true"
        className="htp-peek-right pointer-events-none absolute right-4 sm:right-8 -top-[72px] sm:-top-[84px] z-0 select-none will-change-transform"
      >
        <Image
          src="/images/tutorial-peek-right.png"
          alt=""
          width={773}
          height={968}
          className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_6px_12px_rgba(8,51,74,0.16)]"
        />
      </div>

      <div
        role="tablist"
        aria-label="Choose your device"
        className="relative z-10 grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 rounded-3xl border border-white/80 bg-white/55 p-2 shadow-[0_18px_48px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(126,192,227,0.25)] backdrop-blur-md"
      >
        {PLATFORM_ORDER.map((id) => {
          const cfg = PLATFORM_CONFIGS[id];
          const isSelected = activePlatform === id;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectPlatform(id)}
              className={`group flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-2xl border px-3 py-3 text-center transition-all duration-200 ${
                isSelected
                  ? "border-white/45 bg-accent/90 text-text-on-accent shadow-[0_10px_24px_rgba(0,107,153,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md"
                  : "border-white/40 bg-white/32 text-text-primary hover:border-white/85 hover:bg-white/65 hover:text-accent"
              }`}
            >
              <PlatformIcon platform={id} />
              <span className="text-sm font-bold tracking-tight">{cfg.label}</span>
              <span
                className={`text-[11px] font-medium ${
                  isSelected ? "text-white/85" : "text-text-muted"
                }`}
              >
                {cfg.shortTag}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface MethodSwitcherProps {
  methods: GuideMethod[];
  activeMethodId: string;
  onSelectMethod: (methodId: string) => void;
}

export function MethodSwitcher({
  methods,
  activeMethodId,
  onSelectMethod,
}: MethodSwitcherProps) {
  if (methods.length <= 1) return null;

  return (
    <div className="mt-5">
      <p className="mb-2 text-xs font-semibold text-text-muted">Method</p>
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/75 bg-white/40 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md">
        {methods.map((method) => {
          const isSelected = method.id === activeMethodId;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? "bg-accent/90 text-text-on-accent shadow-xs"
                  : "text-text-secondary hover:bg-white/70 hover:text-text-primary"
              }`}
            >
              <span>{method.label}</span>
              {method.recommended && (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-emerald-500/15 text-emerald-700"
                  }`}
                >
                  Recommended
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
