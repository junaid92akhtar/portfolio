import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { profile, services, tech } from '../data';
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
    <div aria-label="Web Developer and Graphic Designer" className="relative h-32 w-32 shrink-0 rounded-full border border-white/15 bg-neutral-950/90 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
      <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: '12s' }}>
        {text.split('').map((c, i) => (
          <span key={i} className="absolute left-1/2 top-0 h-16 origin-bottom text-[10px] font-semibold uppercase text-white/85" style={{ transform: `translateX(-50%) rotate(${(360 / text.length) * i}deg)` }}>{c}</span>
        ))}
      </div>
      <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-9 h-14 w-14 text-white/85">
        <ellipse cx="28" cy="28" rx="8" ry="19" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="28" cy="28" rx="8" ry="19" fill="none" stroke="currentColor" strokeWidth="1.1" transform="rotate(22 28 28)" />
        <ellipse cx="28" cy="28" rx="8" ry="19" fill="none" stroke="currentColor" strokeWidth="1.1" transform="rotate(-22 28 28)" />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="py-12 md:py-16">
      <Reveal>
        <div className="mb-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/15 bg-card">
              <img
                src={`${import.meta.env.BASE_URL}junaid-akhtar.jpg`}
                alt={profile.name}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </div>
            <div><p className="text-sm font-semibold">{profile.name}</p><p className="text-xs text-muted-foreground">{profile.title}</p></div>
          </div>
          <Clock />
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="relative z-10 text-[clamp(2.7rem,6.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
          I create <span className="inline-block rounded-full bg-primary px-3 pb-1 text-primary-foreground">digital</span><br />
          <span className="font-serif-display text-primary italic font-normal">&amp; visual stories</span><br />
          that connect
        </h1>
      </Reveal>
      <div className="relative mx-auto mt-2 h-56 max-w-[760px] md:-mt-2 md:h-72">
        <motion.svg
          viewBox="0 0 720 300"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 h-full w-full overflow-visible"
          role="img"
          aria-label="Abstract green ribbon"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.24))' }}
        >
          <defs>
            <linearGradient id="hero-ribbon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary) / 0.12)" />
              <stop offset="36%" stopColor="hsl(var(--primary))" />
              <stop offset="68%" stopColor="hsl(var(--primary) / 0.82)" />
              <stop offset="100%" stopColor="hsl(var(--primary) / 0.08)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 20 142 C 132 191, 199 82, 326 105 C 385 116, 418 151, 482 143 C 563 133, 618 155, 700 127"
            fill="none"
            stroke="url(#hero-ribbon-gradient)"
            strokeWidth="42"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.7, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 444 145 C 423 178, 365 211, 376 247 C 387 286, 453 282, 489 243 C 520 209, 498 169, 468 143"
            fill="none"
            stroke="url(#hero-ribbon-gradient)"
            strokeWidth="42"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.45, delay: 0.35, ease: 'easeInOut' }}
          />
        </motion.svg>
        <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2">
          <RotatingBadge />
        </div>
      </div>
      <Reveal delay={0.2} className="flex flex-wrap items-end gap-x-12 gap-y-5">
        <div>
          <p className="font-serif-display text-4xl leading-none tracking-tight">{String(services.length).padStart(2, '0')}</p>
          <p className="mt-2 text-sm text-muted-foreground">Creative services</p>
        </div>
        <div>
          <p className="font-serif-display text-4xl leading-none tracking-tight">{String(tech.length).padStart(2, '0')}</p>
          <p className="mt-2 text-sm text-muted-foreground">Tools in my stack</p>
        </div>
      </Reveal>
      <p className="mt-10 flex items-center gap-2 text-sm text-muted-foreground"><Globe className="h-4 w-4" /> {profile.location} · Web &amp; Media</p>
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
