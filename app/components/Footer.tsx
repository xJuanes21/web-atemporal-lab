import Link from "next/link";
import { Instagram, Mail } from "lucide-react";
import Image from "next/image";
import { site } from "../config/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[color:var(--surface)]">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-2">
        <div className="flex flex-col ">
          <Image
            src="/assets/logo.png"
            alt={`${site.name} logo`}
            width={160}
            height={48}
            className="h-25 sm:h-30 w-25"
          />
          <p className="text-sm text-white/70 max-w-md">
            Diseñamos identidades visuales con intención: estrategia, estética y storytelling que conectan.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end sm:justify-center">
          <Link
            href="mailto:marialondono531@gmail.com"
            className="inline-flex items-center gap-2 hover:text-[#c0d7a5] transition-colors text-white/80 hover:text-white"
          >
            <Mail className="size-4" />
            <span className="text-sm">marialondono531@gmail.com</span>
          </Link>
          <Link
            href="https://www.instagram.com/atemporalllab?igsh=ZnY5NHh4MjRwZ2c4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#c0d7a5] transition-colors text-white/80 hover:text-white"
            aria-label="Instagram Atemporal Lab"
          >
            <Instagram className="size-4" />
            <span className="text-sm">@atemporalllab</span>
          </Link>
        </div>
      </div>
      <div className="text-xs text-white/50 py-4 text-center">
        {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}