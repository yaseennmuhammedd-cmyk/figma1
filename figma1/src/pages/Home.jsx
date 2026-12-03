import Hero from "../components/Hero";
import IntroBanner from "../components/IntroBanner";
import Solutions from "../components/Solutions";
import Features from "../components/Features";
import BusinessOverview from "../components/BusinessOverview";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-white">
      <Hero />
      <IntroBanner />
      <Solutions />
      <Features />
      <BusinessOverview />
    </main>
  );
}