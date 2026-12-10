export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://mafiaps.com";

export const SITE_CONFIG = {
  name: "MafiaPS",
  title: "MafiaPS | Growtopia Private Server (GTPS)",
  description:
    "Play MafiaPS, an active Growtopia Private Server featuring weekly events, custom drops, Web Gacha, live leaderboards, and easy setup for Windows, Android, iOS, and macOS.",
  ogImage: "/images/hero-banner-desktop.jpg",
  logo: "/images/logo-sqre.png",
};
