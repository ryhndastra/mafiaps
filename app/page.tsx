import { CommunitySection } from "@/components/CommunitySection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowToPlaySection } from "@/components/HowToPlaySection";
import { LeaderboardSection } from "@/components/LeaderboardSection";
import { Navbar } from "@/components/Navbar";
import { SnowDrift } from "@/components/SnowDrift";
import { SnowfallOverlay } from "@/components/SnowfallOverlay";
import { StoreShowcase } from "@/components/StoreShowcase";

export default function Home() {
  return (
    <main className="relative w-full flex-1 bg-background text-foreground">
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
