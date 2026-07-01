"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail, ArrowRight, ExternalLink, Star, Code2, Layers, Zap, Globe, Terminal, Sparkles, Check, ChevronDown } from 'lucide-react';
import { BRAND } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  scaleIn,
  slideInFromBottom,
} from "@/lib/motion";

// ─── Inline data ───────────────────────────────────────────────────────────────

const featuredProjects = [
  {
    id: "p1",
    title: "Orbit Dashboard",
    description:
      "Plataforma de analítica en tiempo real para equipos de producto. Visualiza métricas clave, cohortes de usuarios y embudos de conversión con gráficas interactivas.",
    tags: ["Next.js", "TypeScript", "Recharts", "Supabase"],
    image: "https://support.bostondynamics.com/servlet/rtaImage?eid=ka0US0000008SAP&feoid=00N6g00000RYCWq&refid=0EMUS00000MNQ5D",
    liveUrl: "https://orbit.demo",
    repoUrl: "https://github.com/alejandrovega/orbit",
    featured: true,
  },
  {
    id: "p2",
    title: "Pulse Commerce",
    description:
      "Tienda online de alto rendimiento con carrito persistente, pagos con Stripe y panel de administración integrado. Carga en menos de 1 segundo.",
    tags: ["React", "Node.js", "Stripe", "PostgreSQL"],
    image: "https://media.pulse-commerce.com/wp-content/uploads/2025/09/Pulse-logo.webp",
    liveUrl: "https://pulse.demo",
    repoUrl: "https://github.com/alejandrovega/pulse",
    featured: true,
  },
  {
    id: "p3",
    title: "Vox AI",
    description:
      "Asistente de voz con IA generativa integrado en aplicaciones web. Transcripción en tiempo real, síntesis de voz y contexto conversacional persistente.",
    tags: ["Python", "FastAPI", "OpenAI", "WebSockets"],
    image: "https://www.voxai.com/wp-content/uploads/2023/01/logo_dark.png",
    liveUrl: "https://vox.demo",
    repoUrl: "https://github.com/alejandrovega/vox",
    featured: true,
  },
];

const skills = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 92, category: "frontend" },
  { name: "Node.js / Express", level: 88, category: "backend" },
  { name: "PostgreSQL", level: 82, category: "backend" },
  { name: "Python / FastAPI", level: 78, category: "backend" },
  { name: "Docker / CI-CD", level: 80, category: "tools" },
  { name: "Figma / UI Design", level: 74, category: "design" },
  { name: "AWS / Vercel", level: 76, category: "tools" },
];

const experiences = [
  {
    id: "e1",
    role: "Senior Full Stack Engineer",
    company: "Fintech Latam",
    period: "2022 — Presente",
    description:
      "Lideré el rediseño completo de la plataforma de pagos, reduciendo la latencia en un 40% y aumentando la tasa de conversión en un 18%.",
    highlights: [
      "Arquitectura de microservicios con Node.js y Kubernetes",
      "Migración de base de datos sin downtime para 500k usuarios",
      "Mentoring de equipo de 4 desarrolladores junior",
    ],
  },
  {
    id: "e2",
    role: "Frontend Engineer",
    company: "Agencia Creativa Norte",
    period: "2020 — 2022",
    description:
      "Desarrollé interfaces de alta fidelidad para clientes de Fortune 500, con foco en rendimiento, accesibilidad y animaciones fluidas.",
    highlights: [
      "Lighthouse score promedio de 97 en todos los proyectos",
      "Implementación de design system compartido con Storybook",
      "Reducción del bundle size en un 35% con code splitting",
    ],
  },
  {
    id: "e3",
    role: "Desarrollador Web Junior",
    company: "StartupHub México",
    period: "2018 — 2020",
    description:
      "Construí MVPs para startups en etapa temprana, desde la concepción hasta el lanzamiento, trabajando directamente con fundadores.",
    highlights: [
      "Lanzamiento de 6 productos en 18 meses",
      "Stack: React, Firebase, Stripe",
      "Integración de pasarelas de pago en 3 países",
    ],
  },
];

