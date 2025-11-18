"use client";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Palette, Users } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const cards = [
  {
    href: "/services",
    title: "Servicios",
    desc: "Naming, identidad visual, sistemas gráficos y aplicaciones.",
    number: "01",
    icon: Palette
  },
  {
    href: "/about",
    title: "Sobre nosotros",
    desc: "Metodología, valores y forma de trabajo.",
    number: "02",
    icon: Users
  },
  {
    href: "/portfolio",
    title: "Portafolio",
    desc: "Proyectos anteriores.",
    number: "03",
    icon: BriefcaseBusiness
  }
];

export default function IntroLinks() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: "prev" | "next") => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLDivElement>("[data-card]");
    const delta = card ? card.getBoundingClientRect().width + 16 : 320;
    scroller.scrollBy({ left: dir === "next" ? delta : -delta, behavior: "smooth" });
  };

  return (
    <section className="bg-[#232246] py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10 flex items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2">
              Descubre cómo trabajamos
            </h2>
            <p className="text-white/60 text-lg">
              Estrategia y diseño para marcas que quieren dejar huella
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => scrollByCard("prev")} className="rounded-lg px-3 py-2 border border-white/10 text-white/80 hover:bg-white/5">◀</button>
            <button onClick={() => scrollByCard("next")} className="rounded-lg px-3 py-2 border border-white/10 text-white/80 hover:bg-white/5">▶</button>
          </div>
        </motion.div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none]"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {/* hide scrollbar */}
          <style jsx>{`
            div::-webkit-scrollbar { display: none; }
          `}</style>
          {cards.map((card, i) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              data-card
              className="snap-center shrink-0 w-[88vw] sm:w-[70vw] md:w-[48vw] lg:w-[32rem]"
            >
              <Link href={card.href} className="group block h-full">
                <div className="relative h-full rounded-2xl backdrop-blur-xl bg-white/[0.03] border border-white/10 p-8 transition-all duration-300 hover:bg-white/[0.06] hover:border-white/20 overflow-hidden">
                  <div className="absolute top-4 right-4 text-7xl font-bold text-white/5 group-hover:text-white/10 transition-colors duration-300">
                    {card.number}
                  </div>
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#c0d7a5]/10 border border-[#c0d7a5]/20 mb-6 group-hover:bg-[#c0d7a5]/20 transition-all duration-300">
                      <card.icon className="w-5 h-5 text-[#c0d7a5]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#c0d7a5] transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="text-white/60 text-base leading-relaxed mb-6">
                      {card.desc}
                    </p>
                    <div className="flex items-center gap-2 text-white/80 group-hover:text-[#c0d7a5] transition-colors duration-300">
                      <span className="text-sm font-medium">Explorar</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
                        <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#c0d7a5]/10 rounded-full blur-3xl" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile nav buttons */}
        <div className="mt-6 flex md:hidden justify-center gap-3">
          <button onClick={() => scrollByCard("prev")} className="rounded-full px-4 py-2 border border-white/10 text-white/80 hover:bg-white/5">Anterior</button>
          <button onClick={() => scrollByCard("next")} className="rounded-full px-4 py-2 border border-white/10 text-white/80 hover:bg-white/5">Siguiente</button>
        </div>
      </div>
    </section>
  );
}