"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  RiAwardLine,
  RiLock2Line,
  RiMedal2Line,
  RiRefreshLine,
  RiVipCrownFill,
  RiVipDiamondLine,
} from "@remixicon/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type LeaderboardCategory = "world_locks" | "gems" | "growpass_points";

export interface LeaderboardEntry {
  rank: number;
  growId: string;
  value: number;
  guild?: string;
}

export interface LeaderboardData {
  world_locks: LeaderboardEntry[];
  gems: LeaderboardEntry[];
  growpass_points: LeaderboardEntry[];
}

interface LeaderboardSectionProps {
  data?: LeaderboardData;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const CATEGORIES: Array<{
  id: LeaderboardCategory;
  label: string;
  unit: string;
}> = [
  { id: "world_locks", label: "World Locks", unit: "WL" },
  { id: "gems", label: "Gems", unit: "Gems" },
  { id: "growpass_points", label: "Growpass Points", unit: "GP" },
];

const PODIUM_CHARACTERS: Record<
  1 | 2 | 3,
  { src: string; alt: string; poseClass: string; width: number; height: number }
> = {
  1: {
    src: "/images/podium-1.png",
    alt: "Rank 1 Mafia character standing with golden trophy and Blue Gem Lock",
    poseClass: "h-20 sm:h-32 md:h-36 w-auto -mb-1.5 sm:-mb-2.5",
    width: 880,
    height: 906,
  },
  2: {
    src: "/images/podium-2.png",
    alt: "Rank 2 Mafia character standing with icy Diamond Lock",
    poseClass: "h-16 sm:h-28 md:h-32 w-auto -mb-1.5 sm:-mb-2.5",
    width: 676,
    height: 899,
  },
  3: {
    src: "/images/podium-3.png",
    alt: "Rank 3 Mafia character sitting on the podium edge holding a golden World Lock",
    poseClass: "h-16 sm:h-28 md:h-32 w-auto -mb-4 sm:-mb-6 md:-mb-7",
    width: 705,
    height: 806,
  },
};

const SAMPLE_LEADERBOARD: LeaderboardData = {
  world_locks: [
    { rank: 1, growId: "VitoFrost", value: 48250, guild: "SYNDICATE" },
    { rank: 2, growId: "KaelWinter", value: 41900, guild: "GLACIER" },
    { rank: 3, growId: "NoraIce", value: 37420, guild: "SYNDICATE" },
    { rank: 4, growId: "RakaGrow", value: 31800, guild: "NORTH" },
    { rank: 5, growId: "SableMafia", value: 29450, guild: "SYNDICATE" },
    { rank: 6, growId: "DionLocks", value: 26100, guild: "VALLEY" },
    { rank: 7, growId: "MikaSnow", value: 23780, guild: "GLACIER" },
    { rank: 8, growId: "ReyTrade", value: 21540, guild: "NORTH" },
    { rank: 9, growId: "ZakiFarm", value: 19820, guild: "VALLEY" },
    { rank: 10, growId: "TamaCold", value: 18350, guild: "FROST" },
  ],
  gems: [
    { rank: 1, growId: "ZakiFarm", value: 14850000, guild: "VALLEY" },
    { rank: 2, growId: "VitoFrost", value: 13200000, guild: "SYNDICATE" },
    { rank: 3, growId: "MikaSnow", value: 11940000, guild: "GLACIER" },
    { rank: 4, growId: "RakaGrow", value: 10450000, guild: "NORTH" },
    { rank: 5, growId: "TamaCold", value: 9680000, guild: "FROST" },
    { rank: 6, growId: "KaelWinter", value: 8920000, guild: "GLACIER" },
    { rank: 7, growId: "NoraIce", value: 8150000, guild: "SYNDICATE" },
    { rank: 8, growId: "SableMafia", value: 7640000, guild: "SYNDICATE" },
    { rank: 9, growId: "DionLocks", value: 7110000, guild: "VALLEY" },
    { rank: 10, growId: "ReyTrade", value: 6590000, guild: "NORTH" },
  ],
  growpass_points: [
    { rank: 1, growId: "NoraIce", value: 12450, guild: "SYNDICATE" },
    { rank: 2, growId: "SableMafia", value: 11820, guild: "SYNDICATE" },
    { rank: 3, growId: "KaelWinter", value: 10940, guild: "GLACIER" },
    { rank: 4, growId: "MikaSnow", value: 9870, guild: "GLACIER" },
    { rank: 5, growId: "VitoFrost", value: 9320, guild: "SYNDICATE" },
    { rank: 6, growId: "ReyTrade", value: 8760, guild: "NORTH" },
    { rank: 7, growId: "RakaGrow", value: 8190, guild: "NORTH" },
    { rank: 8, growId: "TamaCold", value: 7640, guild: "FROST" },
    { rank: 9, growId: "ZakiFarm", value: 7210, guild: "VALLEY" },
    { rank: 10, growId: "DionLocks", value: 6880, guild: "VALLEY" },
  ],
};

function CategoryIcon({ category }: { category: LeaderboardCategory }) {
  if (category === "world_locks") {
    return <RiLock2Line size={16} aria-hidden="true" />;
  }
  if (category === "gems") {
    return <RiVipDiamondLine size={16} aria-hidden="true" />;
  }
  return <RiAwardLine size={16} aria-hidden="true" />;
}

function getInitials(name: string) {
  return name.slice(0, 2).toUpperCase();
}

function PodiumLedgeSnow({ wide }: { wide?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -top-2.5 left-0 right-0 z-20 w-full ${
        wide ? "h-5" : "h-4"
      }`}
    >
      <path
        d="M0,18 C18,6 42,10 68,4 C96,-1 124,2 152,9 C178,15 206,6 228,13 C236,16 240,18 240,22 L0,22 Z"
        fill="#ffffff"
      />
      <path
        d="M0,19 C48,16 108,16 168,18 C202,19 224,18 240,20 L240,23 L0,23 Z"
        fill="#cbe7f8"
      />
    </svg>
  );
}

export function LeaderboardSection({
  data,
  loading = false,
  error = null,
  onRetry,
}: LeaderboardSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ridgeBackRef = useRef<SVGSVGElement>(null);
  const ridgeMidRef = useRef<SVGSVGElement>(null);
  const mistVeilRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const podiumWrapRef = useRef<HTMLDivElement>(null);
  const tableWrapRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  const [activeCategory, setActiveCategory] =
    useState<LeaderboardCategory>("world_locks");

  const isSample = !data;
  const source = data ?? SAMPLE_LEADERBOARD;
  const entries = source[activeCategory] ?? [];
  const activeMeta =
    CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0];

  const topThree = entries.slice(0, 3);
  const restRows = entries.slice(3, 10);

  const podiumSlots = [
    { entry: topThree[1], place: 2 as const },
    { entry: topThree[0], place: 1 as const },
    { entry: topThree[2], place: 3 as const },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          allowMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          if (ridgeBackRef.current) {
            gsap.fromTo(
              ridgeBackRef.current,
              { yPercent: 24 },
              {
                yPercent: -14,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top bottom",
                  end: "top 10%",
                  scrub: true,
                },
              }
            );
          }

          if (ridgeMidRef.current) {
            gsap.fromTo(
              ridgeMidRef.current,
              { yPercent: 12 },
              {
                yPercent: -8,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top bottom",
                  end: "top 10%",
                  scrub: true,
                },
              }
            );
          }

          if (mistVeilRef.current) {
            gsap.fromTo(
              mistVeilRef.current,
              { y: 0, opacity: 1 },
              {
                y: -40,
                opacity: 0.2,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 95%",
                  end: "top 15%",
                  scrub: true,
                },
              }
            );
          }

          gsap.fromTo(
            bgImgRef.current,
            { opacity: 0.15 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 18%",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            bgImgRef.current,
            { yPercent: -6, scale: 1.09 },
            {
              yPercent: 4,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            headerRef.current,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: headerRef.current,
                start: "top 92%",
                end: "top 60%",
                scrub: true,
              },
            }
          );

          const podiumTl = gsap.timeline({
            scrollTrigger: {
              trigger: podiumWrapRef.current,
              start: "top 90%",
              end: "top 42%",
              scrub: true,
            },
          });

          podiumTl
            .fromTo(
              ".podium-col-1",
              { y: 95, opacity: 0, scale: 0.92 },
              { y: 0, opacity: 1, scale: 1, ease: "power2.out", duration: 1 },
              0
            )
            .fromTo(
              ".podium-col-2",
              { y: 70, x: -18, opacity: 0, scale: 0.94 },
              {
                y: 0,
                x: 0,
                opacity: 1,
                scale: 1,
                ease: "power2.out",
                duration: 0.9,
              },
              0.12
            )
            .fromTo(
              ".podium-col-3",
              { y: 55, x: 18, opacity: 0, scale: 0.94 },
              {
                y: 0,
                x: 0,
                opacity: 1,
                scale: 1,
                ease: "power2.out",
                duration: 0.9,
              },
              0.2
            );

          if (tableWrapRef.current) {
            gsap.fromTo(
              tableWrapRef.current,
              { y: 40, opacity: 0, scale: 0.97 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: tableWrapRef.current,
                  start: "top 92%",
                  end: "top 60%",
                  scrub: true,
                },
              }
            );
          }
        }
      );
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (!hasInteractedRef.current) return;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion || loading || error) return;

      gsap.fromTo(
        ".lb-swap",
        { autoAlpha: 0.2, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
          stagger: 0.03,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  const handleSelectCategory = (id: LeaderboardCategory) => {
    hasInteractedRef.current = true;
    setActiveCategory(id);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="leaderboard-heading"
      className="relative z-20 -mt-20 sm:-mt-28 w-full"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 sm:-top-14 inset-x-0 z-20 h-44 sm:h-60 overflow-hidden"
      >
        <svg
          ref={ridgeBackRef}
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-28 sm:h-36 w-full will-change-transform"
        >
          <path
            d="M0,96 C170,38 340,104 520,56 C700,10 880,92 1060,48 C1220,12 1340,74 1440,46 L1440,160 L0,160 Z"
            fill="#cce9fb"
            fillOpacity="0.85"
          />
        </svg>

        <svg
          ref={ridgeMidRef}
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-4 sm:top-6 h-28 sm:h-36 w-full will-change-transform"
        >
          <defs>
            <linearGradient id="lbSnowCrestGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#eef8fe" />
              <stop offset="100%" stopColor="#e9f6fd" />
            </linearGradient>
          </defs>
          <path
            d="M0,106 C150,56 310,112 490,68 C670,26 850,96 1040,58 C1210,24 1330,82 1440,56 L1440,160 L0,160 Z"
            fill="url(#lbSnowCrestGrad)"
          />
        </svg>

        <div
          ref={mistVeilRef}
          className="absolute inset-x-0 top-16 sm:top-24 bottom-0 will-change-[transform,opacity]"
          style={{
            background:
              "linear-gradient(180deg, #e9f6fd 0%, rgba(233, 246, 253, 0.9) 28%, rgba(233, 246, 253, 0.42) 66%, rgba(233, 246, 253, 0) 100%)",
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-0 h-screen w-full overflow-hidden bg-[#e9f6fd]"
      >
        <div
          ref={bgImgRef}
          className="relative h-full w-full will-change-[transform,opacity]"
        >
          <Image
            src="/images/leaderboard-winter-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #e9f6fd 0%, rgba(233, 246, 253, 0.45) 14%, rgba(233, 246, 253, 0.1) 30%, rgba(233, 246, 253, 0.12) 82%, #e9f6fd 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 48%, rgba(233, 246, 253, 0.42) 0%, rgba(233, 246, 253, 0.06) 62%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 -mt-[100vh] mx-auto max-w-4xl px-5 pt-28 pb-28 sm:px-6 sm:pt-36 sm:pb-36">
        <div
          id="leaderboard"
          ref={headerRef}
          className="flex scroll-mt-20 flex-col items-center text-center will-change-transform"
        >
          <h2
            id="leaderboard-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)]"
          >
            Top Players Leaderboard
          </h2>
          <p className="mt-2.5 max-w-lg text-sm sm:text-base font-medium text-text-primary/85 drop-shadow-[0_1px_8px_rgba(255,255,255,0.95)]">
            Rankings across World Locks, Gems, and Growpass Points.
            {isSample && (
              <span className="ml-1.5 font-mono text-xs text-text-secondary">
                (dummy data)
              </span>
            )}
          </p>

          <div
            role="tablist"
            aria-label="Leaderboard category filter"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/90 bg-white/75 p-1.5 shadow-[0_12px_32px_rgba(8,51,74,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(category.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 sm:px-5 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? "bg-accent text-text-on-accent shadow-[0_6px_18px_rgba(0,107,153,0.32)]"
                      : "text-text-primary hover:bg-white/85 hover:text-accent"
                  }`}
                >
                  <CategoryIcon category={category.id} />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14">
          {loading ? (
            <div className="rounded-3xl border border-white/90 bg-white/75 p-10 text-center backdrop-blur-md">
              <p className="text-sm font-medium text-text-secondary">
                Loading {activeMeta.label} rankings...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-white/90 bg-white/75 p-10 text-center backdrop-blur-md">
              <p className="text-sm font-medium text-text-primary">{error}</p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2 text-sm font-semibold text-text-on-accent transition-colors hover:bg-accent-hover"
                >
                  <RiRefreshLine size={16} aria-hidden="true" />
                  <span>Try Again</span>
                </button>
              )}
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-3xl border border-white/90 bg-white/75 p-10 text-center backdrop-blur-md">
              <p className="text-sm font-medium text-text-secondary">
                No rankings recorded for {activeMeta.label} yet.
              </p>
            </div>
          ) : (
            <>
              <div
                ref={podiumWrapRef}
                className="grid grid-cols-3 items-end gap-2 sm:gap-3"
              >
                {podiumSlots.map(({ entry, place }) => {
                  if (!entry) return null;
                  const isFirst = place === 1;
                  const character = PODIUM_CHARACTERS[place];

                  const colOrder =
                    place === 1
                      ? "order-2 podium-col-1"
                      : place === 2
                        ? "order-1 podium-col-2"
                        : "order-3 podium-col-3";

                  const pedestalStyle =
                    place === 1
                      ? "min-h-[172px] sm:min-h-[232px] md:min-h-[250px] pt-5 sm:pt-7 border-amber-300/90 bg-gradient-to-b from-amber-50/90 via-white/84 to-sky-100/85 shadow-[0_24px_54px_rgba(8,51,74,0.18),inset_0_1px_0_rgba(255,255,255,1)]"
                      : place === 2
                        ? "min-h-[146px] sm:min-h-[198px] md:min-h-[212px] pt-5 sm:pt-7 border-sky-300/90 bg-gradient-to-b from-sky-50/88 via-white/82 to-sky-100/82 shadow-[0_18px_42px_rgba(8,51,74,0.15),inset_0_1px_0_rgba(255,255,255,0.95)]"
                        : "min-h-[132px] sm:min-h-[182px] md:min-h-[194px] pt-6 sm:pt-10 border-orange-300/85 bg-gradient-to-b from-orange-50/86 via-white/82 to-amber-50/82 shadow-[0_18px_42px_rgba(8,51,74,0.15),inset_0_1px_0_rgba(255,255,255,0.95)]";

                  const rankAccent =
                    place === 1
                      ? "text-amber-600"
                      : place === 2
                        ? "text-sky-700"
                        : "text-orange-700";

                  const badgeStyle =
                    place === 1
                      ? "border-amber-300 bg-amber-100 text-amber-800"
                      : place === 2
                        ? "border-sky-300 bg-sky-100 text-sky-900"
                        : "border-orange-300 bg-orange-100 text-orange-900";

                  return (
                    <article
                      key={`${activeCategory}-${entry.rank}-${entry.growId}`}
                      className={`flex min-w-0 flex-col items-center will-change-transform ${colOrder}`}
                    >
                      <div className="lb-swap pointer-events-none relative z-30 flex flex-col items-center select-none">
                        {isFirst && (
                          <span
                            aria-hidden="true"
                            className="mb-0.5 text-amber-500 drop-shadow-[0_3px_10px_rgba(217,119,6,0.45)]"
                          >
                            <RiVipCrownFill className="h-5 w-5 sm:h-6 sm:w-6" />
                          </span>
                        )}
                        <Image
                          src={character.src}
                          alt={character.alt}
                          width={character.width}
                          height={character.height}
                          className={`${character.poseClass} object-contain drop-shadow-[0_8px_12px_rgba(8,51,74,0.22)]`}
                        />
                      </div>

                      <div
                        className={`lb-swap relative z-20 flex w-full flex-col items-center justify-between overflow-hidden rounded-t-2xl sm:rounded-t-3xl rounded-b-xl sm:rounded-b-2xl border px-2 pb-3.5 sm:px-5 sm:pb-6 text-center backdrop-blur-sm ${pedestalStyle}`}
                      >
                        <PodiumLedgeSnow wide={isFirst} />

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-10 -left-10 h-32 w-40 rotate-[-25deg] bg-gradient-to-b from-white/70 to-transparent"
                        />

                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute right-2 bottom-1 sm:right-4 sm:bottom-2 font-display text-4xl sm:text-6xl font-extrabold leading-none opacity-12 select-none ${rankAccent}`}
                        >
                          {place}
                        </span>

                        <div className="relative z-10 flex w-full min-w-0 flex-col items-center">
                          <span
                            className={`inline-flex items-center gap-0.5 sm:gap-1 rounded-full border px-2 py-0.5 sm:px-2.5 text-[10px] sm:text-[11px] font-bold shadow-xs ${badgeStyle}`}
                          >
                            {isFirst ? (
                              <RiVipCrownFill size={11} aria-hidden="true" />
                            ) : (
                              <RiMedal2Line size={11} aria-hidden="true" />
                            )}
                            <span>#{place}</span>
                          </span>

                          <h3 className="mt-1.5 sm:mt-2 w-full truncate text-xs sm:text-base md:text-lg font-bold tracking-tight text-text-primary">
                            {entry.growId}
                          </h3>
                          {entry.guild && (
                            <p className="w-full truncate font-mono text-[9px] sm:text-[11px] font-semibold tracking-wider text-text-muted">
                              {entry.guild}
                            </p>
                          )}
                        </div>

                        <div className="relative z-10 mt-2 sm:mt-3 w-full sm:w-auto rounded-lg sm:rounded-xl border border-white/85 bg-white/80 px-1.5 py-1 sm:px-4 sm:py-1.5 shadow-xs">
                          <p className="truncate font-mono text-xs sm:text-base md:text-lg font-bold tabular-nums text-accent">
                            {entry.value.toLocaleString()}
                          </p>
                          <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                            {activeMeta.unit}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {restRows.length > 0 && (
                <div
                  ref={tableWrapRef}
                  className="mt-8 overflow-hidden rounded-3xl border border-white/90 bg-white/76 shadow-[0_20px_50px_rgba(8,51,74,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md will-change-transform"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-border-subtle/70 bg-white/65 text-xs font-semibold uppercase tracking-wider text-text-muted">
                          <th scope="col" className="py-3.5 pl-6 pr-3 w-20">
                            Rank
                          </th>
                          <th scope="col" className="py-3.5 px-3">
                            Player
                          </th>
                          <th
                            scope="col"
                            className="hidden sm:table-cell py-3.5 px-3"
                          >
                            Guild
                          </th>
                          <th
                            scope="col"
                            className="py-3.5 pl-3 pr-6 text-right"
                          >
                            {activeMeta.label}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle/50 text-sm">
                        {restRows.map((entry) => (
                          <tr
                            key={`${activeCategory}-${entry.rank}-${entry.growId}`}
                            className="lb-swap transition-colors duration-150 hover:bg-white/85"
                          >
                            <td className="py-3.5 pl-6 pr-3 font-mono font-bold tabular-nums text-text-secondary">
                              #{entry.rank}
                            </td>
                            <td className="py-3.5 px-3">
                              <div className="flex items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/90 bg-surface-elevated font-display text-xs font-bold text-text-primary shadow-xs"
                                >
                                  {getInitials(entry.growId)}
                                </span>
                                <span className="font-semibold text-text-primary">
                                  {entry.growId}
                                </span>
                              </div>
                            </td>
                            <td className="hidden sm:table-cell py-3.5 px-3 font-mono text-xs font-medium text-text-muted">
                              {entry.guild ?? "-"}
                            </td>
                            <td className="py-3.5 pl-3 pr-6 text-right font-mono font-bold tabular-nums text-accent">
                              {entry.value.toLocaleString()}{" "}
                              <span className="text-xs font-semibold text-text-secondary">
                                {activeMeta.unit}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
