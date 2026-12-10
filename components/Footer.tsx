"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  RiArrowUpLine,
  RiDiscordFill,
  RiTiktokFill,
  RiWhatsappFill,
} from "@remixicon/react";
import { COMMUNITY_LINKS } from "./CommunitySection";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const EXPLORE_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Top Up & Gacha", href: "#topup" },
  { label: "Leaderboard", href: "#leaderboard" },
  { label: "How to Play", href: "#tutorial" },
  { label: "Community", href: "#community" },
];

const SOCIAL_LINKS = [
  {
    label: "Discord",
    href: COMMUNITY_LINKS.discord,
    icon: "discord" as const,
  },
  {
    label: "WhatsApp",
    href: COMMUNITY_LINKS.whatsapp,
    icon: "whatsapp" as const,
  },
  {
    label: "TikTok",
    href: COMMUNITY_LINKS.tiktok,
    icon: "tiktok" as const,
  },
];

function SocialIcon({ icon }: { icon: (typeof SOCIAL_LINKS)[number]["icon"] }) {
  if (icon === "discord") return <RiDiscordFill size={17} aria-hidden="true" />;
  if (icon === "whatsapp") return <RiWhatsappFill size={17} aria-hidden="true" />;
  return <RiTiktokFill size={16} aria-hidden="true" />;
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const globalDrift = document.getElementById("global-snow-drift");

      if (globalDrift) {
        gsap.fromTo(
          globalDrift,
          { opacity: 1 },
          {
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 98%",
              end: "top 86%",
              scrub: true,
            },
          }
        );
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          allowMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          gsap.fromTo(
            ".footer-col",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      );
    },
    { scope: footerRef }
  );

  return (
    <footer
      id="site-footer"
      ref={footerRef}
      className="relative z-40 -mt-12 sm:-mt-16 md:-mt-20 w-full leading-normal"
    >
      <div aria-hidden="true" className="pointer-events-none select-none leading-none -mb-px">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 md:h-20 drop-shadow-[0_-4px_14px_rgba(8,51,74,0.12)]"
        >
          <path
            d="M0,58 C180,26 360,78 560,48 C760,18 960,74 1160,44 C1290,26 1380,52 1440,38 L1440,120 L0,120 Z"
            className="fill-snow-shadow/55"
          />
          <path
            d="M0,72 C210,42 400,88 610,60 C820,34 1020,82 1220,54 C1330,40 1400,64 1440,52 L1440,120 L0,120 Z"
            className="fill-snow-mid/80"
          />
          <path
            d="M0,84 C160,58 320,96 520,72 C720,48 920,92 1120,68 C1270,50 1370,76 1440,66 L1440,120 L0,120 Z"
            className="fill-snow-crest"
          />
        </svg>
      </div>

      <div
        className="w-full pt-8 pb-12 sm:pt-12 sm:pb-14 text-text-primary"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #f5fbff 62%, #e9f6fd 100%)",
        }}
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="footer-col md:col-span-5">
              <a
                href="#home"
                className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Image
                  src="/images/logo-text.png"
                  alt="MafiaPS"
                  width={140}
                  height={52}
                  className="h-11 w-auto object-contain"
                />
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
                Independent Growtopia Private Server featuring seasonal winter
                events, custom drops, and active community trading.
              </p>
              <p className="mt-3 text-xs text-text-muted">
                Not affiliated with Ubisoft or Growtopia.
              </p>
            </div>

            <div className="footer-col md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Explore
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[32px] items-center font-medium text-text-secondary transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Community
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-border-subtle bg-white/85 px-3.5 text-xs sm:text-sm font-semibold text-text-primary shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-white hover:text-accent"
                  >
                    <SocialIcon icon={item.icon} />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>

              <div className="mt-5">
                <a
                  href="#home"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-4 text-xs sm:text-sm font-semibold text-text-on-accent shadow-[0_8px_20px_rgba(0,107,153,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
                >
                  <RiArrowUpLine size={16} aria-hidden="true" />
                  <span>Back to top</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border-subtle/80 pt-6 text-xs text-text-muted sm:flex-row">
            <p>© 2026 MafiaPS. All rights reserved.</p>
            <p>Sho | StarGel</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
