import { motion } from "framer-motion";
import { ArrowRight, Bot, Check, Code2, Compass, LoaderCircle, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { brand } from "../data/site";
import { LogoMark } from "./Logo";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const stats = [
  { value: "3", label: "Senior specialists" },
  { value: "1", label: "Dedicated Product Owner" },
  { value: "30d", label: "Free production support" },
  { value: "Ex-ADP", label: "Enterprise-tested" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Glowing gradient mesh */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-40 left-[10%] h-[520px] w-[520px] animate-drift rounded-full bg-violet/25 blur-[120px]" />
        <div className="absolute top-10 right-[5%] h-[460px] w-[460px] animate-drift-slow rounded-full bg-cyan/20 blur-[120px]" />
        <div className="absolute top-[45%] left-[40%] h-[380px] w-[380px] animate-drift rounded-full bg-electric/20 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.span {...fade(0.05)} className="eyebrow">
            <Sparkles className="size-3.5" /> Independent AI &amp; engineering studio
          </motion.span>

          <motion.h1
            {...fade(0.15)}
            className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
          >
            We build <span className="text-gradient animate-shimmer">autonomous AI agents</span> &amp; scalable web
            systems.
          </motion.h1>

          <motion.p {...fade(0.28)} className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-slate-400">
            A Product Owner and two ex-ADP engineers, working as one unit. You get enterprise-grade engineering, a single
            accountable point of contact, and software that serves your business goals, not just the ticket.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan via-electric to-violet px-6 py-3.5 font-medium text-white shadow-[0_0_40px_-8px] shadow-violet/60 transition hover:shadow-[0_0_60px_-6px] hover:shadow-cyan/70"
            >
              View Our Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-medium text-white transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              Let&apos;s Talk
            </a>
          </motion.div>

          <motion.dl {...fade(0.55)} className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-l border-white/10 pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-white">{s.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-slate-500">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

const team = [
  { initials: "BC", ring: "from-amber-300 to-orange-500" },
  { initials: "SK", ring: "from-cyan to-electric" },
  { initials: "NG", ring: "from-electric to-violet" },
];

const steps = [
  { icon: Compass, title: "Plan & scope", detail: "Goals & roadmap", owner: "Product Owner", color: "text-amber-300" },
  { icon: Bot, title: "Build the AI", detail: "Agents & GraphRAG", owner: "AI Engineers", color: "text-cyan" },
  { icon: Code2, title: "Ship the product", detail: "Next.js · FastAPI · Postgres", owner: "AI Engineers", color: "text-violet" },
];

const STEP_MS = 1800;

/** "How a project runs with us": the team on top, then each delivery step and who owns it. */
function HeroVisual() {
  // 0..steps.length: index of the step in progress; steps.length = all done, then loop.
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % (steps.length + 1)), active === steps.length ? STEP_MS * 1.6 : STEP_MS);
    return () => clearTimeout(t);
  }, [active]);

  const allDone = active === steps.length;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan/20 via-electric/10 to-violet/25 blur-2xl" />
      <div className="glass rounded-3xl p-5 sm:p-6">
        <p className="font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">How your project runs</p>

        {/* The team */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <LogoMark className="size-10 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-display font-semibold text-white">{brand.name}</p>
            <p className="truncate text-xs text-slate-400">1 Product Owner + 2 AI engineers</p>
          </div>
          <div className="flex -space-x-2" aria-hidden="true">
            {team.map((m) => (
              <span key={m.initials} className={`rounded-full bg-gradient-to-br p-px ${m.ring}`}>
                <span className="grid size-8 place-items-center rounded-full bg-ink-2 text-[10px] font-semibold text-white">
                  {m.initials}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Delivery steps */}
        <ol className="relative mt-4 space-y-2.5">
          {steps.map((s, i) => {
            const state = i < active ? "done" : i === active ? "active" : "queued";
            return (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.15, duration: 0.6 }}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 transition-colors duration-500 ${
                  state === "active" ? "border-cyan/30 bg-cyan/[0.06]" : "border-white/5 bg-ink-2/70"
                }`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                  <s.icon className={`size-[18px] ${s.color}`} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-white">
                    <span className="mr-1.5 font-mono text-xs text-slate-500">0{i + 1}</span>
                    {s.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {s.owner} · {s.detail}
                  </p>
                </div>
                <StepStatus state={state} />
              </motion.li>
            );
          })}
        </ol>

        <div
          className={`mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition-colors duration-500 ${
            allDone ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200" : "border-emerald-400/20 bg-emerald-400/5 text-emerald-300"
          }`}
        >
          <ShieldCheck className="size-4 shrink-0" />
          {allDone ? "Delivered. 30 days of free support starts now." : "Then: 30 days of free production support"}
        </div>
      </div>
    </motion.div>
  );
}

function StepStatus({ state }: { state: "done" | "active" | "queued" }) {
  if (state === "done")
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
        <Check className="size-3" /> Done
      </span>
    );
  if (state === "active")
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cyan/10 px-2 py-0.5 text-[10px] font-medium text-cyan">
        <LoaderCircle className="size-3 animate-spin" /> In progress
      </span>
    );
  return <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-500">Up next</span>;
}
