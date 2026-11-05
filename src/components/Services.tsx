import { motion } from "framer-motion";
import { BrainCircuit, Check, Layers } from "lucide-react";

import { Reveal, SectionHeading } from "./ui";

const services = [
  {
    icon: BrainCircuit,
    title: "AI Agentic Development",
    blurb:
      "Agents that reason, use tools and finish real work, with the guardrails, evaluations and observability production needs. Not demo-ware.",
    points: [
      "LangGraph multi-agent workflows & supervisors",
      "LangChain tool-calling & structured outputs",
      "Hybrid RAG & GraphRAG architectures",
      "Vision-language model (VLM) integrations",
      "Vector databases: Qdrant, pgvector, Pinecone",
      "Evals, citation guards & cost-aware LLM routing",
    ],
    stack: ["LangGraph", "LangChain", "GraphRAG", "VLMs", "Qdrant", "Neo4j"],
    accent: "from-cyan/30 to-electric/10",
    ring: "group-hover:shadow-cyan/25",
    iconColor: "text-cyan",
  },
  {
    icon: Layers,
    title: "Full-Stack Engineering",
    blurb:
      "Fast, accessible product surfaces on top of async backends that hold up under load. Built to be maintained by whoever comes after us.",
    points: [
      "Next.js & React frontends, App Router, SSR/ISR",
      "Async Python microservices with FastAPI & Flask",
      "Robust PostgreSQL schemas, migrations & indexing",
      "Auth, realtime, queues, caching & rate limiting",
      "CI/CD, containerised deploys & monitoring",
      "Clean, typed, documented codebases you own",
    ],
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "Flask", "PostgreSQL"],
    accent: "from-violet/30 to-electric/10",
    ring: "group-hover:shadow-violet/25",
    iconColor: "text-violet",
  },
];

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="What we build" title={<>Two disciplines. <span className="text-gradient">One team.</span></>}>
          Most AI projects stall between a promising prototype and a dependable product. We work across that whole gap,
          from agent design to the database underneath it.
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`group glass relative h-full overflow-hidden rounded-3xl p-7 shadow-2xl shadow-transparent transition-shadow duration-500 sm:p-9 ${s.ring}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute -top-24 -right-24 size-64 rounded-full bg-gradient-to-br ${s.accent} opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div className="relative">
                  <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <s.icon className={`size-6 ${s.iconColor}`} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{s.blurb}</p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-slate-300">
                        <Check className={`mt-0.5 size-4 shrink-0 ${s.iconColor}`} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2 border-t border-white/5 pt-6">
                    {s.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
