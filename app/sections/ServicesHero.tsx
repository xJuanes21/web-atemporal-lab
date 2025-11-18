"use client";
import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="relative bg-gradient-to-br from-[#232246] to-[#1a1a35] py-20 md:py-28 px-4 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Transformamos ideas en marcas que conectan
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            En Atemporal Lab creamos identidades visuales poderosas, memorables y llenas de intención. Combinamos estrategia, estética y storytelling para construir marcas que hablan, sienten y dejan huella. Diseñamos desde la emoción y la claridad: cada color, cada forma y cada mensaje cuenta una historia. Y nuestra misión es que esa historia sea inolvidable.
          </p>
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-[20%] w-96 h-96 bg-[#7275b1] rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-[20%] w-96 h-96 bg-[#735e9f] rounded-full blur-[120px]" />
      </div>
    </section>
  );
}
