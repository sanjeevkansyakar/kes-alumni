import AlumniCarousel from "@/components/sections/alumni-carousel";
import GlobalAlumni from "@/components/sections/global-alumni";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";
import StrongerCommunity from "@/components/sections/stronger-community";
import { WhyJoinSection } from "@/components/sections/why-join-section";
import { NewsSection } from "@/components/sections/news-section";
import VideosSection from "@/components/sections/videos-section";
import { StayConnectedSection } from "@/components/sections/stay-connected-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#071D3A]">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <AchievementsSection />
      <WhyJoinSection />
      <StrongerCommunity />
      <GlobalAlumni />
      <AlumniCarousel />
      <VideosSection />
      <NewsSection />
      <StayConnectedSection />
      <Footer />
    </main>
  );
}
