'use client'

import { motion } from "framer-motion";
import ImageSection from "../components/ImageSection";
import ExampleResultsCarousel from "../sections/ExampleResultsCarousel";

export default function AboutPage() {
    return (
        <section className="relative bg-gradient-to-br from-[#232246] to-[#1a1a35] py-16 md:py-24">
            <div className="mx-auto max-w-6xl px-4">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 md:mb-14"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white">
                        Sobre nosotros
                    </h2>
                    <p className="text-white/60 text-base md:text-lg max-w-3xl">
                        Conoce más sobre Atemporal Lab. Somos una agencia de diseño estratégico que crea identidades visuales con intención.
                    </p>
                </motion.div>
            </div>
            <ImageSection src="/assets/about.jpg" alt="Atemporal Lab" />

            {/* Intro to example process */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-6xl px-4 mb-12 mt-10 md:mt-12"
            >
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                    Un ejemplo de cómo trabajamos
                </h3>
                <p className="text-white/60 max-w-3xl">
                    A continuación te mostramos brevemente el proceso y los resultados de un caso real.
                </p>
            </motion.div>
            <ImageSection src="/portfolio/example/how.jpg" alt="Atemporal Lab" />
            <ExampleResultsCarousel />

        </section>
    );
}
