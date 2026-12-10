"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PLATFORM_CONFIGS } from "./how-to-play/data";
import { FaqAccordion } from "./how-to-play/FaqAccordion";
import { GuideTimeline } from "./how-to-play/GuideTimeline";
import { PlatformTabs } from "./how-to-play/PlatformTabs";
import { SnowfieldBackdrop } from "./how-to-play/SnowfieldBackdrop";
import type { PlatformId } from "./how-to-play/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HowToPlaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  const [activePlatform, setActivePlatform] = useState<PlatformId>("windows");
  const [selectedMethods, setSelectedMethods] = useState<
    Record<PlatformId, string>
  >({
    windows: "bat",
    android: "powertunnel",
    ios: "profile",
    macos: "terminal",
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const platformConfig = PLATFORM_CONFIGS[activePlatform];
  const activeMethod =
    platformConfig.methods.find((m) => m.id === selectedMethods[activePlatform]) ??
    platformConfig.methods[0];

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

          const snowTrigger = {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          };

          gsap.fromTo(
            ".snow-contours",
            { yPercent: -5 },
            { yPercent: 6, ease: "none", scrollTrigger: snowTrigger }
          );

          gsap.fromTo(
            ".snow-layer-far",
            { yPercent: -14 },
            { yPercent: 14, ease: "none", scrollTrigger: snowTrigger }
          );

          gsap.fromTo(
            ".snow-layer-mid",
            { yPercent: -8 },
            { yPercent: 10, ease: "none", scrollTrigger: snowTrigger }
          );

          gsap.fromTo(
            ".snow-layer-near",
            { yPercent: 6 },
            { yPercent: -4, ease: "none", scrollTrigger: snowTrigger }
          );

          gsap.fromTo(
            ".snow-snowman",
            { y: 28, rotate: -1.5 },
            { y: -16, rotate: 1.5, ease: "none", scrollTrigger: snowTrigger }
          );

          gsap.fromTo(
            ".snow-footprints",
            { opacity: 0.35 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 65%",
                end: "bottom 75%",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            ".htp-peek-left",
            { y: 26, rotate: -4, opacity: 0.2 },
            {
              y: 0,
              rotate: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: headerRef.current,
                start: "top 88%",
                end: "top 46%",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            ".htp-peek-right",
            { y: 26, rotate: 4, opacity: 0.2 },
            {
              y: 0,
              rotate: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: headerRef.current,
                start: "top 88%",
                end: "top 46%",
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            headerRef.current,
            { y: 28, opacity: 0 },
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

          gsap.fromTo(
            cardRef.current,
            { y: 36, opacity: 0, scale: 0.98 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: cardRef.current,
                start: "top 92%",
                end: "top 62%",
                scrub: true,
              },
            }
          );

          if (faqRef.current) {
            gsap.fromTo(
              faqRef.current,
              { y: 32, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: faqRef.current,
                  start: "top 92%",
                  end: "top 64%",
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
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".htp-swap",
        { autoAlpha: 0.2, y: 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.03,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    },
    { scope: sectionRef, dependencies: [activePlatform, activeMethod.id] }
  );

  const handleSelectPlatform = (id: PlatformId) => {
    hasInteractedRef.current = true;
    setActivePlatform(id);
  };

  const handleSelectMethod = (methodId: string) => {
    hasInteractedRef.current = true;
    setSelectedMethods((prev) => ({ ...prev, [activePlatform]: methodId }));
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="tutorial"
      aria-labelledby="tutorial-heading"
      className="relative z-20 w-full overflow-hidden py-24 pb-36 sm:py-32 sm:pb-44 scroll-mt-16"
      style={{
        background:
          "linear-gradient(180deg, #e9f6fd 0%, #f2faff 30%, #e0f2fc 68%, #e9f6fd 100%)",
      }}
    >
      <SnowfieldBackdrop />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-6">
        <div
          ref={headerRef}
          className="flex flex-col items-center text-center will-change-transform"
        >
          <h2
            id="tutorial-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary"
          >
            Choose Your Device
          </h2>
          <p className="mt-2.5 max-w-lg text-sm sm:text-base leading-relaxed text-text-secondary">
            Follow the steps in order. It only takes a couple of minutes to join
            MafiaPS.
          </p>

          <div className="mt-20 sm:mt-24 w-full">
            <PlatformTabs
              activePlatform={activePlatform}
              onSelectPlatform={handleSelectPlatform}
            />
          </div>
        </div>

        <div
          ref={cardRef}
          className="mt-6 will-change-transform"
        >
          <GuideTimeline
            config={platformConfig}
            activeMethod={activeMethod}
            onSelectMethod={handleSelectMethod}
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />
        </div>

        <div
          ref={faqRef}
          className="mt-14 will-change-transform"
        >
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
}
