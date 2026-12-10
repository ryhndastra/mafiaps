import { CommunitySection } from "@/components/CommunitySection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowToPlaySection } from "@/components/HowToPlaySection";
import { FAQ_ITEMS } from "@/components/how-to-play/data";
import { LeaderboardSection } from "@/components/LeaderboardSection";
import { Navbar } from "@/components/Navbar";
import { SnowDrift } from "@/components/SnowDrift";
import { SnowfallOverlay } from "@/components/SnowfallOverlay";
import { StoreShowcase } from "@/components/StoreShowcase";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: SITE_URL,
      description: SITE_CONFIG.description,
    },
    {
      "@type": "VideoGame",
      name: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      url: SITE_URL,
      image: `${SITE_URL}${SITE_CONFIG.ogImage}`,
      gamePlatform: ["Windows", "Android", "iOS", "macOS"],
      genre: ["Sandbox", "MMO"],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main className="relative w-full flex-1 bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <Navbar />
      <HeroSection />
      <StoreShowcase />
      <LeaderboardSection />
      <HowToPlaySection />
      <CommunitySection />
      <Footer />

      <SnowfallOverlay />
      <SnowDrift />
    </main>
  );
}
