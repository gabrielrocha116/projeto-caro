import type { GalleryItem, NavLink, PerformanceStat } from "@/types";

/**
 * Brand identity lives here and nowhere else. Rename the marque by
 * changing this single constant — nothing downstream hardcodes "AURIGA".
 */
export const BRAND = {
  name: "AURIGA",
  monogram: "A",
  tagline: "Nascido para a velocidade",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Performance", href: "#performance" },
  { label: "Design", href: "#design" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

export const HERO_COPY = {
  eyebrow: "Edição Ultra-Limitada",
  headline: "NASCIDO PARA\nA VELOCIDADE",
  scrollHint: "Role para revelar",
};

export const PERFORMANCE_STATS: PerformanceStat[] = [
  { id: "speed", label: "Velocidade Máxima", value: "352", unit: "km/h" },
  { id: "power", label: "Potência", value: "816", unit: "cv" },
  { id: "torque", label: "Torque", value: "730", unit: "N·m" },
  { id: "aero", label: "Aerodinâmica", value: "0.279", unit: "Cx" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "exterior",
    title: "Exterior",
    caption: "Cada superfície esculpida pelo vento.",
    hue: 355,
  },
  {
    id: "interior",
    title: "Interior",
    caption: "Fibra de carbono encontra couro Nappa.",
    hue: 220,
  },
  {
    id: "motor",
    title: "Motor",
    caption: "Engenharia italiana, som inconfundível.",
    hue: 40,
  },
  {
    id: "detalhes",
    title: "Detalhes",
    caption: "A precisão vive nos milímetros.",
    hue: 0,
  },
];

export const CTA_COPY = {
  headline: "EXPERIMENTE O\nEXTRAORDINÁRIO",
  button: "Explorar",
};

export const SEO = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description:
    "Uma experiência cinematográfica dedicada ao universo dos supercarros italianos: velocidade, luxo e engenharia em cada pixel.",
};
