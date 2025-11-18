"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import clsx from "clsx";

type ImageSectionProps = {
  src: string;
  alt?: string;
  contain?: boolean; // if true uses object-contain, else object-cover
  minHeight?: string; // e.g. "min-h-screen" or custom
  aspectRatio?: string; // e.g. "aspect-[16/10]" or "aspect-[21/10]"
  className?: string;
  imageClassName?: string;
  showGlassEffect?: boolean; // if true, adds glass border and backdrop
  enableHover?: boolean; // if true, adds hover effects
};

export default function ImageSection({
  src,
  alt = "",
  contain = false,
  minHeight = "min-h-screen",
  aspectRatio = "aspect-[16/10] md:aspect-[21/10]",
  className,
  imageClassName,
  showGlassEffect = true,
  enableHover = true,
}: ImageSectionProps) {
  return (
    <section className={clsx(
      "relative w-full bg-gradient-to-br from-[#232246] to-[#1a1a35] flex items-center justify-center p-4 md:p-8 overflow-hidden",
      minHeight,
      className
    )}>
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7275b1] rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#735e9f] rounded-full blur-[100px]" />
      </div>

      {/* Contenedor con la imagen */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className={clsx("relative w-full max-w-5xl rounded-3xl overflow-hidden", aspectRatio)}
      >
        <motion.div
          className="block w-full h-full relative group"
          whileHover={enableHover ? { scale: 1.02 } : {}}
          transition={{ duration: 0.3 }}
        >
          {showGlassEffect ? (
            <>
              {/* Glass border effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 via-white/5 to-white/20 p-[2px]">
                <div className="w-full h-full rounded-3xl overflow-hidden bg-[#232246]/50 backdrop-blur-xl">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    priority
                    quality={100}
                    className={clsx(
                      contain ? "object-contain" : "object-cover object-center",
                      enableHover && "transition-transform duration-500 group-hover:scale-105",
                      imageClassName
                    )}
                    sizes="(max-width: 768px) 95vw, (max-width: 1200px) 90vw, 1200px"
                  />
                </div>
              </div>

              {enableHover && (
                <>
                  {/* Overlay sutil en hover */}
                  <div className="absolute inset-0 rounded-3xl bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                  
                  {/* Glow effect en hover */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_80px_rgba(114,117,177,0.4)]" />
                </>
              )}
            </>
          ) : (
            // Sin glass effect, solo la imagen
            <div className="w-full h-full rounded-3xl overflow-hidden">
              <Image
                src={src}
                alt={alt}
                fill
                priority
                quality={100}
                className={clsx(
                  contain ? "object-contain" : "object-cover object-center",
                  enableHover && "transition-transform duration-500 group-hover:scale-105",
                  imageClassName
                )}
                sizes="(max-width: 768px) 95vw, (max-width: 1200px) 90vw, 1200px"
              />
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}