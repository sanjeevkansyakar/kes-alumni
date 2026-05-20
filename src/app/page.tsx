import AlumniCarousel from "@/components/sections/alumni-carousel";
import GlobalAlumni from "@/components/sections/global-alumni";
import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";
import StrongerCommunity from "@/components/sections/stronger-community";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <StrongerCommunity />
      <GlobalAlumni />
      <AlumniCarousel />
    </main>
  );
}
