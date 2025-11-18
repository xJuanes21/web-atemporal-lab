"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { portfolioItems } from "./PortfolioGallery";

const pastel = ["#7275b1", "#c0d7a5", "#735e9f"];

export default function Portfolio() {
  // SSR: render primeros 3; Client: mezclar aleatoriamente y tomar 3
  const [preview, setPreview] = useState(portfolioItems.slice(0, 3));
  useEffect(() => {
    const arr = [...portfolioItems];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const id = setTimeout(() => {
      setPreview(arr.slice(0, 3));
    }, 0);
    return () => clearTimeout(id);
  }, []);
  return (
    <section id="portfolio" className="">
      <Link href="/portfolio" className="block group">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            Selección de proyectos
            <span className="text-white/40 text-sm group-hover:translate-x-1 transition-transform">→</span>
          </h2>
          <p className="text-white/70 text-sm">Una muestra rápida del tipo de resultados que logramos.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {preview.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl overflow-hidden border border-white/10 bg-white/5"
              >
                <div className="relative aspect-video">
                  {/* Imagen real del proyecto, con color pastel de respaldo */}
                  <div className="absolute inset-0" style={{ backgroundColor: pastel[i % pastel.length] }} />
                  <Image
                    src={p.src}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  />
                </div>
                <div className="p-4">
                  <div className="text-sm text-white/60">{p.size === "large" ? "Identidad" : p.size === "medium" ? "Packaging" : "Editorial"}</div>
                  <div className="font-medium">{p.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Link>
    </section>
  );
}