const testimonials = [
  {
    id: "t1",
    name: "Sofía Ramírez",
    role: "CTO, Fintech Latam",
    avatar: "https://internationalstrategyforum.io/wp-content/uploads/2022/12/IMG_1568-scaled.jpg",
    text: "Alejandro transformó nuestra plataforma de pagos. Su capacidad para resolver problemas complejos con soluciones elegantes es excepcional.",
  },
  {
    id: "t2",
    name: "Carlos Mendoza",
    role: "Founder, StartupHub México",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/f/f8/Carlos_Mendoza_discusses_his_return_to_GMS_Field-0001.png",
    text: "Trabajar con Alejandro fue un antes y un después para nuestros clientes. Entrega código limpio, a tiempo y siempre supera expectativas.",
  },
  {
    id: "t3",
    name: "Laura Ibáñez",
    role: "Product Lead, Agencia Norte",
    avatar: "https://sites.wustl.edu/ibanezlab/files/2023/04/Ibanez-9.jpg",
    text: "Su atención al detalle en UI y su dominio del rendimiento web nos ayudaron a ganar proyectos que antes perdíamos frente a agencias grandes.",
  },
];

const values = [
  {
    icon: Code2,
    title: "Código limpio",
    description:
      "Cada línea tiene un propósito. Escribo código mantenible, bien documentado y preparado para escalar.",
  },
  {
    icon: Zap,
    title: "Rendimiento primero",
    description:
      "Obsesionado con los Core Web Vitals. Las interfaces que construyo cargan rápido y se sienten instantáneas.",
  },
  {
    icon: Layers,
    title: "Diseño de sistemas",
    description:
      "Pienso en componentes, tokens y patrones reutilizables antes de escribir la primera línea de CSS.",
  },
  {
    icon: Globe,
    title: "Producto completo",
    description:
      "Del backend al frontend, del diseño al deploy. Entrego soluciones end-to-end sin depender de terceros.",
  },
];

