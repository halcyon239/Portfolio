import { motion } from "framer-motion";
import { BrainCircuit, Cpu } from "lucide-react";

import { Reveal, SectionHeading } from "./ui";

const team = [
  {
    name: "Satwik Karnam",
    initials: "SK",
    role: "Applied AI & Full Stack Engineer",
    focus: "Agentic Workflows & Backend Architecture",
    bio: "Designs multi-agent systems and the async, observable backends underneath them, built to stay fast and correct under real load. Talks to you directly, scopes honestly and ships what he commits to.",
    icon: BrainCircuit,
    gradient: "from-cyan to-electric",
    glow: "group-hover:shadow-cyan/20",
  },
  {
    name: "Nikhil Gajam",
    initials: "NG",
    role: "Applied AI & Full Stack Engineer",
    focus: "AI Integrations & Full-Stack Systems",
    bio: "Connects models, retrieval and product UI into polished end-to-end experiences, from the vector store all the way to the pixel. Owns features from first sketch to production.",
    icon: Cpu,
    gradient: "from-electric to-violet",
    glow: "group-hover:shadow-violet/20",
  },
];

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="The team" title={<>Two engineers. <span className="text-gradient">Uncompromising quality.</span></>} center>
          Two engineers who have made AI agents and full-stack systems their craft. We build with guardrails, security
          and quality baked in from day one, so what we ship is reliable, safe and ready for real-world use.
        </SectionHeading>

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 md:grid-cols-2">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`group glass h-full rounded-3xl p-7 shadow-2xl shadow-transparent transition-shadow duration-500 ${m.glow}`}
              >
                <div className="flex items-start justify-between">
                  <div className={`rounded-2xl bg-gradient-to-br p-px ${m.gradient}`}>
                    <div className="grid size-16 place-items-center rounded-[15px] bg-ink-2 font-display text-xl font-semibold text-white">
                      {m.initials}
                    </div>
                  </div>
                  <m.icon className="size-5 text-slate-500 transition-colors group-hover:text-white" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{m.name}</h3>
                <p className={`mt-1 bg-gradient-to-r bg-clip-text text-sm font-medium text-transparent ${m.gradient}`}>
                  {m.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{m.bio}</p>
                <div className="mt-6 border-t border-white/5 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">Focus</p>
                  <p className="mt-1 text-sm text-slate-200">{m.focus}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
