"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { RiGift2Line, RiShoppingBag3Line } from "@remixicon/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function CardSnowCaps() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 180 28"
        className="pointer-events-none absolute -top-3.5 left-5 z-20 h-5 w-36 drop-shadow-[0_2px_4px_rgba(8,51,74,0.12)]"
      >
        <path
          d="M4,24 C14,10 34,12 52,6 C72,1 92,4 112,13 C130,20 152,14 170,21 C176,24 174,27 166,27 L10,27 C4,27 2,26 4,24 Z"
          fill="#ffffff"
        />
        <path
          d="M10,24 C44,21 86,20 124,22 C148,23 160,22 168,24 L168,27 L10,27 Z"
          fill="#cbe7f8"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 130 30"
        className="pointer-events-none absolute -top-4 right-6 z-20 h-6 w-28 drop-shadow-[0_2px_4px_rgba(8,51,74,0.14)]"
      >
        <path
          d="M6,25 C22,14 44,3 64,5 C78,6 86,14 100,12 C112,11 122,16 126,22 C128,25 124,28 116,28 L12,28 C6,28 4,27 6,25 Z"
          fill="#ffffff"
        />
        <path
          d="M14,25 C46,23 82,22 118,25 L118,28 L14,28 Z"
          fill="#cbe7f8"
        />
      </svg>
    </>
  );
}

