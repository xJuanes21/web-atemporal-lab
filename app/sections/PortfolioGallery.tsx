"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import ProjectModal from "../components/ProjectModal";

type SizeType = "small" | "medium" | "large";

export const portfolioItems: Array<{
  id: number;
  src: string;
  title: string;
  size: SizeType;
}> = [
  { id: 1, src: "/portfolio/portfolio1.jpg", title: "Proyecto 1", size: "large" },
  { id: 2, src: "/portfolio/portfolio2.jpg", title: "Proyecto 2", size: "medium" },
  { id: 3, src: "/portfolio/portfolio3.jpg", title: "Proyecto 3", size: "medium" },
  { id: 4, src: "/portfolio/portfolio4.jpg", title: "Proyecto 4", size: "small" },
  { id: 5, src: "/portfolio/portfolio5.jpg", title: "Proyecto 5", size: "large" },
  { id: 6, src: "/portfolio/portfolio6.jpg", title: "Proyecto 6", size: "small" },
  { id: 7, src: "/portfolio/portfolio7.jpg", title: "Proyecto 7", size: "medium" },
  { id: 8, src: "/portfolio/portfolio8.jpg", title: "Proyecto 8", size: "small" },
  { id: 9, src: "/portfolio/portfolio9.jpg", title: "Proyecto 9", size: "large" },
  { id: 10, src: "/portfolio/portfolio10.jpg", title: "Proyecto 10", size: "medium" },
  { id: 12, src: "/portfolio/portfolio12.jpg", title: "Proyecto 12", size: "medium" },
];

const sizeClasses: Record<SizeType, string> = {
  small: "md:col-span-1 md:row-span-1",
  medium: "md:col-span-1 md:row-span-2",
  large: "md:col-span-2 md:row-span-2",
};

export default function PortfolioGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  type ProjectData = {
    id: number;
    title: string;
    description?: string;
    category?: string;
    year?: string;
    images?: string[];
    client?: string;
    services?: string[];
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  // Hydration-safe shuffle: render SSR with original order, shuffle after mount on client
  const [items, setItems] = useState(portfolioItems);
  useEffect(() => {
    const arr = [...portfolioItems];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const id = setTimeout(() => {
      setItems(arr);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-[#1a1a35] to-[#232246] py-20 px-4 overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Nuestro trabajo
          </h2>
          <p className="text-white/60 text-lg max-w-2xl">
            Una selección de proyectos que reflejan nuestra pasión por el diseño estratégico y la identidad visual.
          </p>
        </motion.div>
      </div>

      {/* Bento Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[240px] gap-4">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className={`${sizeClasses[item.size]} relative group cursor-pointer`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                setSelectedProject({ id: item.id, title: item.title, images: [item.src] });
                setIsModalOpen(true);
              }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full relative rounded-2xl overflow-hidden backdrop-blur-xl bg-white/5 border border-white/10"
              >
                {/* Image */}
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Overlay con gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#232246]/90 via-[#232246]/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Título - aparece en hover */}
                <div className="absolute inset-0 flex items-end p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: hoveredId === item.id ? 1 : 0,
                      y: hoveredId === item.id ? 0 : 20,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-white font-semibold text-xl mb-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[#c0d7a5] text-sm font-medium">
                      <span>Ver proyecto</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      >
                        <path
                          d="M6 3L11 8L6 13"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </motion.div>
                </div>

                {/* Glow effect en hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl ${hoveredId === item.id ? "shadow-[0_0_60px_rgba(192,215,165,0.3)]" : ""
                  }`}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#7275b1] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#c0d7a5] rounded-full blur-[120px]" />
      </div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedProject(null); }}
        project={selectedProject}
      />
    </section>
  );
}