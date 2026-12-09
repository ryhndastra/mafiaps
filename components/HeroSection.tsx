"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  RiArrowDownLine,
  RiDiscordFill,
  RiPlayFill,
  RiShoppingBag3Line,
  RiTiktokFill,
} from "@remixicon/react";
import { ServerStatusPill } from "@/components/ServerStatusPill";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BANNER_RATIO = 9 / 16;

const SNOWFLAKES = [
  { left: "4%", size: 2.5, duration: "16s", delay: "-3s", drift: "10px", opacity: 0.32 },
  { left: "11%", size: 3, duration: "18s", delay: "-11s", drift: "-12px", opacity: 0.36 },
  { left: "19%", size: 2.5, duration: "15s", delay: "-6s", drift: "14px", opacity: 0.3 },
  { left: "28%", size: 3, duration: "17s", delay: "-14s", drift: "-10px", opacity: 0.35 },
  { left: "38%", size: 2.5, duration: "19s", delay: "-2s", drift: "12px", opacity: 0.28 },
  { left: "49%", size: 3, duration: "16s", delay: "-9s", drift: "-14px", opacity: 0.34 },
  { left: "60%", size: 2.5, duration: "17s", delay: "-5s", drift: "11px", opacity: 0.32 },
  { left: "71%", size: 3, duration: "15s", delay: "-12s", drift: "-12px", opacity: 0.35 },
  { left: "82%", size: 2.5, duration: "18s", delay: "-4s", drift: "10px", opacity: 0.3 },
  { left: "92%", size: 3, duration: "16s", delay: "-8s", drift: "-10px", opacity: 0.34 },
  { left: "7%", size: 5, duration: "11s", delay: "-2s", drift: "20px", opacity: 0.65 },
  { left: "17%", size: 6, duration: "10s", delay: "-7s", drift: "-18px", opacity: 0.7 },
  { left: "31%", size: 4.5, duration: "12s", delay: "-4s", drift: "22px", opacity: 0.6 },
  { left: "44%", size: 5.5, duration: "10.5s", delay: "-9s", drift: "-16px", opacity: 0.68 },
  { left: "56%", size: 5, duration: "11.5s", delay: "-1s", drift: "18px", opacity: 0.62 },
  { left: "67%", size: 6, duration: "9.5s", delay: "-6s", drift: "-22px", opacity: 0.72 },
  { left: "79%", size: 4.5, duration: "12s", delay: "-3s", drift: "16px", opacity: 0.6 },
  { left: "95%", size: 5.5, duration: "11s", delay: "-10s", drift: "-18px", opacity: 0.66 },
];

