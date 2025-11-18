"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/portfolio/example/img1.jpg",
  "/portfolio/example/img2.jpg",
  "/portfolio/example/img3.jpg",
];

export default function ExampleResultsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const slides = Array.from(scroller.querySelectorAll<HTMLDivElement>("[data-card]"));
    const next = (index + slides.length) % slides.length;
    setCurrentIndex(next);
    const target = slides[next];
    if (target) {
      const targetLeft = target.offsetLeft - (scroller.clientWidth - target.clientWidth) / 2;
      scroller.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  };

  const scrollByCard = (dir: "prev" | "next") => {
    goTo(currentIndex + (dir === "next" ? 1 : -1));
  };

  // Autoplay
  useEffect(() => {
    const id = setInterval(() => {
      goTo(currentIndex + 1);
    }, 4000);
    return () => clearInterval(id);
  }, [currentIndex]);

  return (
    <section className="py-12 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-white text-2xl md:text-3xl font-semibold">Resultados del trabajo</h3>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => scrollByCard("prev")} className="rounded-lg px-3 py-2 border border-white/10 text-white/80 hover:bg-white/5">◀</button>
            <button onClick={() => scrollByCard("next")} className="rounded-lg px-3 py-2 border border-white/10 text-white/80 hover:bg-white/5">▶</button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none]"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <style jsx>{`
            div::-webkit-scrollbar { display: none; }
          `}</style>
          {images.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              data-card
              className="snap-center shrink-0 w-[88vw] sm:w-[88vw] md:w-[80vw] lg:w-[72rem]"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                <Image
                  src={src}
                  alt={`Resultado ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 88vw, (max-width: 1200px) 80vw, 1200px"
                  priority={i === 0}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex md:hidden justify-center gap-3">
          <button onClick={() => scrollByCard("prev")} className="rounded-full px-4 py-2 border border-white/10 text-white/80 hover:bg-white/5">Anterior</button>
          <button onClick={() => scrollByCard("next")} className="rounded-full px-4 py-2 border border-white/10 text-white/80 hover:bg-white/5">Siguiente</button>
        </div>
      </div>
    </section>
  );
}
