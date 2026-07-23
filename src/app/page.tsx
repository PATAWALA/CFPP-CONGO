import StickyNavigation from "@/components/StickyNavigation";
import Hero from "@/components/Hero";
import FormSection from "@/components/FormSection";
import Benefits from "@/components/Benefits";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-20 md:pb-12">
      <StickyNavigation />
      <Hero />
      <div className="max-w-5xl mx-auto px-4 space-y-12">
        <FormSection />
        <Benefits />
        <FaqSection />
      </div>
      <Footer />
    </main>
  );
}