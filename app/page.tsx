import { HeroSection } from "@/components/HeroSection";
import { SnowDrift } from "@/components/SnowDrift";

export default function Home() {
  return (
    <main className="relative w-full flex-1 bg-background text-foreground">
      <HeroSection />
      <SnowDrift />
    </main>
  );
}
