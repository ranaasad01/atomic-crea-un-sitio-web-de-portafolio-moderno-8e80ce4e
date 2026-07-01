"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail, ArrowUp } from 'lucide-react';
import { navLinks, BRAND } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";

function getLinkHref(href: string, pathname: string) {
  if (href.startsWith("#")) {
    return pathname === "/" ? href : "/" + href;
  }
  return href;
}

export default function Footer() {
  const pathname = usePathname();

  function handleAnchorClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const socials = [
    { icon: Github, href: BRAND.github, label: "GitHub" },
    { icon: Linkedin, href: BRAND.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: BRAND.twitter, label: "Twitter" },
    { icon: Mail, href: `mailto:${BRAND.email}`, label: "Email" },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0a0f]">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center text-white text-sm font-bold font-syne shadow-[0_0_16px_rgba(124,58,237,0.3)]">
                {BRAND.initials}
              </span>
              <span className="font-syne font-bold text-white text-sm tracking-tight">
                {BRAND.name}
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              {BRAND.tagline}. Construyendo experiencias digitales con precisión y pasión.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 border border-white/5 hover:border-violet-500/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Nav links */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Navegación
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getLinkHref(link.href, pathname)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm text-slate-500 hover:text-violet-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact column */}
          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Contacto
            </h3>
            <div className="space-y-2.5">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-violet-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded group"
              >
                <Mail size={13} className="text-violet-500 group-hover:text-violet-400 transition-colors" />
                {BRAND.email}
              </a>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pt-2">
              Disponible para proyectos freelance y oportunidades de tiempo completo.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Volver arriba"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 border border-white/5 hover:border-violet-500/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}