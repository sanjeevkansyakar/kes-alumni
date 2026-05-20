import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
    </main>
  );
}
