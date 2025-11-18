"use client";
import { motion } from "framer-motion";

export default function ServicesCTA() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-[#232246] to-[#1a1a35] overflow-hidden">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-12 backdrop-blur-xl relative overflow-hidden"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listos para construir una marca inolvidable?
          </h3>
          <p className="text-white/70 md:text-lg mb-8 max-w-2xl">
            Conversemos sobre tu proyecto y diseñemos una identidad que conecte y trascienda.
          </p>
          <div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#c0d7a5] text-[#232246] font-semibold hover:bg-[#d0e5b5] transition-colors"
            >
              Empezar ahora
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          <div className="absolute inset-0 pointer-events-none opacity-20">
            <div className="absolute -top-8 right-10 w-72 h-72 bg-[#7275b1] rounded-full blur-[120px]" />
            <div className="absolute -bottom-10 left-10 w-72 h-72 bg-[#c0d7a5] rounded-full blur-[120px]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
