import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AtomicLangToggle from "@/components/AtomicLangToggle"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alejandro Vega — Desarrollador Full Stack",
  description:
    "Portafolio personal de Alejandro Vega. Desarrollador Full Stack especializado en experiencias web modernas, interfaces elegantes y soluciones escalables.",
  keywords: ["portafolio", "desarrollador", "full stack", "react", "next.js", "typescript"],
  authors: [{ name: "Alejandro Vega" }],
  openGraph: {
    title: "Alejandro Vega — Desarrollador Full Stack",
    description: "Portafolio personal de Alejandro Vega.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${syne.variable} font-sans bg-[#0a0a0f] text-slate-200 antialiased selection:bg-violet-600/30 selection:text-violet-200`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
            <AtomicLangToggle />
    </body>
    </html>
  );
}