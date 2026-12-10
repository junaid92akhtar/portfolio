import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data';
import { Reveal } from './ui-bits';

export function ProjectCover({ p, className = '' }: { p: Project; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}
      style={p.image ? undefined : { background: `radial-gradient(circle at 20% 20%, hsl(${p.hue} 80% 55% / .55), transparent 55%), radial-gradient(circle at 85% 80%, hsl(${p.hue + 40} 70% 45% / .5), transparent 50%), hsl(0 0% 8%)` }}>
      {p.image ? (
        <img src={`${import.meta.env.BASE_URL}${p.image.replace(/^\/+/, '')}`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:32px_32px]" />
      )}
      {p.image && <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />}
      <span className="absolute bottom-4 left-5 font-serif-display text-4xl italic text-white/90">{p.title.split(' ')[0]}</span>
    </div>
  );
}

export default function ProjectCard({ p, index, total, active = false }: { p: Project; index: number; total: number; active?: boolean }) {
  return (
    <Reveal>
      <Link
        to={`/projects/${p.slug}`}
        aria-current={active ? 'true' : undefined}
        className={`group block overflow-hidden rounded-3xl bg-neutral-950 text-white ring-1 transition duration-500 ${
          active
            ? 'ring-emerald-400/45 shadow-[0_24px_80px_-32px_rgba(52,211,153,0.28)]'
            : 'ring-white/10 shadow-xl'
        } hover:-translate-y-1 hover:shadow-2xl`}
      >
        <ProjectCover p={p} className="aspect-[16/9] transition duration-700 group-hover:scale-[1.02]" />
        <div className="space-y-4 p-6">
          <p className="text-xs font-medium text-white/50">{p.type} · {p.year}</p>
          <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
          {p.role && <p className="text-sm font-medium text-emerald-400/80">{p.role}</p>}
          <p className="line-clamp-3 text-sm leading-relaxed text-white/60">{p.desc}</p>
          <div className="flex flex-wrap gap-2">{p.tags.slice(0, 6).map((t) => <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs">{t}</span>)}</div>
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">View Project <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" /></span>
            <span className="text-sm text-white/40"><span className="text-white/80">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
