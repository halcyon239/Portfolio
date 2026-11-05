import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, MessageSquareText } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { brand, contact } from "../data/site";
import { InstagramIcon, WhatsAppIcon, XIcon } from "./BrandIcons";
import { Reveal } from "./ui";

const socials: { label: string; handle: string; href: string; icon: ReactNode; external?: boolean }[] = [
  { label: "Twitter / X", handle: contact.twitterHandle, href: contact.twitter, icon: <XIcon className="size-5" />, external: true },
  { label: "Instagram", handle: contact.instagramHandle, href: contact.instagram, icon: <InstagramIcon className="size-5" />, external: true },
  {
    label: "WhatsApp",
    handle: contact.phoneDisplay,
    href: `https://wa.me/${contact.phoneE164.replace("+", "")}`,
    icon: <WhatsAppIcon className="size-5" />,
    external: true,
  },
  { label: "Email", handle: contact.email, href: `mailto:${contact.email}`, icon: <Mail className="size-5" /> },
  { label: "SMS / Message", handle: contact.phoneDisplay, href: `sms:${contact.phoneE164}`, icon: <MessageSquareText className="size-5" /> },
];

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-slate-600 outline-none transition focus:border-cyan/50 focus:bg-white/[0.05] focus:ring-4 focus:ring-cyan/10";

export function Contact() {
  const [sent, setSent] = useState(false);

  // No backend yet: hand the message to the visitor's mail client, pre-filled.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-gradient-to-t from-violet/25 via-electric/15 to-transparent blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">Let&apos;s talk</span>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
              Ready to <span className="text-gradient">automate</span> and <span className="text-gradient">scale?</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
              Tell us where you want to be in 90 days. Within 24 hours you&apos;ll get a reply from our Product Owner
              with honest next steps, even if that means we&apos;re not the right fit.
            </p>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group glass flex items-center gap-3 rounded-2xl p-3.5 transition hover:border-cyan/30 hover:bg-white/[0.06]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5 text-slate-300 transition group-hover:bg-gradient-to-br group-hover:from-cyan group-hover:to-violet group-hover:text-white">
                      {s.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-white">{s.label}</span>
                      <span className="block truncate text-xs text-slate-500">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass relative rounded-3xl p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <CheckCircle2 className="size-14 text-emerald-400" />
                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">Your email is ready to send</h3>
                    <p className="mt-2 max-w-sm text-slate-400">
                      We opened your mail app with the message filled in. Hit send and we&apos;ll reply within 24 hours.
                      If nothing opened, write to <a className="text-cyan underline-offset-4 hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-6 text-sm text-slate-400 underline-offset-4 hover:text-white hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-5">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">Start a project</h3>
                      <p className="mt-1 text-sm text-slate-500">No sales scripts. Just a direct conversation.</p>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="block space-y-2">
                        <span className="text-sm text-slate-300">Name</span>
                        <input name="name" required autoComplete="name" placeholder="Ada Lovelace" className={field} />
                      </label>
                      <label className="block space-y-2">
                        <span className="text-sm text-slate-300">Email</span>
                        <input name="email" type="email" required autoComplete="email" placeholder="ada@company.com" className={field} />
                      </label>
                    </div>
                    <label className="block space-y-2">
                      <span className="text-sm text-slate-300">Message</span>
                      <textarea
                        name="message"
                        required
                        rows={6}
                        placeholder="What are you building, and what does success look like?"
                        className={`${field} resize-none`}
                      />
                    </label>
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan via-electric to-violet px-6 py-3.5 font-medium text-white shadow-[0_0_40px_-10px] shadow-violet/70 transition hover:shadow-[0_0_60px_-8px] hover:shadow-cyan/70"
                    >
                      Send message
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="text-center text-xs text-slate-600">
                      We reply within 24 hours. Your details go to {brand.name} only.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
