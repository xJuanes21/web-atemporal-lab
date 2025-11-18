import Hero from "./sections/Hero";
import IntroLinks from "./sections/IntroLinks";
import Portfolio from "./sections/Portfolio";
import ContactHero from "./sections/ContactHero";

export default function Home() {
  return (
    <section className="relative bg-gradient-to-br from-[#232246] to-[#1a1a35]">
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-10 left-[20%] w-96 h-96 bg-[#7275b1] rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-[20%] w-96 h-96 bg-[#735e9f] rounded-full blur-[100px]" />
      </div>
      <div className="relative z-10">
        <Hero />
        <IntroLinks />
        <Portfolio />
        <ContactHero />
      </div>
    </section>
  );
}
