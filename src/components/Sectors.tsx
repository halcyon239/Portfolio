import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building,
  Briefcase,
  Calculator,
  Factory,
  GraduationCap,
  HardHat,
  Hospital,
  PawPrint,
  Scale,
  UserRoundSearch,
  Utensils,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { Reveal, SectionHeading } from "./ui";

type Sector = {
  id: string;
  name: string;
  icon: LucideIcon;
  manual: string[];
  systems: string[];
};

const sectors: Sector[] = [
  {
    id: "healthcare",
    name: "Hospitals & Clinics",
    icon: Hospital,
    manual: ["Front desk juggling calls, WhatsApp and walk-ins for appointments", "Chasing no-shows and follow-ups by hand", "Re-typing patient details across billing and records"],
    systems: ["AI appointment agent that books, reschedules and reminds", "Automated follow-up and recall workflows", "Intake forms that flow straight into your records and billing"],
  },
  {
    id: "construction",
    name: "Construction",
    icon: HardHat,
    manual: ["Site updates scattered across WhatsApp groups and notebooks", "Material and vendor tracking in spreadsheets", "Manual progress and payment reports for clients"],
    systems: ["Site-update capture that turns photos and voice notes into daily logs", "Procurement and stock tracker with low-stock alerts", "Auto-generated progress and billing reports"],
  },
  {
    id: "pets",
    name: "Pet Shops & Vets",
    icon: PawPrint,
    manual: ["Vaccination and checkup dates tracked in a diary", "Repeat-purchase reminders done from memory", "Stock and expiry checks by eye"],
    systems: ["Pet profiles with automatic vaccination and checkup reminders", "Repeat-order nudges over WhatsApp", "Inventory with expiry alerts and reorder suggestions"],
  },
  {
    id: "legal",
    name: "Law Firms",
    icon: Scale,
    manual: ["Hours spent searching old case files and precedents", "Drafting the same notices and agreements again and again", "Tracking hearing dates and deadlines across calendars"],
    systems: ["Private document search that answers questions with citations", "Template-driven drafting with human review", "Hearing and deadline tracker with automatic alerts"],
  },
  {
    id: "realestate",
    name: "Real Estate",
    icon: Building,
    manual: ["Leads from portals and ads copied into sheets by hand", "Slow follow-up while leads go cold", "Manually matching buyers to listings"],
    systems: ["Lead capture and instant AI first response", "Automated follow-up sequences and site-visit scheduling", "Smart buyer-to-listing matching and shortlists"],
  },
  {
    id: "restaurants",
    name: "Restaurants",
    icon: Utensils,
    manual: ["Orders and reservations taken over calls and chat", "Stock counted and reordered by gut feel", "Daily sales reconciled across apps by hand"],
    systems: ["Order and table-booking assistant on WhatsApp", "Inventory forecasting tied to your sales", "One dashboard that merges every channel's sales"],
  },
  {
    id: "accounting",
    name: "CA & Accounting",
    icon: Calculator,
    manual: ["Chasing clients for documents month after month", "Typing invoices and bank statements into software", "Tracking GST and filing deadlines for every client"],
    systems: ["Document collection bot with automatic reminders", "Invoice and statement extraction straight into your books", "Compliance calendar with per-client deadline alerts"],
  },
  {
    id: "edtech",
    name: "Coaching & EdTech",
    icon: GraduationCap,
    manual: ["Fee reminders and attendance tracked manually", "Doubt-solving that depends on a few teachers", "Progress reports built by hand for parents"],
    systems: ["Fee, attendance and reminder automation", "AI doubt-solving assistant trained on your material", "Auto-generated student progress reports"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    manual: ["Production and downtime logged on paper or Excel", "Quality checks recorded and reconciled after the fact", "Purchase and dispatch coordination over calls"],
    systems: ["Shop-floor logging with live production dashboards", "Quality and defect tracking with trend alerts", "Automated purchase and dispatch workflows"],
  },
  {
    id: "hr",
    name: "HR & Staffing",
    icon: UserRoundSearch,
    manual: ["Reading hundreds of resumes one by one", "Scheduling interviews through endless back-and-forth", "Onboarding paperwork chased manually"],
    systems: ["Resume screening and ranking against your role", "Automated interview scheduling and candidate updates", "Digital onboarding with document collection"],
  },
];

export function Sectors() {
  const [activeId, setActiveId] = useState(sectors[0].id);
  const active = sectors.find((s) => s.id === activeId) ?? sectors[0];

  return (
    <section id="sectors" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading eyebrow="Sectors" title={<>Automation built for <span className="text-gradient">your sector.</span></>}>
          Pick an industry to see the manual work we kill and the systems we put in its place.
        </SectionHeading>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">
          <Reveal>
            <div role="tablist" aria-label="Sectors" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {sectors.map((s) => {
                const selected = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="sector-panel"
                    onClick={() => setActiveId(s.id)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                      selected
                        ? "border-white/25 bg-white/10 text-white"
                        : "border-white/5 bg-white/[0.02] text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <s.icon className={`size-4 shrink-0 ${selected ? "text-cyan" : "text-slate-500"}`} />
                    {s.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="sector-panel" role="tabpanel" className="glass h-full rounded-3xl p-7 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
                      <active.icon className="size-6 text-cyan" />
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-white">{active.name}</h3>
                  </div>

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">
                        <Briefcase className="size-3.5" /> The manual work
                      </p>
                      <ul className="mt-4 space-y-3">
                        {active.manual.map((m) => (
                          <li key={m} className="flex gap-2.5 text-sm text-slate-400">
                            <X className="mt-0.5 size-4 shrink-0 text-rose-400" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">
                        <Zap className="size-3.5" /> What we put in its place
                      </p>
                      <ul className="mt-4 space-y-3">
                        {active.systems.map((m) => (
                          <li key={m} className="flex gap-2.5 text-sm text-slate-200">
                            <ArrowRight className="mt-0.5 size-4 shrink-0 text-cyan" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-cyan"
                  >
                    Talk to us about {active.name} <ArrowRight className="size-4" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
