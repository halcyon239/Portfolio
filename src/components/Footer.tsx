import { brand, contact, navLinks } from "../data/site";
import { InstagramIcon, WhatsAppIcon, XIcon } from "./BrandIcons";
import { Logo } from "./Logo";

const socials = [
  { label: "Twitter / X", href: contact.twitter, icon: <XIcon className="size-4" /> },
  { label: "Instagram", href: contact.instagram, icon: <InstagramIcon className="size-4" /> },
  { label: "WhatsApp", href: `https://wa.me/${contact.phoneE164.replace("+", "")}`, icon: <WhatsAppIcon className="size-4" /> },
];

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
        <ul className="flex gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan/40 hover:text-white"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="pb-8 text-center text-xs text-slate-600">
        © {YEAR} {brand.name}. Built by two engineers, shipped with a support guarantee.
      </p>
    </footer>
  );
}
