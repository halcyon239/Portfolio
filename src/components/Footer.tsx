import { brand, contact, navLinks } from "../data/site";
import { Logo } from "./Logo";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="text-sm text-slate-500">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-white">
                {contact.email}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="pb-8 text-center text-xs text-slate-600">
        © {YEAR} {brand.name}. Crafted with care, shipped with a support guarantee.
      </p>
    </footer>
  );
}
