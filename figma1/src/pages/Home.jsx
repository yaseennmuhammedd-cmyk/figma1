import Hero from "../components/Hero";
import IntroBanner from "../components/IntroBanner";
import Solutions from "../components/Solutions";
import Features from "../components/Features";
import BusinessOverview from "../components/BusinessOverview";
import ThreeSteps from "../components/ThreeSteps";
import BookingOperations from "../components/BookingOperations";
import FAQs from "../components/FAQs";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-white">
      <Hero />
      <IntroBanner />
      <Solutions />
      <Features />
      <BusinessOverview />
      <ThreeSteps />

      <BookingOperations />

      {/* 60px GAP BETWEEN BOOKING OPERATIONS AND FAQ */}
      <div className="h-[60px] w-full" />

      <FAQs />
      <CTASection />
      <Footer />
    </main>
  );
}