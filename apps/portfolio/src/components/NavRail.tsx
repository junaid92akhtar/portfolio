import { useEffect, useState } from 'react';
import { ArrowUp, Briefcase, Home, Layers, Menu, MessageSquareQuote, Moon, Send, Sparkles, Sun, UserCircle, Wrench, X } from 'lucide-react';
import { cn } from '@project/components/lib/utils';

export const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: UserCircle },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'work', label: 'Work', icon: Sparkles },
  { id: 'service', label: 'Services', icon: Wrench },
  { id: 'tech', label: 'Tech', icon: Layers },
  { id: 'testimonial', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'contact', label: 'Contact', icon: Send },
];

function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navItems.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

export function useTheme() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

const btn = 'group relative grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground';

export default function NavRail({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const links = navItems.map(({ id, label, icon: Icon }) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-label={label}
      className={cn(btn, active === id && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')}>
      <Icon className="h-[18px] w-[18px]" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition group-hover:opacity-100">{label}</span>
    </a>
  ));
  return (
    <>
      <nav className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full border bg-card/80 p-1.5 shadow-lg backdrop-blur lg:flex">
        <button onClick={toggle} className={btn} aria-label="Toggle theme">{dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}</button>
        <div className="my-1 h-px w-6 bg-border" />
        {links}
        <div className="my-1 h-px w-6 bg-border" />
        <a href="#home" className={btn} aria-label="Back to top"><ArrowUp className="h-[18px] w-[18px]" /></a>
      </nav>
      <div className="fixed right-4 top-4 z-50 flex gap-2 lg:hidden">
        <button onClick={toggle} className="grid h-11 w-11 place-items-center rounded-full border bg-card shadow" aria-label="Toggle theme">{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
        <button onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full border bg-card shadow" aria-label="Menu">{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
      </div>
      {open && (
        <div className="fixed right-4 top-[4.25rem] z-50 flex flex-col gap-1 rounded-3xl border bg-card p-1.5 shadow-xl lg:hidden">{links}</div>
      )}
    </>
  );
}
