import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import ProjectCard, { ProjectCover } from '../components/ProjectCard';

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back home</Link>
      <h1 className="mb-12 text-5xl font-semibold tracking-tight">All <span className="font-serif-display italic font-normal">projects</span></h1>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} total={projects.length} />)}
      </div>
    </div>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const p = projects[idx];
  if (!p) {
    return (
      <div className="grid min-h-screen place-items-center text-center">
        <div><p className="mb-4 text-xl">Project not found</p><Link to="/projects" className="text-primary underline">See all projects</Link></div>
      </div>
    );
  }
  const next = projects[(idx + 1) % projects.length];
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <Link to="/projects" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> All projects</Link>
      <p className="text-sm text-muted-foreground">{p.type} · {p.year}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">{p.title}</h1>
      {p.role && <p className="mt-3 text-sm font-medium text-primary">{p.role}</p>}
      <ProjectCover p={p} className="mt-10 aspect-[16/9] rounded-3xl" />
      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_240px]">
        <p className="text-lg leading-relaxed text-muted-foreground">{p.desc}</p>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Focus areas</p>
          <div className="flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded-full border bg-card px-3 py-1 text-sm">{t}</span>)}</div>
        </div>
      </div>
      <Link to={`/projects/${next.slug}`} className="group mt-16 flex items-center justify-between rounded-3xl border bg-card p-8">
        <div><p className="text-sm text-muted-foreground">Next project</p><p className="text-2xl font-semibold">{next.title}</p></div>
        <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45" />
      </Link>
    </div>
  );
}
