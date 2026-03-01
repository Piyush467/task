import HeroSection from "../components/home/hero";
import DiscoverSection from "../components/home/discover";
import FounderSection from "../components/home/founder";
import InsightSection from "../components/home/insight";
import MethodologySection from "../components/home/methodology";
import VisionSection from "../components/home/vision";

export default function Home() {
  return (
    <div className="bg-black text-white overflow-x-hidden w-full">

      {/* Sections with IDs for navigation */}
      <section id="hero">
        <HeroSection />
      </section>

      <section id="discover">
        <DiscoverSection />
      </section>

      <section id="founder">
        <FounderSection />
      </section>

      <section id="insight">
        <InsightSection />
      </section>

      <section id="methodology">
        <MethodologySection />
      </section>

      <section id="vision">
        <VisionSection />
      </section>

    </div>
  );
}