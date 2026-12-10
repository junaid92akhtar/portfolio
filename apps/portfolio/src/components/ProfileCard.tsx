import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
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
    <motion.aside
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-neutral-950 text-white shadow-[0_24px_80px_-32px_rgba(0,0,0,0.95)] transition-shadow duration-500 hover:border-white/20 hover:shadow-[0_28px_90px_-28px_rgba(52,211,153,0.22)]"
    >
      <div className="relative overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}junaid-akhtar.jpg`}
          alt="Junaid Akhtar"
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-neutral-950/95" />
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]" />
            Available
          </span>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-sm font-semibold backdrop-blur-md">
            {profile.initials}
          </span>
        </div>
        <div className="absolute bottom-5 left-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-xs text-white/75 backdrop-blur-md">
            <MapPin className="h-3 w-3 text-emerald-400" />
            {profile.location}
          </span>
        </div>
      </div>
      <div className="relative space-y-4 px-6 pb-6 pt-5">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
        <h3 className="text-[1.65rem] font-semibold leading-tight tracking-tight">Hey, I’m <RotatingRole /></h3>
        <p className="text-sm leading-relaxed text-white/58">{profile.intro}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
          <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-black shadow-[0_10px_30px_-12px_rgba(52,211,153,0.75)] transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-300">
            Let’s talk <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
          <a href="#work" className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white">
            View my work <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </motion.aside>
  );
}
