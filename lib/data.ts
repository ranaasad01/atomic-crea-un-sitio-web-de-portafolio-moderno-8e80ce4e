export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
};

export type Skill = {
  name: string;
  level: number;
  category: "frontend" | "backend" | "tools" | "design";
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
};

// ─── Brand constants ───────────────────────────────────────────────────────────
export const BRAND = {
  name: "Alejandro Vega",
  initials: "AV",
  tagline: "Desarrollador Full Stack",
  email: "hola@alejandrovega.dev",
  github: "https://github.com/alejandrovega",
  linkedin: "https://linkedin.com/in/alejandrovega",
  twitter: "https://twitter.com/alejandrovega",
  cvUrl: "/cv-alejandro-vega.pdf",
} as const;

// ─── Navigation (single source of truth) ──────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Sobre mí", href: "#about" },
  { label: "Proyectos", href: "#projects" },
  { label: "Habilidades", href: "#skills" },
  { label: "Experiencia", href: "#experience" },
  { label: "Contacto", href: "#contact" },
];

export const navCTA = {
  label: "Descargar CV",
  href: BRAND.cvUrl,
};