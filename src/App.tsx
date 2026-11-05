import { motion, useScroll, useSpring } from "framer-motion";

import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Sectors } from "./components/Sectors";
import { Services } from "./components/Services";
import { Team } from "./components/Team";
import { Work } from "./components/Work";

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-cyan via-electric to-violet"
      />
      <a
        href="#main"
        className="sr-only z-[70] rounded-lg bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Sectors />
        <Services />
        <Work />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
