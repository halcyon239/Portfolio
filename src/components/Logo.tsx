import { brand } from "../data/site";

/** Three nodes (2 engineers + the client) converging on one point: the client's outcome. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tl-g" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="#0a0c14" stroke="rgb(255 255 255 / 0.1)" />
      <path d="M16 6 L26 23 H6 Z" stroke="url(#tl-g)" strokeWidth="1.4" strokeLinejoin="round" opacity=".45" />
      <path d="M16 6 V16 M26 23 L16 16 M6 23 L16 16" stroke="url(#tl-g)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="6" r="2.6" fill="#22d3ee" />
      <circle cx="26" cy="23" r="2.6" fill="#8b5cf6" />
      <circle cx="6" cy="23" r="2.6" fill="#3b82f6" />
      <circle cx="16" cy="16" r="2.2" fill="#fff" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight text-white">
        {brand.short}
        <span className="text-gradient"> Labs</span>
      </span>
    </span>
  );
}
