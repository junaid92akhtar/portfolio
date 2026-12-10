import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Instagram, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, projects, type Project } from '../data';

function SocialLinks() {
  const linkClass = 'grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/65 transition hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300';

  return (
    <div className="flex items-center gap-2 border-t border-white/10 pt-4" aria-label="Social media links">
      <span className="mr-auto text-[10px] font-medium uppercase tracking-[0.16em] text-white/40">Find me</span>
      <a href="https://www.instagram.com/junduuu__k/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className={linkClass}>
        <Instagram className="h-4 w-4" />
      </a>
      <a href="https://www.pinterest.com/junaid92akhtar/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" title="Pinterest" className={linkClass}>
        <span className="font-serif text-base font-bold leading-none">P</span>
      </a>
      <a href="https://github.com/junaid92akhtar" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" className={linkClass}>
        <Github className="h-4 w-4" />
      </a>
    </div>
  );
}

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

function ProjectPreview({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.slug === project.slug);

  return (
    <motion.aside
      key={project.slug}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[560px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-neutral-950 text-white shadow-[0_24px_80px_-32px_rgba(0,0,0,0.95)] lg:min-h-[calc(100vh-3rem)]"
    >
      {project.image ? (
        <img
          src={`${import.meta.env.BASE_URL}${project.image.replace(/^\/+/, '')}`}
          alt=""
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-xl"
        />
      ) : (
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(circle at 20% 20%, hsl(${project.hue} 80% 55% / .65), transparent 55%), radial-gradient(circle at 85% 80%, hsl(${project.hue + 40} 70% 45% / .55), transparent 50%)` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-neutral-950/60 to-neutral-950/95" />

      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Work Highlights
          </span>
          <span className="text-xs font-medium tabular-nums text-white/55">
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-12 space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-emerald-300/85">{project.type} · {project.year}</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{project.title}</h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/70">{project.desc}</p>
        </div>

        <div className="mt-auto space-y-6 pt-10">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 7).map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-white/75 backdrop-blur-sm">{tag}</span>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-5">
            <Link to={`/projects/${project.slug}`} className="group inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:text-emerald-300">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-neutral-950 transition group-hover:bg-emerald-400">
                <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </span>
              View Project
            </Link>
            <span className="text-xs text-white/45">Scroll to explore</span>
          </div>
          <SocialLinks />
        </div>
      </div>
    </motion.aside>
  );
}

function PersonalPreview() {
  return (
    <motion.aside
      key="personal-profile"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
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
        <SocialLinks />
      </div>
    </motion.aside>
  );
}

export default function ProfileCard({ project }: { project: Project | null }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {project ? <ProjectPreview key={project.slug} project={project} /> : <PersonalPreview key="personal-profile" />}
    </AnimatePresence>
  );
}
