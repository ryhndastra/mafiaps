import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { SnowDrift } from "@/components/SnowDrift";

export default function Home() {
  return (
    <main className="relative w-full flex-1 bg-background text-foreground">
      <Navbar />
      <HeroSection />

      <section
        id="tutorial"
        className="mx-auto max-w-5xl px-6 py-28 border-t border-border-subtle"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
          How to Play
        </h2>
        <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-text-secondary">
          Panduan koneksi server MafiaPS untuk Windows, Android, iOS, dan macOS
          akan ditempatkan di bagian ini.
        </p>
      </section>

      <section
        id="topup"
        className="mx-auto max-w-5xl px-6 py-28 border-t border-border-subtle"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
          Top Up
        </h2>
        <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-text-secondary">
          Daftar paket role, item, dan informasi Top Up MafiaPS akan ditempatkan
          di bagian ini.
        </p>
      </section>

      <section
        id="community"
        className="mx-auto max-w-5xl px-6 py-28 pb-40 border-t border-border-subtle"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
          Community
        </h2>
        <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-text-secondary">
          Tautan resmi Discord dan TikTok MafiaPS akan ditempatkan di bagian
          ini.
        </p>
      </section>

      <SnowDrift />
    </main>
  );
}
