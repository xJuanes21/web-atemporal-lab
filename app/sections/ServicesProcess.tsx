"use client";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Descubrimiento",
    desc: "Entendemos tu contexto, audiencia, objetivos y lo que hace única a tu marca.",
  },
  {
    title: "Estrategia",
    desc: "Definimos el territorio, el tono y la arquitectura que guían cada decisión de diseño.",
  },
  {
    title: "Diseño",
    desc: "Exploramos direcciones visuales, refinamos y construimos un sistema coherente.",
  },
  {
    title: "Entrega",
    desc: "Documentamos y entregamos kits, guías y assets listos para implementar.",
  },
];

export default function ServicesProcess() {
  return (
    <section className="bg-gradient-to-b from-[#1a1a35] to-[#232246] py-16 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-10"
        >
          Cómo trabajamos
        </motion.h2>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="relative rounded-2xl p-6 bg-white/[0.04] border border-white/10"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c0d7a5]/15 border border-[#c0d7a5]/25 text-[#c0d7a5] font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-white text-lg font-semibold mb-1">{s.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
