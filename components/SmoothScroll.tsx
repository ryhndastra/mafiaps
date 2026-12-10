"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function clearUrlHash() {
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    const scrollToTarget = (href: string) => {
      if (href === "#home") {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.1 });
        } else {
          window.scrollTo({ top: 0 });
        }
        clearUrlHash();
        return;
      }

      const el = document.querySelector<HTMLElement>(href);
      if (!el) return;

      if (lenis) {
        lenis.scrollTo(el, { offset: -88, duration: 1.05 });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top });
      }
      clearUrlHash();
    };

    const onScroll = () => {
      ScrollTrigger.update();
    };

    const onRefresh = () => {
      lenis?.resize();
    };

    const update = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (!prefersReduced) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.85,
      });

      lenis.on("scroll", onScroll);
      ScrollTrigger.addEventListener("refresh", onRefresh);
      gsap.ticker.add(update, false, true);
      gsap.ticker.lagSmoothing(0);

      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        lenis?.resize();
      });
    }

    if (window.location.hash) {
      const initialHash = window.location.hash;
      clearUrlHash();
      requestAnimationFrame(() => {
        scrollToTarget(initialHash);
      });
    }

    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href || href === "#") return;

      const el = href === "#home" ? document.body : document.querySelector<HTMLElement>(href);
      if (!el) return;

      event.preventDefault();
      scrollToTarget(href);
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      if (lenis) {
        ScrollTrigger.removeEventListener("refresh", onRefresh);
        lenis.off("scroll", onScroll);
        gsap.ticker.remove(update);
        lenis.destroy();
      }
    };
  }, []);

  return null;
}
