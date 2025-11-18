"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const links = [
    { href: "/services", label: "Servicios" },
    { href: "/portfolio", label: "Portafolio" },
    { href: "/about", label: "Sobre nosotros" },
];

export default function Nav() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-black/10 dark:border-white/10 backdrop-blur bg-[color:var(--surface)]/90">
            <div className="mx-auto max-w-7xl px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/assets/logo.png"
                        alt="Atemporal Lab logo"
                        width={240}
                        height={72}
                        priority
                        className="h-16 sm:h-20 w-auto"
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-base text-white">
                    {links.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className="hover:text-[#c0d7a5] transition-colors duration-200 font-medium"
                        >
                            {l.label}
                        </Link>
                    ))}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Link
                            href="/contact"
                            className="ml-4 px-6 py-3 bg-[#c0d7a5] hover:bg-[#d0e5b5] text-[#232246] font-semibold rounded-xl transition-all duration-200"
                        >
                            Contáctanos
                        </Link>
                    </motion.div>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    aria-label="Menu"
                    onClick={() => setOpen((v) => !v)}
                    className="md:hidden rounded-lg p-2 hover:bg-white/5 transition-colors"
                >
                    {open ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
                </button>
            </div>

            {/* Mobile Nav */}
            {open && (
                <motion.nav
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden border-t border-white/10 bg-[#232246]/95 backdrop-blur-xl"
                >
                    <div className="px-4 py-6 flex flex-col gap-4">
                        {links.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className="py-2 text-white hover:text-[#c0d7a5] transition-colors font-medium"
                                onClick={() => setOpen(false)}
                            >
                                {l.label}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            onClick={() => setOpen(false)}
                            className="mt-2 px-6 py-3 bg-[#c0d7a5] hover:bg-[#d0e5b5] text-[#232246] font-semibold rounded-xl transition-all duration-200 text-center"
                        >
                            Contáctanos
                        </Link>
                    </div>
                </motion.nav>
            )}
        </header>
    );
}