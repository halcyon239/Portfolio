import { motion } from "framer-motion";
import {
  Building2,
  CalendarCheck,
  Code2,
  LifeBuoy,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Target,
  UserRoundCheck,
} from "lucide-react";

import { Reveal, SectionHeading } from "./ui";

const poBenefits = [
  { icon: MessagesSquare, title: "Clear communication", text: "One accountable point of contact, weekly demos and plain-English updates." },
  { icon: CalendarCheck, title: "Strict timelines", text: "Scoped milestones, tracked risks and no silent slips." },
  { icon: Target, title: "Business-aligned output", text: "Features are judged by the outcome you need, not by whether they match the ticket word for word." },
];

const comparison = [
  ["Who manages the project?", "You do, on top of your day job", "Our dedicated Product Owner"],
  ["Requirements", "Built exactly as typed", "Questioned, refined & tied to goals"],
  ["Developer focus", "Split between code and client calls", "100% on engineering"],
  ["After launch", "Invoice sent, chat goes quiet", "30 days of free production support"],
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative scroll-mt-24 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-[500px] max-w-4xl rounded-full bg-violet/10 blur-[140px]" />

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Why Trivium"
          title={
            <>
              Enterprise quality, <span className="text-gradient">startup agility.</span>
            </>
          }
        >
          We don&apos;t just write code; we translate your business goals into technical reality with dedicated product
          ownership.
        </SectionHeading>

        {/* PO + Devs visual block */}
        <Reveal className="mt-14">
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
              <TrioDiagram />

              <div>
                <p className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase">The unfair advantage</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  A dedicated Product Owner on every engagement.
                </h3>
                <p className="mt-4 leading-relaxed text-slate-400">
                  Most freelance dev shops leave you to manage the project yourself. With us, a Product Owner turns your
                  goals into a roadmap, guards the timeline and checks every deliverable against what your business
                  needs. That leaves our engineers free to spend their time on the code.
                </p>

                <ul className="mt-7 space-y-4">
                  {poBenefits.map((b) => (
                    <li key={b.title} className="flex gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                        <b.icon className="size-5 text-cyan" />
                      </span>
                      <div>
                        <p className="font-medium text-white">{b.title}</p>
                        <p className="text-sm text-slate-400">{b.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* Comparison */}
          <Reveal delay={0.05}>
            <div className="glass h-full overflow-hidden rounded-3xl">
              <div className="grid grid-cols-2 gap-3 border-b border-white/10 bg-white/[0.02] px-5 py-4 font-mono text-[11px] tracking-wider text-slate-500 uppercase sm:grid-cols-[1.1fr_1fr_1fr] sm:px-7">
                <span className="hidden sm:block" />
                <span>Typical freelancer</span>
                <span className="text-cyan">Trivium Labs</span>
              </div>
              <dl>
                {comparison.map(([q, them, us]) => (
                  <div
                    key={q}
                    className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-b border-white/5 px-5 py-4 text-sm last:border-0 sm:grid-cols-[1.1fr_1fr_1fr] sm:px-7"
                  >
                    <dt className="col-span-2 font-medium text-slate-300 sm:col-span-1">{q}</dt>
                    <dd className="text-slate-500 line-through decoration-rose-500/40">{them}</dd>
                    <dd className="text-white">{us}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Guarantee */}
          <Reveal delay={0.15}>
            <motion.div
              whileHover={{ scale: 1.015 }}
              className="relative h-full overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 via-cyan/5 to-transparent p-7 backdrop-blur-xl sm:p-9"
            >
              <LifeBuoy aria-hidden="true" className="absolute -right-10 -bottom-10 size-56 text-emerald-400/5" />
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] tracking-wider text-emerald-300 uppercase">
                <ShieldCheck className="size-3.5" /> Our guarantee
              </span>
              <p className="mt-6 font-display text-6xl font-semibold text-white">
                1<span className="text-emerald-300"> month</span>
              </p>
              <p className="mt-1 font-display text-xl text-white">of free production support</p>
              <p className="mt-4 leading-relaxed text-slate-400">
                After delivery, we stay on call for 30 days to fix bugs, tune performance and help your team take over.
                Handoffs happen with zero downtime, and we don&apos;t disappear the day the invoice clears.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-emerald-200/80">
                {["Bug fixes", "Monitoring", "Knowledge transfer", "Zero-downtime handoff"].map((t) => (
                  <span key={t} className="rounded-full border border-emerald-400/20 px-3 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* Enterprise pedigree */}
        <Reveal delay={0.1} className="mt-6">
          <div className="glass flex flex-col items-start gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-electric/30 to-violet/30">
              <Building2 className="size-6 text-white" />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg font-semibold text-white">Enterprise-tested engineering</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Our engineers are former ADP enterprise engineers with 3 years of experience building
                systems where reliability, security and code review are non-negotiable. We bring that discipline to
                every engagement without the enterprise overhead.
              </p>
            </div>
            <div className="flex gap-6 text-center">
              {[
                ["3 yrs", "Enterprise"],
                ["100%", "Code-reviewed"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl font-semibold text-white">{v}</p>
                  <p className="text-xs text-slate-500">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** PO at the apex, two engineers below, all flowing into the client's outcome. */
function TrioDiagram() {
  const node = "flex flex-col border border-white/10 bg-ink-2 shadow-lg shadow-black/40 items-center gap-2 rounded-2xl px-4 py-4 text-center";
  return (
    <div className="relative mx-auto w-full max-w-sm py-4">
      <svg aria-hidden="true" viewBox="0 0 300 260" className="absolute inset-0 size-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="trio-line" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#22d3ee" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {["M150 60 L60 150", "M150 60 L240 150", "M60 150 L150 225", "M240 150 L150 225", "M60 150 L240 150"].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="url(#trio-line)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.7 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 + i * 0.12 }}
          />
        ))}
      </svg>

      <div className="relative grid grid-cols-2 gap-x-6 gap-y-8">
        <div className="col-span-2 flex justify-center">
          <div className={`${node} border-amber-300/30 shadow-[0_0_40px_-12px] shadow-amber-300/50`}>
            <UserRoundCheck className="size-6 text-amber-300" />
            <span className="text-sm font-medium text-white">Product Owner</span>
            <span className="text-[11px] text-slate-500">Strategy · scope · QA</span>
          </div>
        </div>
        <div className={node}>
          <Code2 className="size-6 text-cyan" />
          <span className="text-sm font-medium text-white">AI / Full-Stack</span>
          <span className="text-[11px] text-slate-500">Engineer</span>
        </div>
        <div className={node}>
          <Code2 className="size-6 text-violet" />
          <span className="text-sm font-medium text-white">AI / Full-Stack</span>
          <span className="text-[11px] text-slate-500">Engineer</span>
        </div>
        <div className="col-span-2 flex justify-center">
          <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan via-electric to-violet px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_40px_-8px] shadow-violet/70">
            <Rocket className="size-4" /> Your outcome
          </div>
        </div>
      </div>
    </div>
  );
}
