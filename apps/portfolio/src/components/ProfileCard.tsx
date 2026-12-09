import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data';

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom text-primary">
      <AnimatePresence mode="wait">
        <motion.span key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.4 }}>
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function ProfileCard() {
  return (
    <aside className="overflow-hidden rounded-3xl bg-neutral-950 text-white shadow-2xl ring-1 ring-white/10">
      <img src={`${import.meta.env.BASE_URL}junaid-akhtar.jpg`} alt="Junaid Akhtar" className="aspect-[3/4] w-full object-cover" />
      <div className="space-y-4 p-6">
        <h3 className="text-2xl font-semibold tracking-tight">Hey, I’m <RotatingRole /></h3>
        <p className="text-sm leading-relaxed text-white/60">{profile.intro}</p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300">
            Let’s talk <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
          <a href="#work" className="group inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white">
            View my work <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </aside>
  );
}
