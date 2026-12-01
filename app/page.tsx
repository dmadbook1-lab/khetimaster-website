import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Voice from "@/components/Voice";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Providers from "@/components/Providers";
import Faq from "@/components/Faq";
import Download from "@/components/Download";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <HowItWorks />
      <Voice />
      <Features />
      <Stats />
      <Providers />
      <Faq />
      <Download />
      <Footer />
    </main>
  );
}
