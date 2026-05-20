import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { DemoPreview } from "@/components/landing/DemoPreview";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <div id="features">
        <FeatureGrid />
      </div>
      <DemoPreview />
      <footer className="border-t border-neutral-800 px-4 sm:px-6 py-6 sm:py-8 text-center text-xs sm:text-sm text-neutral-500">
        Jetro AI Financial Research Copilot — Built for Berrywise
      </footer>
    </main>
  );
}
