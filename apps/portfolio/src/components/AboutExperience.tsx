import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, UserCircle } from 'lucide-react';
import { about, awards, experience } from '../data';
import { Reveal, SectionTag, SectionTitle } from './ui-bits';

export function About() {
  return (
    <section id="about" className="py-16">
      <SectionTag icon={UserCircle} label="About" />
      <SectionTitle>{about.title}</SectionTitle>
      <Reveal className="space-y-4 text-muted-foreground">{about.body.map((p) => <p key={p}>{p}</p>)}</Reveal>
      <div className="mt-10">
        <h3 className="mb-3 text-lg font-semibold tracking-tight">Awards &amp; Achievements</h3>
        <div className="divide-y border-y">
          {awards.map((award, i) => (
            <Reveal key={award.title} delay={i * 0.06}>
              <div className="flex items-start justify-between gap-4 py-5">
                <div>
                  <h4 className="font-semibold">{award.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{award.event}</p>
                </div>
                <span className="shrink-0 font-semibold text-muted-foreground">{award.year}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="mt-10">
        <h3 className="mb-3 text-lg font-semibold tracking-tight">Education &amp; Background</h3>
        <div className="divide-y border-y">
          <Reveal>
            <div className="py-5">
              <p className="font-semibold">{about.education}</p>
              <p className="mt-1 text-sm text-muted-foreground">Education</p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="py-5">
              <p className="font-semibold">{about.hometown}</p>
              <p className="mt-1 text-sm text-muted-foreground">Hometown</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 50%'] });
  return (
    <section id="experience" className="py-16">
      <SectionTag icon={Briefcase} label="Work Experience" />
      <div ref={ref} className="relative pl-8">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-border" />
        <motion.div className="absolute left-[7px] top-0 w-px origin-top bg-primary" style={{ scaleY: scrollYProgress, height: '100%' }} />
        <div className="space-y-12">
          {experience.map((e) => (
            <Reveal key={`${e.company}-${e.role}`} className="relative">
              <span className={`absolute -left-8 top-1 rounded-full border-4 border-background bg-primary ${e.highlight ? 'h-[17px] w-[17px] ring-4 ring-primary/15' : 'h-[15px] w-[15px]'}`} />
              <p className="text-sm text-muted-foreground">{e.date}</p>
              <div className={`mt-3 rounded-2xl border p-6 ${e.highlight ? 'border-primary/50 bg-primary/5 shadow-lg shadow-primary/5' : 'bg-card'}`}>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <p className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${e.highlight ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>{e.company}</p>
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${e.highlight ? 'border-primary/30 text-primary' : 'text-muted-foreground'}`}>{e.category}</span>
                </div>
                <p className="font-semibold">{e.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
