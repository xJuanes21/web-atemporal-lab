import type { Metadata } from "next";
import { Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const poppins = Poppins({
  variable: "--font-geist-sans", // reuse existing CSS var for sans
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atemporal.lab"),
  title: {
    default: "Atemporal Lab — Identidades que trascienden",
    template: "%s | Atemporal Lab",
  },
  description:
    "Transformamos ideas en marcas que conectan. Estrategia + estética + storytelling para marcas memorables.",
  keywords: [
    "branding",
    "identidad visual",
    "diseño gráfico",
    "naming",
    "estrategia de marca",
  ],
  openGraph: {
    type: "website",
    url: "https://atemporal.lab",
    title: "Atemporal Lab — Identidades que trascienden",
    description:
      "Creación de identidades visuales poderosas, memorables y llenas de intención.",
    siteName: "Atemporal Lab",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atemporal Lab",
    description:
      "Diseño estratégico para marcas memorables. Identidad, sistemas y storytelling.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${geistMono.variable} antialiased`}
      >
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
