/**
 * Design tokens.
 *
 * These values are duplicated (as hex strings here, as CSS custom
 * properties in `globals.css`) on purpose: Tailwind classes need the CSS
 * variables, but Three.js materials need real `THREE.Color`-compatible
 * hex values at the JS level. Keeping both in sync starts here.
 */
export const COLORS = {
  obsidian: "#0a0a0b", // primary background
  graphite: "#1c1d21", // elevated surfaces
  carbon: "#2a2c31", // borders, dividers, card fills
  bone: "#f5f3ef", // primary text on dark
  corsa: "#c8152e", // signal red accent — heritage racing red, not brand-specific
  corsaDeep: "#7a0f1d", // shadow/pressed state of the red
  gold: "#b8a06a", // extremely restrained accent, per brief
  hour: "#1b2a4a", // "blue hour" — ambient/rim light + gradients
  hourLight: "#3a5a8c",
} as const;

export const FONTS = {
  display: "var(--font-display)",
  body: "var(--font-body)",
  mono: "var(--font-mono)",
} as const;

export const EASE = {
  cinematic: [0.16, 1, 0.3, 1] as const, // expo-out, used across GSAP + Framer Motion
  soft: [0.22, 1, 0.36, 1] as const,
};
