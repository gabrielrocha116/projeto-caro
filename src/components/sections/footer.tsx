import { BRAND, NAV_LINKS } from "@/constants/content";

export function Footer() {
  return (
    <footer className="border-t border-carbon bg-obsidian px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-6 md:flex-row">
        <span className="font-display text-xs tracking-[0.35em] text-bone/60">
          {BRAND.name}
        </span>

        <ul className="flex flex-wrap items-center justify-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-body text-[11px] uppercase tracking-[0.2em] text-bone/40 transition-colors hover:text-bone/80"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="font-mono text-[11px] tracking-wider text-bone/30">
          © {new Date().getFullYear()} {BRAND.name}
        </span>
      </div>
    </footer>
  );
}
