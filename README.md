# Autonomi Labs: agency portfolio

Single-page portfolio built with React 19, Tailwind CSS v4, Framer Motion and Lucide React (Vite).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where things live

- `src/data/site.ts`: brand name and **all contact details (placeholders)**. Change them here once the name is final.
- `src/components/`: one file per section (Navbar, Hero, Services, WhyUs, Work, Team, Contact, Footer).
- `src/components/Logo.tsx` + `public/favicon.svg`: the logo mark (three nodes converging on one outcome).
- `public/macrochain/*.webp`: frames captured from MacroChain running locally on its demo fixtures, played as an
  auto-advancing "clip" in the Work section.

The contact form has no backend yet. It opens the visitor's mail client with the message pre-filled. To post to a
service such as Formspree or Resend instead, swap the handler in `Contact.tsx`.