export function StoreShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const topGlowRef = useRef<HTMLDivElement>(null);
  const bottomGlowRef = useRef<HTMLDivElement>(null);
  const farPeakRef = useRef<SVGSVGElement>(null);
  const nearPeakRef = useRef<SVGSVGElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          allowMotion: "(prefers-reduced-motion: no-preference)",
          finePointer: "(pointer: fine)",
        },
        (context) => {
          const { reduceMotion, finePointer } = context.conditions ?? {};
          if (reduceMotion) return;

          const baseTrigger = {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          };

          gsap.fromTo(
            topGlowRef.current,
            { y: -50, x: -24 },
            { y: 70, x: 24, ease: "none", scrollTrigger: baseTrigger }
          );

          gsap.fromTo(
            bottomGlowRef.current,
            { y: 60, x: 20 },
            { y: -60, x: -20, ease: "none", scrollTrigger: baseTrigger }
          );

          gsap.fromTo(
            farPeakRef.current,
            { yPercent: -14 },
            { yPercent: 14, ease: "none", scrollTrigger: baseTrigger }
          );

          gsap.fromTo(
            nearPeakRef.current,
            { yPercent: -6 },
            { yPercent: 22, ease: "none", scrollTrigger: baseTrigger }
          );

          const cleanups: Array<() => void> = [];
          const cards = gsap.utils.toArray<HTMLElement>(".showcase-card");

          cards.forEach((card, idx) => {
            const charBox = card.querySelector<HTMLElement>(".showcase-char");
            const charImg = card.querySelector<HTMLElement>(".showcase-char-img");
            const copyCol = card.querySelector<HTMLElement>(".showcase-copy-col");
            const fromSide = idx % 2 === 0 ? 1 : -1;

            gsap.fromTo(
              card,
              {
                y: 28,
                scale: 0.96,
                opacity: 0.25,
              },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 52%",
                  scrub: true,
                },
              }
            );

            if (copyCol) {
              gsap.fromTo(
                copyCol,
                { x: -20 * fromSide, y: 12 },
                {
                  x: 0,
                  y: -12,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                }
              );
            }

            if (charBox) {
              gsap.fromTo(
                charBox,
                { y: 24, rotate: 2 * fromSide },
                {
                  y: -22,
                  rotate: -1.5 * fromSide,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                }
              );
            }

            if (charImg) {
              gsap.fromTo(
                charImg,
                { scale: 1.14, yPercent: -7 },
                {
                  scale: 1.14,
                  yPercent: 7,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                }
              );
            }

            if (finePointer && charBox && contextSafe) {
              const xTo = gsap.quickTo(charBox, "x", {
                duration: 0.45,
                ease: "power3.out",
              });
              const rotYTo = gsap.quickTo(charBox, "rotationY", {
                duration: 0.45,
                ease: "power3.out",
              });
              const rotXTo = gsap.quickTo(charBox, "rotationX", {
                duration: 0.45,
                ease: "power3.out",
              });

              const onMove = contextSafe((e: MouseEvent) => {
                const rect = card.getBoundingClientRect();
                const relX = (e.clientX - rect.left) / rect.width - 0.5;
                const relY = (e.clientY - rect.top) / rect.height - 0.5;
                xTo(relX * 14);
                rotYTo(relX * 8);
                rotXTo(-relY * 8);
              });

              const onLeave = contextSafe(() => {
                xTo(0);
                rotYTo(0);
                rotXTo(0);
              });

              card.addEventListener("mousemove", onMove);
              card.addEventListener("mouseleave", onLeave);
              cleanups.push(() => {
                card.removeEventListener("mousemove", onMove);
                card.removeEventListener("mouseleave", onLeave);
              });
            }
          });

          if (contentRef.current) {
            gsap.to(contentRef.current, {
              y: 44,
              scale: 0.965,
              opacity: 0.78,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "bottom 92%",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          return () => {
            cleanups.forEach((fn) => fn());
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Top Up and Web Gacha"
      className="relative z-10 w-full overflow-hidden pt-20 pb-32 sm:pt-28 sm:pb-40"
      style={{
        background:
          "linear-gradient(180deg, #b6e2fa 0%, #d2eefc 32%, #e3f4fc 70%, #e9f6fd 100%)",
      }}
    >
      <div
        ref={topGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(36, 210, 255, 0.28) 0%, transparent 70%)",
        }}
      />
      <div
        ref={bottomGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/5 h-[28rem] w-[28rem] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(2, 132, 199, 0.2) 0%, rgba(253, 230, 138, 0.14) 48%, transparent 72%)",
        }}
      />

      <svg
        ref={farPeakRef}
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] w-full will-change-transform"
      >
        <path
          d="M0,260 L150,150 L310,235 L490,110 L680,220 L860,125 L1050,240 L1240,130 L1440,220 L1440,360 L0,360 Z"
          fill="#8bcceb"
          fillOpacity="0.34"
        />
      </svg>

      <svg
        ref={nearPeakRef}
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] w-full will-change-transform"
      >
        <path
          d="M0,295 L190,210 L360,270 L560,175 L760,265 L960,185 L1160,275 L1330,195 L1440,255 L1440,360 L0,360 Z"
          fill="#ffffff"
          fillOpacity="0.48"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-32 sm:h-44"
        style={{
          background:
            "linear-gradient(180deg, rgba(233, 246, 253, 0) 0%, rgba(233, 246, 253, 0.72) 60%, #e9f6fd 100%)",
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-5xl flex-col gap-10 px-5 sm:gap-12 sm:px-6"
        style={{ perspective: "1000px" }}
      >
        <article
          id="topup"
          className="showcase-card group relative rounded-3xl border border-white/85 bg-white/55 p-6 sm:p-9 shadow-[0_20px_50px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(8,51,74,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] will-change-transform"
        >
          <CardSnowCaps />

          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between md:gap-10">
            <div className="showcase-copy-col flex-1 text-center md:text-left will-change-transform">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                Top Up Coin, Roles &amp; Items
              </h2>
              <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-text-secondary">
                Coin, Roles, Blue Gem Lock, custom winter gear, and farming
                items delivered straight to your GrowID.
              </p>
              <p className="mt-2 text-xs sm:text-sm font-medium text-text-muted">
                QRIS supported: DANA, OVO, GoPay, ShopeePay, and mobile banking.
              </p>

              <div className="mt-6 flex justify-center md:justify-start">
                <a
                  href="#topup"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-accent/85 px-6 py-2.5 text-sm font-semibold text-text-on-accent shadow-[0_8px_24px_rgba(8,51,74,0.20),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent"
                >
                  <RiShoppingBag3Line size={18} aria-hidden="true" />
                  <span>Open Top Up</span>
                </a>
              </div>
            </div>

            <div className="showcase-char relative h-52 w-52 sm:h-60 sm:w-60 shrink-0 overflow-hidden rounded-2xl border border-white/90 bg-surface-elevated shadow-[0_14px_34px_rgba(8,51,74,0.14)] will-change-transform">
              <div className="showcase-char-img relative h-full w-full will-change-transform">
                <Image
                  src="/images/char-topup.jpg"
                  alt="MafiaPS character holding a Blue Gem Lock and gem pouch"
                  fill
                  sizes="(max-width: 640px) 208px, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </article>

        <article
          id="gacha"
          className="showcase-card group relative rounded-3xl border border-white/85 bg-white/55 p-6 sm:p-9 shadow-[0_20px_50px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(8,51,74,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] will-change-transform"
        >
          <CardSnowCaps />

          <div className="flex flex-col items-center gap-8 md:flex-row-reverse md:justify-between md:gap-10">
            <div className="showcase-copy-col flex-1 text-center md:text-left will-change-transform">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                Mafia Web Gacha
              </h2>
              <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-text-secondary">
                Open frosted winter mystery crates on the official MafiaPS web
                gacha for rare locks, seasonal drops, and exclusive syndicate
                items sent directly to your account.
              </p>

              <div className="mt-6 flex justify-center md:justify-start">
                <a
                  href="#gacha"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/75 bg-white/65 px-6 py-2.5 text-sm font-semibold text-text-primary shadow-[0_8px_24px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-white/90 hover:text-accent"
                >
                  <RiGift2Line size={18} aria-hidden="true" />
                  <span>Open Web Gacha</span>
                </a>
              </div>
            </div>

            <div className="showcase-char relative h-52 w-52 sm:h-60 sm:w-60 shrink-0 overflow-hidden rounded-2xl border border-white/90 bg-surface-elevated shadow-[0_14px_34px_rgba(8,51,74,0.14)] will-change-transform">
              <div className="showcase-char-img relative h-full w-full will-change-transform">
                <Image
                  src="/images/char-gacha.jpg"
                  alt="MafiaPS character opening a glowing frosted mystery chest"
                  fill
                  sizes="(max-width: 640px) 208px, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
