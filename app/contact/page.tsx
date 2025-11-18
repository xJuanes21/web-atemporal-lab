import type { Metadata } from "next";
import Contact from "../sections/Contact";
import ContactHero from "../sections/ContactHero";

export const metadata: Metadata = {
    title: "Contacto",
    description:
        "Escríbenos sobre tu proyecto. Te respondemos en 24-48h.",
};

export default function ContactPage() {
    return (
        <div className="min-h-[70vh]">
            <Contact />
            <ContactHero />

        </div>
    );
}