const stats = [
  { value: "6+", label: "Años de experiencia" },
  { value: "40+", label: "Proyectos entregados" },
  { value: "15+", label: "Clientes satisfechos" },
  { value: "97", label: "Lighthouse score promedio" },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-widest">
      <Sparkles size={10} />
      {children}
    </span>
  );
}

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const shouldReduce = useReducedMotion();
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="text-xs text-violet-400 font-semibold">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-violet-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={shouldReduce ? { duration: 0 } : { duration: 0.8, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"frontend" | "backend" | "tools" | "design">("frontend");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const filteredSkills = skills.filter((s) => s.category === activeTab);

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormSent(true);
  }

  const motionProps = (variants: Variants) =>
    shouldReduce
      ? {}
      : {
          variants,
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6"
      >
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-violet-600/10 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-violet-800/8 blur-[100px]" />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={shouldReduce ? undefined : staggerContainer}
              initial={shouldReduce ? undefined : "hidden"}
              animate={shouldReduce ? undefined : "visible"}
              className="space-y-8"
            >
              <motion.div variants={shouldReduce ? undefined : fadeInUp}>
                <SectionLabel>Disponible para proyectos</SectionLabel>
              </motion.div>

              <motion.div variants={shouldReduce ? undefined : fadeInUp} className="space-y-4">
                <h1 className="font-syne text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.05]">
                  Hola, soy{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-violet-200">
                    Alejandro
                  </span>
                </h1>
                <p className="text-xl text-slate-400 leading-relaxed max-w-lg text-pretty">
                  Desarrollador Full Stack especializado en construir productos digitales rápidos, accesibles y con un diseño que enamora.
                </p>
              </motion.div>

              <motion.div variants={shouldReduce ? undefined : fadeInUp} className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(124,58,237,0.4)] hover:shadow-[0_0_36px_rgba(124,58,237,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  Ver proyectos
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/40 text-white font-semibold text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  Contactar
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div variants={shouldReduce ? undefined : fadeInUp} className="flex items-center gap-3 pt-2">
                {[
                  { icon: Github, href: BRAND.github, label: "GitHub" },
                  { icon: Linkedin, href: BRAND.linkedin, label: "LinkedIn" },
                  { icon: Twitter, href: BRAND.twitter, label: "Twitter" },
                  { icon: Mail, href: `mailto:${BRAND.email}`, label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-violet-400 hover:bg-violet-500/10 border border-white/5 hover:border-violet-500/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    <Icon size={16} />
                  </a>
                ))}
                <span className="ml-2 text-xs text-slate-600">
                  {BRAND.email}
                </span>
              </motion.div>
            </motion.div>

            {/* Right: avatar / visual */}
            <motion.div
              variants={shouldReduce ? undefined : fadeInRight}
              initial={shouldReduce ? undefined : "hidden"}
              animate={shouldReduce ? undefined : "visible"}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow ring */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/30 to-violet-400/10 blur-2xl scale-110" />
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(124,58,237,0.2)]">
                  <img
                    src="https://media.licdn.com/dms/image/v2/D4E03AQGS-sDb9SsPbg/profile-displayphoto-scale_200_200/B4EZeAnpp9HYAc-/0/1750209567859?e=2147483647&v=beta&t=xpAIDB3Kx0n_bggObDuc1yPBCP9UAjX1Zr7DQSvbPgM"
                    alt="Alejandro Vega, Desarrollador Full Stack"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Fallback gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-violet-800/60 to-slate-900/80 flex items-center justify-center">
                    <span className="font-syne text-7xl font-bold text-white/20">
                      {BRAND.initials}
                    </span>
                  </div>
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={shouldReduce ? {} : { y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-6 bg-[#13131a] border border-white/10 rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    <span className="text-xs text-slate-300 font-medium">Disponible ahora</span>
                  </div>
                </motion.div>

                {/* Tech badge */}
                <motion.div
                  animate={shouldReduce ? {} : { y: [0, 6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -top-4 -right-6 bg-[#13131a] border border-white/10 rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex items-center gap-2">
                    <Terminal size={12} className="text-violet-400" />
                    <span className="text-xs text-slate-300 font-medium">Full Stack Dev</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial={shouldReduce ? undefined : "hidden"}
            whileInView={shouldReduce ? undefined : "visible"}
            viewport={{ once: true, margin: "-60px" }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={shouldReduce ? undefined : scaleIn}
                className="bg-[#0d0d14] px-6 py-8 text-center hover:bg-violet-500/5 transition-colors duration-300"
              >
                <div className="font-syne text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 leading-snug">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: image / visual */}
            <motion.div
              {...motionProps(fadeInLeft)}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(0,0,0,0.5)]">
                <img
                  src="https://fotografias-2.larazon.es/clipping/cmsimages02/2024/10/21/ED408365-C088-4D58-A57C-195DE5B0AE36/98.jpg?crop=2048,1152,x0,y192&width=1900&height=1069&optimize=low&format=webply"
                  alt="Espacio de trabajo de Alejandro"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/80 via-transparent to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-[#13131a] border border-white/10 rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs font-semibold text-white">Top Rated</span>
                </div>
                <p className="text-xs text-slate-400 leading-snug">
                  Valorado con 5 estrellas por más de 15 clientes internacionales.
                </p>
              </div>
            </motion.div>

            {/* Right: copy */}
            <motion.div
              {...motionProps(fadeInRight)}
              className="space-y-6 order-1 lg:order-2"
            >
              <SectionLabel>Sobre mí</SectionLabel>
              <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
                Construyo productos que importan
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Con más de 6 años de experiencia en desarrollo web, me especializo en crear aplicaciones que combinan rendimiento técnico con una experiencia de usuario impecable.
                </p>
                <p>
                  Empecé como desarrollador autodidacta, construyendo proyectos personales hasta convertirlos en productos reales. Hoy lidero equipos y arquitecto soluciones para empresas en crecimiento.
                </p>
                <p>
                  Cuando no estoy programando, contribuyo a proyectos open source, escribo sobre desarrollo web y exploro nuevas tecnologías de IA.
                </p>
              </div>

              {/* Values grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {values.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="p-4 rounded-xl bg-white/3 border border-white/5 hover:border-violet-500/20 hover:bg-violet-500/5 transition-all duration-300 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center mb-3 group-hover:bg-violet-500/20 transition-colors duration-300">
                      <Icon size={16} className="text-violet-400" />
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>

              <a
                href={BRAND.cvUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/30 text-white text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                Descargar CV
                <ArrowRight size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 md:py-32 px-6 bg-[#0d0d14]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center space-y-4 mb-16"
          >
            <SectionLabel>Proyectos destacados</SectionLabel>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight">
              Trabajo que habla por sí solo
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto leading-relaxed text-pretty">
              Una selección de proyectos que demuestran mi capacidad para resolver problemas reales con tecnología moderna.
            </p>
          </motion.div>

          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial={shouldReduce ? undefined : "hidden"}
            whileInView={shouldReduce ? undefined : "visible"}
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-8"
          >
            {featuredProjects.map((project, i) => (
              <motion.article
                key={project.id}
                variants={shouldReduce ? undefined : fadeInUp}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-white/5 hover:border-violet-500/20 transition-all duration-500 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-12px_rgba(0,0,0,0.4)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(124,58,237,0.15)] group`}
              >
                {/* Image */}
                <div
                  className={`relative aspect-video lg:aspect-auto overflow-hidden ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 to-slate-900/60" />
                </div>

                {/* Content */}
                <div
                  className={`bg-[#0f0f18] p-8 md:p-10 flex flex-col justify-center space-y-5 ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-syne text-2xl md:text-3xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-pretty">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-4 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all duration-200 shadow-[0_0_16px_rgba(124,58,237,0.3)] hover:shadow-[0_0_24px_rgba(124,58,237,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        <ExternalLink size={14} />
                        Ver demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/30 text-white text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      >
                        <Github size={14} />
                        Código
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center space-y-4 mb-16"
          >
            <SectionLabel>Habilidades técnicas</SectionLabel>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight">
              Mi stack tecnológico
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto leading-relaxed text-pretty">
              Domino el ecosistema moderno de desarrollo web, desde el diseño hasta la infraestructura en producción.
            </p>
          </motion.div>

          {/* Tabs */}
          <motion.div {...motionProps(fadeIn)} className="flex justify-center mb-10">
            <div className="inline-flex bg-white/3 border border-white/5 rounded-xl p-1 gap-1">
              {(["frontend", "backend", "tools", "design"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    activeTab === tab
                      ? "bg-violet-600 text-white shadow-[0_0_16px_rgba(124,58,237,0.4)]"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab === "frontend"
                    ? "Frontend"
                    : tab === "backend"
                    ? "Backend"
                    : tab === "tools"
                    ? "DevOps"
                    : "Diseño"}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            key={activeTab}
            variants={shouldReduce ? undefined : staggerContainer}
            initial={shouldReduce ? undefined : "hidden"}
            animate={shouldReduce ? undefined : "visible"}
            className="max-w-2xl mx-auto space-y-5"
          >
            {filteredSkills.map((skill, i) => (
              <motion.div key={skill.name} variants={shouldReduce ? undefined : fadeInUp}>
                <SkillBar name={skill.name} level={skill.level} delay={i * 0.08} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────────────── */}
      <section id="experience" className="py-24 md:py-32 px-6 bg-[#0d0d14]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center space-y-4 mb-16"
          >
            <SectionLabel>Trayectoria profesional</SectionLabel>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight">
              Experiencia que suma
            </h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/40 via-violet-500/20 to-transparent hidden md:block" />

            <motion.div
              variants={shouldReduce ? undefined : staggerContainer}
              initial={shouldReduce ? undefined : "hidden"}
              whileInView={shouldReduce ? undefined : "visible"}
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-8"
            >
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  variants={shouldReduce ? undefined : fadeInLeft}
                  className="relative md:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 top-6 w-4 h-4 rounded-full bg-violet-600 border-2 border-[#0d0d14] shadow-[0_0_12px_rgba(124,58,237,0.6)] hidden md:block -translate-x-1/2" />

                  <div className="bg-[#0f0f18] border border-white/5 hover:border-violet-500/20 rounded-2xl p-6 md:p-8 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)]">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-syne text-lg font-bold text-white">{exp.role}</h3>
                        <p className="text-violet-400 text-sm font-medium">{exp.company}</p>
                      </div>
                      <span className="text-xs text-slate-500 bg-white/3 border border-white/5 px-3 py-1.5 rounded-full whitespace-nowrap self-start">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-slate-400">
                          <Check size={14} className="text-violet-400 mt-0.5 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...motionProps(fadeInUp)}
            className="text-center space-y-4 mb-16"
          >
            <SectionLabel>Testimonios</SectionLabel>
            <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight">
              Lo que dicen quienes trabajaron conmigo
            </h2>
          </motion.div>

          <motion.div
            variants={shouldReduce ? undefined : staggerContainer}
            initial={shouldReduce ? undefined : "hidden"}
            whileInView={shouldReduce ? undefined : "visible"}
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                variants={shouldReduce ? undefined : scaleIn}
                whileHover={shouldReduce ? {} : { y: -4 }}
                className={`bg-[#0f0f18] border border-white/5 hover:border-violet-500/20 rounded-2xl p-6 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] ${
                  i === 1 ? "md:mt-8" : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={12} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 text-pretty">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 bg-violet-900/40 shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 px-6 bg-[#0d0d14]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <motion.div {...motionProps(fadeInLeft)} className="space-y-6">
              <SectionLabel>Contacto</SectionLabel>
              <h2 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
                Hablemos de tu próximo proyecto
              </h2>
              <p className="text-slate-400 leading-relaxed text-pretty">
                Estoy disponible para proyectos freelance, posiciones full-time y colaboraciones. Si tienes una idea, cuéntamela.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  { icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
                  { icon: Github, label: "GitHub", value: "alejandrovega", href: BRAND.github },
                  { icon: Linkedin, label: "LinkedIn", value: "in/alejandrovega", href: BRAND.linkedin },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-violet-500/20 hover:bg-violet-500/5 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors duration-300 shrink-0">
                      <Icon size={18} className="text-violet-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                      <p className="text-sm text-white font-medium">{value}</p>
                    </div>
                    <ArrowRight size={14} className="text-slate-600 group-hover:text-violet-400 ml-auto transition-colors duration-200" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right: form */}
            <motion.div {...motionProps(fadeInRight)}>
              {formSent ? (
                <div className="bg-[#0f0f18] border border-violet-500/20 rounded-2xl p-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-violet-500/10 flex items-center justify-center mx-auto">
                    <Check size={28} className="text-violet-400" />
                  </div>
                  <h3 className="font-syne text-xl font-bold text-white">Mensaje enviado</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Gracias por escribir. Te responderé en menos de 24 horas.
                  </p>
                  <button
                    onClick={() => {
                      setFormSent(false);
                      setFormState({ name: "", email: "", message: "" });
                    }}
                    className="text-sm text-violet-400 hover:text-violet-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleFormSubmit}
                  className="bg-[#0f0f18] border border-white/5 rounded-2xl p-8 space-y-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_48px_-12px_rgba(0,0,0,0.4)]"
                >
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleFormChange}
                      placeholder="Tu nombre completo"
                      className="w-full bg-white/3 border border-white/8 hover:border-white/15 focus:border-violet-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:bg-violet-500/3"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleFormChange}
                      placeholder="tu@email.com"
                      className="w-full bg-white/3 border border-white/8 hover:border-white/15 focus:border-violet-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:bg-violet-500/3"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleFormChange}
                      placeholder="Cuéntame sobre tu proyecto, idea o consulta..."
                      className="w-full bg-white/3 border border-white/8 hover:border-white/15 focus:border-violet-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:bg-violet-500/3 resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={shouldReduce ? {} : { scale: 1.02 }}
                    whileTap={shouldReduce ? {} : { scale: 0.98 }}
                    className="w-full py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 shadow-[0_0_24px_rgba(124,58,237,0.4)] hover:shadow-[0_0_36px_rgba(124,58,237,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 flex items-center justify-center gap-2"
                  >
                    Enviar mensaje
                    <ArrowRight size={16} />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}