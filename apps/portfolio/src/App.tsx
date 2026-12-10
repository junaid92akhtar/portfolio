import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from '@project/components/ui/sonner';
import NavRail, { useTheme } from './components/NavRail';
import ProfileCard from './components/ProfileCard';
import Hero from './components/Hero';
import { About, Experience } from './components/AboutExperience';
import { Services, Tech, Work } from './components/Sections';
import { Contact, Footer, Testimonials } from './components/Closing';
import { ProjectDetailPage, ProjectsPage } from './pages/Projects';
import type { Project } from './data';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Home() {
  const [activeWorkProject, setActiveWorkProject] = useState<Project | null>(null);

  return (
    <div className="mx-auto max-w-[1320px] px-5 lg:pr-24 2xl:-translate-x-24">
      <div className="grid gap-10 lg:grid-cols-[380px_1fr] xl:gap-56">
        <div className="pt-20 lg:sticky lg:top-6 lg:h-fit lg:pt-6"><ProfileCard project={activeWorkProject} /></div>
        <main className="min-w-0">
          <Hero /><About /><Experience /><Work onActiveProject={setActiveWorkProject} /><Services /><Tech /><Testimonials /><Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  const { dark, toggle, palette, selectPalette } = useTheme();
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollTop />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.12),transparent_55%)]" />
      <NavRail dark={dark} toggle={toggle} palette={palette} selectPalette={selectPalette} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}
