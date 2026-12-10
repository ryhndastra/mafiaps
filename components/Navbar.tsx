"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";

gsap.registerPlugin(useGSAP);

const HERO_LEFT_LINKS = [
  { label: "Top Up", href: "#topup" },
  { label: "Leaderboard", href: "#leaderboard" },
];

const HERO_RIGHT_LINKS = [
  { label: "Tutorial", href: "#tutorial" },
  { label: "Community", href: "#community" },
];

const ALL_LINKS = [
  { label: "Home", href: "#home" },
  ...HERO_LEFT_LINKS,
  ...HERO_RIGHT_LINKS,
];

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const capsuleTrackRef = useRef<HTMLDivElement>(null);
  const snowDecorRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const [pastHero, setPastHero] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const hero = document.getElementById("home");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        setPastHero(rect.bottom <= 96);
      }

      const threshold = window.innerHeight * 0.4;
      let current = "#home";
      for (const link of ALL_LINKS) {
        const el = document.querySelector<HTMLElement>(link.href);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = link.href;
        }
      }
      setActiveHref(current);
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const dur = reducedMotion ? 0 : 0.48;

      if (pastHero) {
        gsap.to(shellRef.current, {
          marginTop: 16,
          maxWidth: 680,
          borderRadius: 9999,
          backgroundColor: "rgba(255, 255, 255, 0.78)",
          borderColor: "rgba(255, 255, 255, 0.88)",
          boxShadow:
            "0 12px 36px rgba(8, 51, 74, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
          duration: dur,
          ease: "power3.inOut",
          overwrite: "auto",
        });

        gsap.to(heroTrackRef.current, {
          autoAlpha: 0,
          y: -8,
          duration: dur * 0.55,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(capsuleTrackRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: dur * 0.75,
          delay: reducedMotion ? 0 : 0.14,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(snowDecorRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: dur * 0.75,
          delay: reducedMotion ? 0 : 0.16,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(shellRef.current, {
          marginTop: 0,
          maxWidth: 1152,
          borderRadius: 0,
          backgroundColor: "rgba(255, 255, 255, 0)",
          borderColor: "rgba(255, 255, 255, 0)",
          boxShadow: "0 0 0 rgba(8, 51, 74, 0)",
          duration: dur,
          ease: "power3.inOut",
          overwrite: "auto",
        });

        gsap.to(capsuleTrackRef.current, {
          autoAlpha: 0,
          y: 8,
          duration: dur * 0.5,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(snowDecorRef.current, {
          autoAlpha: 0,
          y: -4,
          duration: dur * 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });

        gsap.to(heroTrackRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: dur * 0.75,
          delay: reducedMotion ? 0 : 0.14,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    },
    { scope: headerRef, dependencies: [pastHero] }
  );

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (menuOpen) {
        gsap.fromTo(
          mobileMenuRef.current,
          { autoAlpha: 0, y: -12, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: reducedMotion ? 0 : 0.34,
            ease: "power3.out",
            overwrite: "auto",
          }
        );

        gsap.fromTo(
          ".mobile-nav-link",
          { autoAlpha: 0, y: -8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reducedMotion ? 0 : 0.28,
            stagger: reducedMotion ? 0 : 0.05,
            delay: reducedMotion ? 0 : 0.06,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      } else {
        gsap.to(".mobile-nav-link", {
          autoAlpha: 0,
          y: -6,
          duration: reducedMotion ? 0 : 0.16,
          ease: "power2.in",
          overwrite: "auto",
        });

        gsap.to(mobileMenuRef.current, {
          autoAlpha: 0,
          y: -10,
          scale: 0.97,
          duration: reducedMotion ? 0 : 0.22,
          ease: "power2.in",
          overwrite: "auto",
        });
      }
    },
    { scope: headerRef, dependencies: [menuOpen] }
  );

  return (
    <header
      id="site-navbar"
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none opacity-0 invisible"
    >
      <div
        ref={shellRef}
        className={`pointer-events-auto relative mx-auto w-full border transition-[backdrop-filter] duration-500 ${
          pastHero ? "backdrop-blur-md" : "backdrop-blur-none"
        }`}
        style={{
          marginTop: 0,
          maxWidth: 1152,
          borderRadius: 0,
          backgroundColor: "rgba(255, 255, 255, 0)",
          borderColor: "rgba(255, 255, 255, 0)",
        }}
      >
        <div
          ref={snowDecorRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 invisible"
        >
          <svg
            viewBox="0 0 120 26"
            className="absolute -top-3 left-6 z-20 h-4 w-24 drop-shadow-[0_2px_4px_rgba(8,51,74,0.12)]"
          >
            <path
              d="M4,22 C12,10 26,12 40,7 C54,2 68,4 82,12 C94,18 106,14 114,20 C118,23 116,25 110,25 L8,25 C3,25 2,24 4,22 Z"
              fill="#ffffff"
            />
            <path
              d="M8,22 C28,20 52,19 76,21 C94,22 104,21 112,23 L112,25 L8,25 Z"
              fill="#cbe7f8"
            />
          </svg>

          <svg
            viewBox="0 0 100 30"
            className="absolute -top-3.5 right-7 z-20 h-5 w-20 drop-shadow-[0_2px_4px_rgba(8,51,74,0.14)]"
          >
            <path
              d="M6,24 C20,14 36,4 50,5 C60,6 64,13 74,12 C84,11 92,15 95,21 C97,24 94,27 88,27 L10,27 C5,27 4,26 6,24 Z"
              fill="#ffffff"
            />
            <path
              d="M12,24 C34,22 60,21 88,24 L88,27 L12,27 Z"
              fill="#cbe7f8"
            />
          </svg>

          <svg
            viewBox="0 0 240 20"
            preserveAspectRatio="none"
            className="absolute -bottom-3 left-10 right-10 h-3.5 w-[calc(100%-5rem)] drop-shadow-[0_2px_4px_rgba(8,51,74,0.12)]"
          >
            <path
              d="M0,0 L240,0 L240,4 C225,10 215,16 205,7 C192,2 178,12 162,6 C145,2 135,18 122,7 C108,2 95,11 80,6 C64,2 52,16 40,7 C26,2 14,10 0,4 Z"
              fill="#e6f4fc"
              fillOpacity="0.9"
            />
            <path
              d="M0,0 L240,0 L240,2 C226,7 215,12 206,5 C192,1 178,9 162,4 C145,1 135,13 122,5 C108,1 95,8 80,4 C64,1 52,12 40,5 C26,1 14,7 0,2 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        <nav
          aria-label="Primary navigation"
          className="relative h-14 sm:h-16 px-4 sm:px-6"
        >
          <div
            ref={heroTrackRef}
            className="absolute inset-0 flex items-center justify-between px-4 sm:px-6"
          >
            <div className="hidden md:flex flex-1 items-center justify-end gap-8 pr-10">
              {HERO_LEFT_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center text-sm font-semibold tracking-wide drop-shadow-[0_1px_5px_rgba(7,36,56,0.55)] transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2 left-0 h-[2px] w-full origin-center rounded-full bg-accent-bright transition-transform duration-250 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <a
              href="#home"
              aria-label="Mafia Private Server Home"
              aria-current={activeHref === "#home" ? "page" : undefined}
              className={`shrink-0 transition-transform duration-300 active:scale-[0.98] ${
                activeHref === "#home"
                  ? "scale-[1.12] hover:scale-[1.15]"
                  : "scale-100 hover:scale-[1.05]"
              }`}
            >
              <Image
                src="/images/logo-text.png"
                alt="Mafia Private Server"
                width={220}
                height={87}
                priority
                className={`h-9 sm:h-10 w-auto transition-[filter] duration-300 ${
                  activeHref === "#home"
                    ? "drop-shadow-[0_6px_16px_rgba(36,210,255,0.45)]"
                    : "drop-shadow-[0_4px_12px_rgba(7,36,56,0.45)]"
                }`}
              />
            </a>

            <div className="hidden md:flex flex-1 items-center justify-start gap-8 pl-10">
              {HERO_RIGHT_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center text-sm font-semibold tracking-wide drop-shadow-[0_1px_5px_rgba(7,36,56,0.55)] transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-2 left-0 h-[2px] w-full origin-center rounded-full bg-accent-bright transition-transform duration-250 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-200 hover:bg-white/15 active:scale-95"
            >
              {menuOpen ? (
                <RiCloseLine size={22} aria-hidden="true" />
              ) : (
                <RiMenuLine size={22} aria-hidden="true" />
              )}
            </button>
          </div>

          <div
            ref={capsuleTrackRef}
            className="absolute inset-0 flex items-center justify-between px-5 sm:px-7 opacity-0 invisible"
          >
            <a
              href="#home"
              aria-label="Mafia Private Server Home"
              className="shrink-0 transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
            >
              <Image
                src="/images/logo-text.png"
                alt="Mafia Private Server"
                width={180}
                height={71}
                className="h-7 sm:h-8 w-auto drop-shadow-[0_2px_6px_rgba(8,51,74,0.2)]"
              />
            </a>

            <div className="hidden md:flex items-center gap-1.5">
              {ALL_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex min-h-[38px] items-center rounded-full px-4 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-accent text-text-on-accent shadow-sm"
                        : "text-text-primary hover:-translate-y-0.5 hover:bg-accent-soft hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-text-primary transition-transform duration-200 hover:bg-surface-elevated active:scale-95"
            >
              {menuOpen ? (
                <RiCloseLine size={22} aria-hidden="true" />
              ) : (
                <RiMenuLine size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      <div
        ref={mobileMenuRef}
        aria-hidden={!menuOpen}
        className={`md:hidden mx-auto mt-3 max-w-[680px] origin-top rounded-2xl border border-white/80 bg-white/88 px-4 py-3 backdrop-blur-md shadow-[0_14px_36px_rgba(8,51,74,0.16)] opacity-0 invisible will-change-transform ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-1">
          {ALL_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`mobile-nav-link flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-accent text-text-on-accent shadow-sm"
                    : "text-text-primary hover:translate-x-1 hover:bg-surface-elevated hover:text-accent"
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-white"
                  />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
