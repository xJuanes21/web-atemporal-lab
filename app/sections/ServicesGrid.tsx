"use client";
import { motion } from "framer-motion";

const services = [
  {
    title: "Estrategia de marca",
    desc: "Propósito, territorio, atributos, tono y arquitectura para una marca clara y consistente.",
  },
  {
    title: "Identidad visual",
    desc: "Logo, tipografía, color, sistema gráfico y guías para un universo visual coherente.",
  },
  {
    title: "Narrativa y storytelling",
    desc: "Mensajes clave y relato para conectar desde la emoción con tu audiencia.",
  },
  {
    title: "Packaging y aplicación",
    desc: "Aplicaciones funcionales y estéticas en piezas físicas y digitales.",
  },
  {
    title: "Web y experiencia",
    desc: "Sitios y experiencias limpias, performantes y fieles a tu identidad.",
  },
  {
    title: "Acompañamiento",
    desc: "Implementación y evolución de la marca con procesos y herramientas.",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-[#232246] py-16 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-8"
        >
          Lo que hacemos
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="rounded-2xl p-6 bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] transition-colors"
            >
              <h3 className="text-white text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
