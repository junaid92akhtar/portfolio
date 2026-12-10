import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Briefcase, Check, Home, Layers, Menu, MessageSquareQuote, Moon, Send, Settings2, Sparkles, Sun, UserCircle, Wrench, X } from 'lucide-react';
import { cn } from '@project/components/lib/utils';

const colorThemes = [
  { id: 'default', label: 'Default', swatch: '#ffffff', mode: 'light' },
  { id: 'silver-dawn', label: 'Silver Dawn', swatch: 'linear-gradient(135deg, #dce7f3, #bfcbd9)', mode: 'light' },
  { id: 'lavender-stone', label: 'Lavender Stone', swatch: 'linear-gradient(135deg, #e1ddec, #bcb8ca)', mode: 'light' },
  { id: 'ocean-breeze', label: 'Ocean Breeze', swatch: 'linear-gradient(135deg, #d2e7e2, #b4d2cb)', mode: 'light' },
  { id: 'midnight-fade', label: 'Midnight Fade', swatch: '#121318', mode: 'dark' },
  { id: 'charcoal-mist', label: 'Charcoal Mist', swatch: '#17191d', mode: 'dark' },
  { id: 'forest-shadow', label: 'Forest Shadow', swatch: '#101713', mode: 'dark' },
] as const;

type ColorTheme = (typeof colorThemes)[number]['id'];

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
  const [palette, setPalette] = useState<ColorTheme>(() => {
    const stored = localStorage.getItem('color-theme');
    return colorThemes.some((theme) => theme.id === stored) ? stored as ColorTheme : 'default';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    document.documentElement.dataset.palette = palette;
    localStorage.setItem('color-theme', palette);
  }, [dark, palette]);

  const selectPalette = (nextPalette: ColorTheme) => {
    setPalette(nextPalette);
    setDark(colorThemes.find((theme) => theme.id === nextPalette)?.mode === 'dark');
  };

  return { dark, toggle: () => setDark((d) => !d), palette, selectPalette };
}

const btn = 'group relative grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground';

export default function NavRail({ dark, toggle, palette, selectPalette }: {
  dark: boolean;
  toggle: () => void;
  palette: ColorTheme;
  selectPalette: (palette: ColorTheme) => void;
}) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [configurationOpen, setConfigurationOpen] = useState(false);
  const links = navItems.map(({ id, label, icon: Icon }) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-label={label}
      className={cn(btn, active === id && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground')}>
      <Icon className="h-[18px] w-[18px]" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition group-hover:opacity-100">{label}</span>
    </a>
  ));
  const mobileLinks = navItems.map(({ id, label, icon: Icon }) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className={cn(
        'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground',
        active === id && 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </a>
  ));
  return (
    <>
      <button
        onClick={() => setConfigurationOpen(true)}
        className="fixed right-5 top-6 z-40 hidden h-10 w-10 place-items-center rounded-full border bg-card/80 text-muted-foreground shadow-lg backdrop-blur transition hover:bg-accent hover:text-foreground lg:grid"
        aria-label="Open configuration"
      >
        <Settings2 className="h-[18px] w-[18px]" />
      </button>
      <nav className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full border bg-card/80 p-1.5 shadow-lg backdrop-blur lg:flex">
        <button onClick={toggle} className={btn} aria-label="Toggle theme">{dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}</button>
        <div className="my-1 h-px w-6 bg-border" />
        {links}
        <div className="my-1 h-px w-6 bg-border" />
        <a href="#home" className={btn} aria-label="Back to top"><ArrowUp className="h-[18px] w-[18px]" /></a>
      </nav>
      <div className="fixed right-4 top-4 z-50 flex gap-2 lg:hidden">
        <button onClick={() => setConfigurationOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border bg-card shadow" aria-label="Open configuration"><Settings2 className="h-4 w-4" /></button>
        <button onClick={toggle} className="grid h-11 w-11 place-items-center rounded-full border bg-card shadow" aria-label="Toggle theme">{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-11 w-11 place-items-center rounded-full border bg-card shadow"
          aria-label={open ? 'Close menu' : 'Menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed right-4 top-[4.25rem] z-50 flex w-56 origin-top-right flex-col gap-1 rounded-3xl border bg-card p-2 shadow-xl lg:hidden"
          >
            {mobileLinks}
          </motion.nav>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {configurationOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-[2px]"
              onClick={() => setConfigurationOpen(false)}
              aria-label="Close configuration"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="configuration-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="relative flex h-full w-[min(360px,88vw)] flex-col border-l border-white/10 bg-[#151617]/95 px-5 pb-8 pt-5 text-white shadow-2xl backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 id="configuration-title" className="text-2xl font-semibold tracking-tight">Configuration</h2>
                <button
                  onClick={() => setConfigurationOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full text-white/65 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close configuration"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-10">
                <h3 className="mb-4 text-lg font-semibold">Color</h3>
                <div role="radiogroup" aria-label="Color theme" className="space-y-1">
                  {colorThemes.map((theme) => {
                    const selected = palette === theme.id;
                    return (
                      <button
                        key={theme.id}
                        role="radio"
                        aria-checked={selected}
                        onClick={() => selectPalette(theme.id)}
                        className="flex w-full items-center gap-4 rounded-xl px-1 py-2 text-left transition hover:bg-white/[0.06]"
                      >
                        <span
                          className={cn(
                            'grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 transition',
                            selected && 'ring-2 ring-white/80 ring-offset-2 ring-offset-[#151617]',
                          )}
                          style={{ background: theme.swatch }}
                        >
                          {selected && <Check className={`h-4 w-4 ${theme.mode === 'dark' ? 'text-white' : 'text-neutral-800'}`} />}
                        </span>
                        <span className="text-sm font-medium text-white/90">{theme.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
