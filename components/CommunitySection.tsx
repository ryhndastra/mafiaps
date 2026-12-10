"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  RiArrowRightUpLine,
  RiDiscordFill,
  RiPlayFill,
  RiTiktokFill,
  RiWhatsappFill,
} from "@remixicon/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const COMMUNITY_LINKS = {
  discord: "https://discord.gg/mafiaps",
  whatsapp: "https://chat.whatsapp.com/mafiaps",
  tiktok: "https://www.tiktok.com/@mafiaps",
};

const CHANNELS = [
  {
    name: "Discord Server",
    description: "Patch notes, live giveaways, trade channels, and staff support.",
    href: COMMUNITY_LINKS.discord,
    iconBg: "bg-[#5865F2]/25 text-indigo-200 border-indigo-300/35",
    icon: "discord" as const,
  },
  {
    name: "WhatsApp Group",
    description: "Quick server alerts and daily chat with active players.",
    href: COMMUNITY_LINKS.whatsapp,
    iconBg: "bg-emerald-500/25 text-emerald-200 border-emerald-300/35",
    icon: "whatsapp" as const,
  },
  {
    name: "TikTok",
    description: "Event clips, world showcases, and winter update teasers.",
    href: COMMUNITY_LINKS.tiktok,
    iconBg: "bg-white/15 text-white border-white/30",
    icon: "tiktok" as const,
  },
];

function ChannelIcon({ icon }: { icon: (typeof CHANNELS)[number]["icon"] }) {
  if (icon === "discord") return <RiDiscordFill size={22} aria-hidden="true" />;
  if (icon === "whatsapp") return <RiWhatsappFill size={22} aria-hidden="true" />;
  return <RiTiktokFill size={22} aria-hidden="true" />;
}

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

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

          if (bgRef.current) {
            gsap.fromTo(
              bgRef.current,
              { yPercent: -10, scale: 1.09 },
              {
                yPercent: 10,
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
          }

          if (copyRef.current) {
            gsap.fromTo(
              copyRef.current,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: copyRef.current,
                  start: "top 92%",
                  end: "top 60%",
                  scrub: true,
                },
              }
            );
          }

          gsap.fromTo(
            ".community-channel",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                end: "top 45%",
                scrub: true,
              },
            }
          );
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="community"
      aria-labelledby="community-heading"
      className="relative z-20 w-full overflow-hidden py-28 pb-24 sm:py-36 sm:pb-28 scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={bgRef}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/hero-banner-desktop.jpg"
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
              "linear-gradient(180deg, #e9f6fd 0%, rgba(8, 51, 74, 0.58) 22%, rgba(8, 51, 74, 0.76) 60%, rgba(6, 36, 54, 0.9) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(6, 36, 54, 0.45) 0%, transparent 74%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div
            ref={copyRef}
            className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left will-change-transform"
          >
            <h2
              id="community-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(6,36,54,0.55)]"
            >
              Hang Out With the Crew
            </h2>

            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-sky-100/90 drop-shadow-[0_2px_10px_rgba(6,36,54,0.5)]">
              Trade locks, join seasonal winter drops, report issues straight to
              staff, and catch every patch note before it goes live.
            </p>

            <a
              href="#tutorial"
              className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-sky-200/60 bg-sky-400/90 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-[0_10px_28px_rgba(56,189,248,0.34),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-300"
            >
              <RiPlayFill size={17} aria-hidden="true" />
              <span>Read Setup Guide</span>
            </a>
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-6">
            {CHANNELS.map((channel) => (
              <a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="community-channel group flex min-h-[76px] items-center gap-4 rounded-2xl border border-white/22 bg-white/10 p-4 sm:p-5 text-left shadow-[0_14px_36px_rgba(6,36,54,0.28),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-colors duration-200 hover:border-white/40 hover:bg-white/18"
              >
                <span
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${channel.iconBg}`}
                >
                  <ChannelIcon icon={channel.icon} />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold tracking-tight text-white">
                    {channel.name}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-sky-100/80">
                    {channel.description}
                  </p>
                </div>

                <RiArrowRightUpLine
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-sky-200/75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
