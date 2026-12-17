import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Workspaces from "@/components/Workspaces";
import Location from "@/components/Location";
import Events from "@/components/Events";
import Mission from "@/components/Mission";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import { FaqJsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <main className="bg-cream">
      <FaqJsonLd />
      <Navbar />
      <Hero />
      <Intro />
      <Workspaces />
      <Location />
      <Events />
      <Mission />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
