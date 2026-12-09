import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { profile, tech } from '../data';
import { Reveal } from './ui-bits';

function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000 * 15); return () => clearInterval(t); }, []);
  return (
    <div className="text-sm text-muted-foreground">
      <p>{now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
      <p className="font-semibold text-foreground">{now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
    </div>
  );
}

function RotatingBadge() {
  const text = 'web developer - graphic designer - ';
  return (
    <div className="relative h-28 w-28 shrink-0">
      <div className="absolute inset-0 animate-spin-slow">
        {text.split('').map((c, i) => (
          <span key={i} className="absolute left-1/2 top-0 h-14 origin-bottom text-[10px] font-semibold uppercase" style={{ transform: `translateX(-50%) rotate(${(360 / text.length) * i}deg)` }}>{c}</span>
        ))}
      </div>
      <div className="absolute inset-7 grid place-items-center rounded-full bg-primary text-xl text-primary-foreground">✦</div>
    </div>
  );
}

function Highlight({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      <motion.span className="absolute inset-x-0 bottom-1 -z-10 h-[40%] origin-left rounded bg-primary/40" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 0.8 }} />
      {children}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="py-16">
      <div className="mb-12 flex items-center justify-between"><Clock /></div>
      <Reveal>
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{profile.initials}</div>
          <div><p className="text-sm font-semibold">{profile.name}</p><p className="text-xs text-muted-foreground">{profile.title}</p></div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="relative z-0 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          I create <Highlight>digital experiences</Highlight><br /><span className="font-serif-display italic font-normal"><Highlight>&amp; visual stories</Highlight></span> that connect
        </h1>
      </Reveal>
      <Reveal delay={0.2} className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <div className="flex flex-wrap gap-x-12 gap-y-5">
          <div><p className="font-serif-display text-3xl leading-none tracking-tight">{profile.location}</p><p className="mt-2 text-sm text-muted-foreground">Based in</p></div>
          <div><p className="font-serif-display text-3xl leading-none tracking-tight">Web &amp; Media</p><p className="mt-2 text-sm text-muted-foreground">Creative focus</p></div>
        </div>
        <RotatingBadge />
      </Reveal>
      <p className="mt-12 flex items-center gap-2 text-sm text-muted-foreground"><Globe className="h-4 w-4" /> {profile.location} · {profile.username}</p>
      <div className="relative mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 py-3">
          {[...tech, ...tech].map((t, i) => (
            <span key={`${t.name}-${i}`} className="whitespace-nowrap text-lg font-semibold text-muted-foreground/70">{t.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
