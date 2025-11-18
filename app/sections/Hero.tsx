"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#232246] to-[#1a1a35] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Columna izquierda - Contenido */}
          <div className="flex flex-col justify-center space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight"
            >
              Identidades que trascienden el tiempo.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl"
            >
              Transformamos ideas en marcas que conectan. Estrategia + estética + storytelling para marcas memorables.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#c0d7a5] hover:bg-[#d0e5b5] text-[#232246] font-semibold rounded-xl transition-all duration-200 inline-block"
              >
                Iniciar proyecto
              </motion.a>

              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all duration-200 inline-block backdrop-blur-sm"
              >
                Ver portafolio
              </motion.a>
            </motion.div>
          </div>

          {/* Columna derecha - Imagen */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl p-6 sm:p-8">
              <Image
                src="/assets/poster2.jpg"
                alt="Atemporal Lab - Diseño de identidad de marca"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Overlay sutil */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#232246]/20 to-transparent" />
            </div>

            {/* Elemento decorativo */}
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-[#7275b1] rounded-full blur-[100px] opacity-20 -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Background decorativo */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#735e9f] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#F5B819] rounded-full blur-[120px]" />
      </div>
    </section>
  );
}