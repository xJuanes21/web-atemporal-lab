"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { useEffect } from "react";

type ProjectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: number;
    title: string;
    description?: string;
    category?: string;
    year?: string;
    images?: string[];
    client?: string;
    services?: string[];
  } | null;
};

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  // Bloquear scroll cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Cerrar con ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="min-h-screen px-4 py-8 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, type: "spring" }}
                className="relative w-full max-w-5xl bg-gradient-to-br from-[#232246] to-[#1a1a35] rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 z-10 p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 transition-all duration-200 group"
                  aria-label="Cerrar modal"
                >
                  <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
                </button>

                {/* Content */}
                <div className="p-8 md:p-12">
                  {/* Header */}
                  <div className="mb-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      {project.category && (
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#c0d7a5]/10 border border-[#c0d7a5]/20 text-[#c0d7a5] text-sm font-medium mb-4">
                          {project.category}
                        </span>
                      )}
                      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {project.title}
                      </h2>
                      {project.description && (
                        <p className="text-white/70 text-lg leading-relaxed max-w-3xl">
                          {project.description}
                        </p>
                      )}
                    </motion.div>
                  </div>

                  {/* Project info grid */}
                  {(project.client || project.year || project.services) && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 p-6 rounded-2xl bg-white/5 border border-white/10"
                    >
                      {project.client && (
                        <div>
                          <h4 className="text-white/50 text-sm font-medium mb-2">Cliente</h4>
                          <p className="text-white font-semibold">{project.client}</p>
                        </div>
                      )}
                      {project.year && (
                        <div>
                          <h4 className="text-white/50 text-sm font-medium mb-2">Año</h4>
                          <p className="text-white font-semibold">{project.year}</p>
                        </div>
                      )}
                      {project.services && project.services.length > 0 && (
                        <div>
                          <h4 className="text-white/50 text-sm font-medium mb-2">Servicios</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.services.map((service, i) => (
                              <span
                                key={i}
                                className="text-white text-sm bg-white/10 px-3 py-1 rounded-lg"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Images gallery */}
                  {project.images && project.images.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-6"
                    >
                      {project.images.map((img, i) => (
                        <div
                          key={i}
                          className="relative aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10"
                        >
                          <Image
                            src={img}
                            alt={`${project.title} - imagen ${i + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 1200px"
                          />
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-10 pt-8 border-t border-white/10"
                  >
                    <p className="text-white/60 text-center mb-4">
                      ¿Te gustó este proyecto?
                    </p>
                    <div className="flex justify-center">
                      <motion.a
                        href="/contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-4 bg-[#c0d7a5] hover:bg-[#d0e5b5] text-[#232246] font-semibold rounded-xl transition-all duration-200 inline-flex items-center gap-2"
                      >
                        Trabajemos juntos
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M6 3L11 8L6 13"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </motion.a>
                    </div>
                  </motion.div>
                </div>

                {/* Decorative elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                  <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#7275b1] rounded-full blur-[120px]" />
                  <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#c0d7a5] rounded-full blur-[120px]" />
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
