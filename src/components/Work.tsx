import { AnimatePresence, motion } from "framer-motion";
import { FlaskConical, GitBranch, Network, Pause, Play, Plus, ScrollText, Sparkles, Workflow } from "lucide-react";
import { useEffect, useState } from "react";

import { Reveal, SectionHeading } from "./ui";

const FRAME_MS = 3800;

// Captured from the MacroChain app running locally on its demo fixtures.
const frames = [
  {
    src: "/macrochain/landing.webp",
    title: "See the shockwave before the market does",
    caption: "The product's landing page: one macro catalyst, mapped across 1st-, 2nd- and 3rd-order stocks.",
    fit: "object-cover",
  },
  {
    src: "/macrochain/contagion-graph.webp",
    title: "Contagion graph",
    caption: "A Taiwan earthquake scenario spreads across 32 linked companies, scored by a deterministic contagion engine.",
    fit: "object-cover",
  },
  {
    src: "/macrochain/impact-paths.webp",
    title: "Explainable impact paths",
    caption: "Click any stock to see its Contagion Impact Score and the exact supply-chain paths that put it in the blast radius.",
    fit: "object-cover",
  },
  {
    src: "/macrochain/war-room.webp",
    title: "LangGraph War Room",
    caption: "Scout, critic and citation-guard agents write a trade brief in which every claim links back to a filing.",
    fit: "object-contain",
  },
];

const highlights = [
  { icon: ScrollText, text: "Supply-chain triplet extraction from SEC 10-K filings" },
  { icon: Network, text: "GraphRAG contagion mapping across 1st, 2nd and 3rd-order stocks" },
  { icon: Workflow, text: "LangGraph multi-agent War Room with adversarial critic & citation guard" },
  { icon: GitBranch, text: "Deterministic scoring: LLMs never do the math, every claim is cited" },
];

const tags = ["GraphRAG", "LangGraph", "AI Agents", "Fintech"];

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="Featured work" title={<>Shipped, not <span className="text-gradient">slideware.</span></>}>
          A look inside a production-grade agentic system we designed and built from the first commit.
        </SectionHeading>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <Reveal>
            <MacroChainCard />
          </Reveal>
          <Reveal delay={0.15}>
            <BrewingCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MacroChainCard() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % frames.length), FRAME_MS);
    return () => clearTimeout(t);
  }, [i, playing]);

  const frame = frames[i];

  return (
    <motion.article
      whileHover={{ scale: 1.012 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      className="group relative rounded-3xl"
      onMouseEnter={() => setPlaying(false)}
      onMouseLeave={() => setPlaying(true)}
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-px rounded-3xl bg-gradient-to-br from-cyan/50 via-electric/20 to-violet/50 opacity-40 blur-md transition-opacity duration-500 group-hover:opacity-90"
      />

      <div className="glass relative overflow-hidden rounded-3xl bg-ink-2/80">
        {/* Browser-chrome "clip" */}
        <div className="border-b border-white/10 p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-400/70" />
              <span className="size-2.5 rounded-full bg-amber-300/70" />
              <span className="size-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <div className="flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-center font-mono text-[11px] text-slate-500">
              macrochain · {frame.title.toLowerCase()}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="rounded-md p-1 text-slate-400 hover:bg-white/5 hover:text-white"
              aria-label={playing ? "Pause showcase" : "Play showcase"}
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          </div>
        </div>

        <div className="relative aspect-[2.15/1] overflow-hidden bg-[#0b0c10]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={frame.src}
              src={frame.src}
              alt={`MacroChain: ${frame.title}. ${frame.caption}`}
              className={`absolute inset-0 size-full ${frame.fit}`}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.7 }, scale: { duration: FRAME_MS / 1000 + 0.7, ease: "linear" } }}
              loading="lazy"
              decoding="async"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2 to-transparent" />
          <span className="absolute bottom-3 left-3 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur">
            <span className="size-1.5 animate-pulse rounded-full bg-rose-400" /> LIVE CAPTURE
          </span>
        </div>

        {/* Progress segments */}
        <div className="flex gap-1.5 px-5 pt-4 sm:px-7" role="tablist" aria-label="Showcase frames">
          {frames.map((f, n) => (
            <button
              key={f.src}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={f.title}
              onClick={() => setI(n)}
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10"
            >
              {n < i && <span className="absolute inset-0 bg-white/40" />}
              {n === i && (
                <motion.span
                  key={`${i}-${playing}`}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan to-violet"
                  initial={{ width: playing ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: playing ? FRAME_MS / 1000 : 0, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={frame.caption}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="min-h-10 px-5 pt-3 text-sm text-slate-400 sm:px-7"
          >
            <span className="font-medium text-slate-200">{frame.title}.</span> {frame.caption}
          </motion.p>
        </AnimatePresence>

        {/* Details */}
        <div className="grid gap-8 p-5 pt-6 sm:p-7 md:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-3xl font-semibold text-white">MacroChain</h3>
              <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2 py-0.5 font-mono text-[10px] text-cyan">
                AI · FINTECH
              </span>
            </div>
            <p className="mt-3 leading-relaxed text-slate-400">
              An advanced stock-trading intelligence platform incorporating supply-chain triplet extraction from SEC
              10-K filings, GraphRAG contagion mapping and LangGraph multi-agent workflows. It turns one breaking macro
              catalyst into cited 2nd- and 3rd-order trade ideas.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-gradient-to-r from-cyan/10 to-violet/10 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <ul className="space-y-3">
            {highlights.map((h) => (
              <li key={h.text} className="flex gap-3 text-sm text-slate-300">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5">
                  <h.icon className="size-4 text-cyan" />
                </span>
                <span className="pt-1.5">{h.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-white/5 px-5 py-3 font-mono text-[10px] text-slate-600 sm:px-7">
          Next.js 15 · FastAPI · Neo4j · Qdrant · Supabase · LiteLLM. Screens show demo fixtures, not live market data.
        </p>
      </div>
    </motion.article>
  );
}

function BrewingCard() {
  return (
    <div className="relative flex h-full min-h-80 flex-col items-center justify-center overflow-hidden rounded-3xl border border-dashed border-white/15 bg-white/[0.015] p-8 text-center">
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-60" />
      <motion.div
        className="relative grid size-16 place-items-center rounded-2xl border border-white/10 bg-white/5"
        animate={{ rotate: [0, -6, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <FlaskConical className="size-7 text-violet" />
        <motion.span
          className="absolute -top-1 -right-1"
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="size-4 text-cyan" />
        </motion.span>
      </motion.div>
      <h3 className="relative mt-6 font-display text-xl font-semibold text-white">More projects brewing</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
        New agentic builds are in the lab right now. Yours could be the next case study here.
      </p>
      <a
        href="#contact"
        className="relative mt-6 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan/40 hover:bg-cyan/10"
      >
        <Plus className="size-4" /> Start a project
      </a>
    </div>
  );
}
