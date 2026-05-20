import { AchievementsSection } from "@/components/sections/achievements-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";
import { WhyJoinSection } from "@/components/sections/why-join-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <AchievementsSection />
      <WhyJoinSection />
    </main>
  );
}
