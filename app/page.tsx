import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import House from "@/components/House";
import Excerpts from "@/components/Excerpts";
import Voices from "@/components/Voices";
import Meditations from "@/components/Meditations";
import Principles from "@/components/Principles";
import Journal from "@/components/Journal";
import Begin from "@/components/Begin";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Page() {
  return (
    <main className="bg-cream">
      <Reveal />
      <Nav />
      <Hero />
      <House />
      <Excerpts />
      <Voices />
      <Meditations />
      <Principles />
      <Journal />
      <Begin />
      <Footer />
    </main>
  );
}