export function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const surroundRef = useRef<HTMLDivElement>(null);
  const introHeaderRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const portalRingRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const introHintRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          const siteNavbar = document.getElementById("site-navbar");

          if (reduceMotion) {
            gsap.set([surroundRef.current, introHeaderRef.current, portalRingRef.current, introHintRef.current], {
              autoAlpha: 0,
            });
            if (siteNavbar) {
              gsap.set(siteNavbar, { autoAlpha: 1, y: 0 });
            }
            gsap.set(portalRef.current, {
              width: "100vw",
              maxWidth: "100vw",
              height: "100vh",
              borderRadius: 0,
            });
            gsap.set(sceneRef.current, { scale: 1 });
            gsap.set([statusRef.current, titleRef.current, copyRef.current], { autoAlpha: 1, y: 0 });
            gsap.set(".hero-btn", { autoAlpha: 1, y: 0 });
            return;
          }

          const getInitialWidth = () => {
            if (!isDesktop) {
              return Math.min(window.innerWidth * 0.82, 420);
            }
            const maxWidthByHeight = (window.innerHeight * 0.5) / BANNER_RATIO;
            return Math.min(window.innerWidth * 0.68, 920, maxWidthByHeight);
          };
          const getInitialHeight = () => {
            if (!isDesktop) {
              return Math.min(window.innerHeight * 0.46, 440);
            }
            return getInitialWidth() * BANNER_RATIO;
          };

          gsap.set(surroundRef.current, { scale: 1, autoAlpha: 1 });
          gsap.set(introHeaderRef.current, { autoAlpha: 1, y: 0, scale: 1 });
          gsap.set(portalRingRef.current, { autoAlpha: 1 });
          gsap.set(portalRef.current, {
            width: getInitialWidth(),
            maxWidth: "100vw",
            height: getInitialHeight(),
            borderRadius: isDesktop ? 24 : 16,
          });
          gsap.set(sceneRef.current, { scale: 1 });
          if (siteNavbar) {
            gsap.set(siteNavbar, { autoAlpha: 0, y: -28 });
          }
          gsap.set(statusRef.current, { autoAlpha: 0, y: -24, scale: 0.94 });
          gsap.set(titleRef.current, { autoAlpha: 0, y: -96, scale: 0.92 });
          gsap.set(copyRef.current, { autoAlpha: 0, y: 20 });
          gsap.set(".hero-btn", { autoAlpha: 0, y: 18 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=180%",
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.to(
            introHeaderRef.current,
            {
              y: -36,
              scale: 0.92,
              autoAlpha: 0,
              duration: 0.22,
              ease: "power2.in",
            },
            0
          )
            .to(
              introHintRef.current,
              {
                autoAlpha: 0,
                y: 14,
                duration: 0.18,
                ease: "power1.out",
              },
              0
            )
            .to(
              portalRingRef.current,
              {
                autoAlpha: 0,
                duration: 0.3,
                ease: "power1.out",
              },
              0
            )
            .to(
              surroundRef.current,
              {
                scale: 1.38,
                autoAlpha: 0,
                duration: 0.57,
                ease: "power2.in",
              },
              0.05
            )
            .fromTo(
              portalRef.current,
              {
                width: getInitialWidth,
                height: getInitialHeight,
                borderRadius: isDesktop ? 24 : 16,
                boxShadow: "0 24px 80px rgba(7, 36, 56, 0.45)",
              },
              {
                width: () =>
                  (sectionRef.current?.clientWidth ?? window.innerWidth) + 2,
                height: () =>
                  (sectionRef.current?.clientHeight ?? window.innerHeight) + 2,
                borderRadius: 0,
                boxShadow: "0 0 0 rgba(8, 51, 74, 0)",
                duration: 0.57,
                ease: "power2.inOut",
              },
              0.05
            )
            .to(
              titleRef.current,
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.2,
                ease: "bounce.out",
              },
              0.66
            )
            .to(
              siteNavbar,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.18,
                ease: "power2.out",
              },
              0.66
            )
            .to(
              statusRef.current,
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.16,
                ease: "power2.out",
              },
              0.72
            )
            .to(
              copyRef.current,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.14,
                ease: "power2.out",
              },
              0.78
            )
            .to(
              ".hero-btn",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.14,
                stagger: 0.025,
                ease: "power2.out",
              },
              0.84
            );
        }
      );
    },
    { scope: wrapperRef }
  );

  return (
    <div ref={wrapperRef} className="w-full">
      <section
        ref={sectionRef}
        id="home"
        className="relative flex h-screen w-full items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #0b3954 0%, #1d648c 36%, #58b4e0 74%, #d6effb 100%)",
        }}
      >
        <div
          ref={surroundRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <Image
            src="/images/hero-banner-desktop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover object-center opacity-35 blur-2xl"
          />

          <div
            className="absolute left-1/2 top-1/2 h-[72vh] w-[85vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(125, 211, 252, 0.28) 0%, transparent 65%)",
            }}
          />

          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 h-[36vh] w-full"
          >
            <path
              d="M0,250 L120,170 L240,220 L390,120 L540,210 L690,135 L860,225 L1030,115 L1210,205 L1340,145 L1440,210 L1440,320 L0,320 Z"
              fill="#1b5e85"
              fillOpacity="0.45"
            />
            <path
              d="M0,275 L165,205 L310,245 L475,165 L630,240 L795,175 L960,250 L1140,160 L1300,235 L1440,190 L1440,320 L0,320 Z"
              fill="#7cc7ea"
              fillOpacity="0.28"
            />
          </svg>

          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(88, 180, 224, 0.1) 0%, rgba(7, 36, 56, 0.58) 100%)",
            }}
          />
        </div>

        <div
          ref={introHeaderRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center px-4 text-center sm:top-10 will-change-transform"
        >
          <Image
            src="/images/logo-text.png"
            alt=""
            width={420}
            height={166}
            priority
            className="h-auto w-[210px] sm:w-[270px] md:w-[310px] drop-shadow-[0_10px_24px_rgba(7,36,56,0.45)]"
          />
          <p className="mt-1 text-xs sm:text-sm font-medium tracking-wide text-white/90 drop-shadow-[0_2px_6px_rgba(7,36,56,0.45)]">
            Growtopia Private Server
          </p>
        </div>

        <div
          ref={portalRef}
          className="relative z-10 overflow-hidden bg-surface shadow-[0_24px_80px_rgba(7,36,56,0.45)] will-change-[width,height,border-radius]"
        >
          <div
            ref={portalRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] ring-2 ring-inset ring-white/60"
          />

          <div
            ref={sceneRef}
            className="relative flex h-full w-full items-center justify-center will-change-transform"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 md:hidden"
            >
              <Image
                src="/images/hero-banner-mobile.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-bottom"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:block"
            >
              <Image
                src="/images/hero-banner-desktop.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-bottom"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b4b70]/20 via-transparent to-transparent"
            />

            <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 pb-40 sm:pb-32 md:pb-24 text-center">
              <div ref={statusRef} className="mb-5">
                <ServerStatusPill online={true} players={null} />
              </div>

              <div ref={titleRef} className="max-w-lg sm:max-w-xl">
                <h1 className="sr-only">Mafia Private Server</h1>
                <Image
                  src="/images/logo-text.png"
                  alt="Mafia Private Server"
                  width={560}
                  height={220}
                  priority
                  className="mx-auto h-auto w-[250px] sm:w-[370px] md:w-[450px] drop-shadow-[0_12px_26px_rgba(8,51,74,0.38)]"
                />
              </div>

              <p
                ref={copyRef}
                className="mt-5 max-w-xl rounded-xl border border-white/75 bg-surface/88 px-5 py-3.5 text-sm sm:text-base leading-relaxed text-text-primary shadow-md backdrop-blur-md"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#tutorial"
                  className="hero-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/40 bg-accent/75 px-6 py-2.5 text-sm font-semibold text-text-on-accent shadow-[0_8px_24px_rgba(8,51,74,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition-all hover:border-white/60 hover:bg-accent/90"
                >
                  <RiPlayFill size={18} aria-hidden="true" />
                  <span>Play Now</span>
                </a>

                <a
                  href="#topup"
                  className="hero-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/60 bg-white/35 px-5 py-2.5 text-sm font-semibold text-text-primary shadow-[0_8px_24px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all hover:border-white/85 hover:bg-white/55"
                >
                  <RiShoppingBag3Line size={18} aria-hidden="true" />
                  <span>Top Up</span>
                </a>

                <a
                  href="#community"
                  className="hero-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/60 bg-white/35 px-5 py-2.5 text-sm font-semibold text-text-primary shadow-[0_8px_24px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all hover:border-white/85 hover:bg-white/55"
                >
                  <RiDiscordFill size={18} aria-hidden="true" />
                  <span>Join us on Discord</span>
                </a>

                <a
                  href="#community"
                  className="hero-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/60 bg-white/35 px-5 py-2.5 text-sm font-semibold text-text-primary shadow-[0_8px_24px_rgba(8,51,74,0.12),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md transition-all hover:border-white/85 hover:bg-white/55"
                >
                  <RiTiktokFill size={18} aria-hidden="true" />
                  <span>Follow us on TikTok</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          {SNOWFLAKES.map((flake, index) => (
            <span
              key={index}
              className="snowflake absolute top-0 rounded-full bg-white"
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

        <div
          ref={introHintRef}
          className="pointer-events-none absolute bottom-20 left-1/2 z-30 -translate-x-1/2"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-[#08334a]/75 px-4 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-md">
            <span>Scroll to enter</span>
            <RiArrowDownLine size={15} aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
