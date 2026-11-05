import { motion } from "framer-motion";
import { BrainCircuit, Code2, Compass, Cpu, Database, Layers } from "lucide-react";

import { Reveal, SectionHeading } from "./ui";

const team = [
  {
    name: "Bharath Chidire",
    initials: "BC",
    role: "Product Owner",
    focus: "Product Strategy & Client Success",
    bio: "Your single point of contact. Turns business goals into roadmaps, keeps delivery on schedule and makes sure what ships is what you actually need.",
    icon: Compass,
    gradient: "from-amber-300 to-orange-500",
    glow: "group-hover:shadow-amber-400/20",
  },
  {
    name: "Satwik Karnam",
    initials: "SK",
    role: "Applied AI & Full Stack Engineer",
    focus: "Agentic Workflows & Backend Architecture",
    bio: "Designs multi-agent systems and the async, observable backends underneath them, built to stay fast and correct under real load.",
    icon: BrainCircuit,
    gradient: "from-cyan to-electric",
    glow: "group-hover:shadow-cyan/20",
  },
  {
    name: "Nikhil Gajam",
    initials: "NG",
    role: "Applied AI & Full Stack Engineer",
    focus: "AI Integrations & Full-Stack Systems",
    bio: "Connects models, retrieval and product UI into polished end-to-end experiences, from the vector store all the way to the pixel.",
    icon: Cpu,
    gradient: "from-electric to-violet",
    glow: "group-hover:shadow-violet/20",
  },
  {
    name: "Aditya Varma",
    initials: "AV",
    role: "Full Stack Developer",
    focus: "Web Apps & API Design",
    bio: "Builds clean, maintainable features across the stack, from database schema to the screen your customers actually use.",
    icon: Layers,
    gradient: "from-emerald-300 to-cyan",
    glow: "group-hover:shadow-emerald-300/20",
  },
  {
    name: "Sai Kiran Reddy",
    initials: "SR",
    role: "Backend Developer",
    focus: "Automation & Data Pipelines",
    bio: "Wires up integrations, queues and databases so your automations run reliably in the background without anyone babysitting them.",
    icon: Database,
    gradient: "from-sky-300 to-electric",
    glow: "group-hover:shadow-sky-300/20",
  },
  {
    name: "Praneeth Kumar",
    initials: "PK",
    role: "Frontend Developer",
    focus: "Dashboards & User Experience",
    bio: "Turns complex workflows into simple, fast interfaces that your team picks up on day one without a manual.",
    icon: Code2,
    gradient: "from-fuchsia-300 to-violet",
    glow: "group-hover:shadow-fuchsia-300/20",
  },
];

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="The team" title={<>Six people. <span className="text-gradient">Zero hand-offs.</span></>} center>
          The people you meet on the first call are the people who build your product. We don&apos;t subcontract and
          there&apos;s no bait-and-switch.
        </SectionHeading>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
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
