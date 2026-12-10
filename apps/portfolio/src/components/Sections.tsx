import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, Plus, Sparkles, Wrench } from 'lucide-react';
import { projects, services, tech } from '../data';
import ProjectCard from './ProjectCard';
import { Reveal, SectionTag, SectionTitle } from './ui-bits';

export function Work({ onActiveProject }: { onActiveProject?: (project: (typeof projects)[number] | null) => void }) {
  const [activeProject, setActiveProject] = useState(0);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const visibleProjects = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = projectRefs.current.findIndex((element) => element === entry.target);
          if (index === -1) return;
          if (entry.isIntersecting) visibleProjects.add(index);
          else visibleProjects.delete(index);
        });

        const activeIndex = Array.from(visibleProjects).sort((a, b) => b - a)[0];
        if (typeof activeIndex === 'number') setActiveProject(activeIndex);
      },
      { rootMargin: '-24% 0px -40% 0px', threshold: [0.15, 0.35, 0.55] },
    );

    projectRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = document.getElementById('work');
    if (!section || !onActiveProject) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) onActiveProject(null);
        else onActiveProject(projects[activeProject] ?? null);
      },
      { rootMargin: '-12% 0px -18% 0px' },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, [activeProject, onActiveProject]);

  return (
    <section id="work" className="py-16">
      <SectionTag icon={Sparkles} label="Work Highlights" />
      <div className="relative space-y-8">
        {projects.map((p, i) => (
          <div
            key={p.slug}
            ref={(element) => { projectRefs.current[i] = element; }}
            className="md:sticky"
            style={{ top: '2rem', zIndex: i + 1 }}
          >
            <motion.div
              animate={{
                opacity: activeProject === i ? 1 : 0.72,
                scale: activeProject === i ? 1 : 0.985,
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="origin-center"
            >
              <ProjectCard p={p} index={i} total={projects.length} active={activeProject === i} />
            </motion.div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Link to="/projects" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">View All Projects <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" /></Link>
      </div>
    </section>
  );
}

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="service" className="py-16">
      <SectionTag icon={Wrench} label="Services" />
      <div className="divide-y border-y">
        {services.map((s, i) => (
          <Reveal key={s.title}>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-6 text-left">
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{s.title}</h3>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${open === i ? 'rotate-45 bg-primary text-primary-foreground' : ''}`}><Plus className="h-4 w-4" /></span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="space-y-4 pb-8">
                    <div className="flex flex-wrap gap-2">{s.tags.map((t) => <span key={t} className="rounded-full border bg-card px-3 py-1 text-sm">{t}</span>)}</div>
                    <p className="text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Tech() {
  return (
    <section id="tech" className="py-16">
      <SectionTag icon={Layers} label="Tech Stack" />
      <SectionTitle>Tools I use to bring web, design, and media projects to life</SectionTitle>
      <ul className="grid gap-4 sm:grid-cols-2">
        {tech.map((t) => (
          <li key={t.name} className="flex items-center gap-3 rounded-2xl border bg-card p-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border bg-background text-sm font-bold text-primary">{t.name.slice(0, 2)}</div>
            <div><p className="font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.duty}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
