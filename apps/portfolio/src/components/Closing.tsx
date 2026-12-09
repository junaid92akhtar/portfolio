import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Loader2, MessageSquareQuote, Quote, Send } from 'lucide-react';
import { z } from 'zod';
import { toast } from 'sonner';
import { submitContact } from 'zitejs/api';
import { profile, testimonialStats, testimonials } from '../data';
import { Reveal, SectionTag, SectionTitle, StatBlock } from './ui-bits';

export function Testimonials() {
  const [i, setI] = useState(0);
  const testimonial = testimonials[i];
  return (
    <section id="testimonial" className="py-16">
      <SectionTag icon={MessageSquareQuote} label="Testimonials" />
      <SectionTitle>Feedback and recommendations</SectionTitle>
      <div className="mb-10 flex flex-wrap gap-12">{testimonialStats.map((stat) => <StatBlock key={stat.label} {...stat} />)}</div>
      <Reveal>
        <div className="rounded-3xl border bg-card p-8">
          <Quote className="mb-6 h-8 w-8 text-primary" />
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <p className="text-xl font-medium leading-relaxed md:text-2xl">{testimonial.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-primary/15 font-bold text-primary">
                  {testimonial.photo ? <img src={`${import.meta.env.BASE_URL}${testimonial.photo.replace(/^\/+/, '')}`} alt={testimonial.name} className="h-full w-full object-cover" /> : testimonial.initials}
                </div>
                <div><p className="font-semibold">{testimonial.name}</p><p className="text-sm text-muted-foreground">{testimonial.role}</p></div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{String(i + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
            {testimonials.length > 1 && (
              <div className="flex gap-2">
                <button disabled={i === 0} onClick={() => setI(i - 1)} className="grid h-10 w-10 place-items-center rounded-full border disabled:opacity-30" aria-label="Previous testimonial"><ChevronLeft className="h-4 w-4" /></button>
                <button disabled={i === testimonials.length - 1} onClick={() => setI(i + 1)} className="grid h-10 w-10 place-items-center rounded-full border disabled:opacity-30" aria-label="Next testimonial"><ChevronRight className="h-4 w-4" /></button>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email'),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(5000).optional(),
});
type Form = z.infer<typeof schema>;
const empty: Form = { name: '', email: '', phone: '', message: '' };
const field = 'w-full border-b bg-transparent py-4 text-lg outline-none transition placeholder:text-muted-foreground focus:border-primary';

export function Contact() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sending, setSending] = useState(false);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message])));
      return;
    }
    setErrors({});

    const message = [
      'Hi Junaid, I want to make a poster. Can you help me?',
      '',
      `Name: ${r.data.name}`,
      `Email: ${r.data.email}`,
      r.data.phone ? `Phone: ${r.data.phone}` : null,
      r.data.message ? `Project details: ${r.data.message}` : null,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');

    setSending(true);
    try {
      await submitContact(r.data);
      toast.success('Thanks! Your message has been sent.');
      setForm(empty);
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-16">
      <SectionTag icon={Send} label="Contact" />
      <SectionTitle>For a general or project enquiry, send me an email or fill out the form.</SectionTitle>
      <Reveal>
        <form onSubmit={submit} noValidate className="grid gap-2 sm:grid-cols-2 sm:gap-x-8">
          <div><input className={field} placeholder="Your Name *" value={form.name} onChange={set('name')} />{errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}</div>
          <div><input className={field} type="email" placeholder="Email Address *" value={form.email} onChange={set('email')} />{errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}</div>
          <input className={field} type="tel" placeholder="Phone Number" value={form.phone} onChange={set('phone')} />
          <textarea className={`${field} resize-none`} rows={1} placeholder="Project Description" value={form.message} onChange={set('message')} />
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
            <button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60">
              {sending && <Loader2 className="h-4 w-4 animate-spin" />} Send Message
            </button>
            <a href={`mailto:${profile.email}`} className="text-lg font-semibold underline-offset-4 hover:underline">{profile.email}</a>
          </div>
        </form>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t py-16">
      <p className="font-serif-display text-[22vw] leading-none tracking-tight text-foreground/90 lg:text-[11vw]">{profile.short}</p>
      <div className="mt-8 flex items-end justify-between text-sm text-muted-foreground">
        <p>All rights reserved<br />© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="hover:text-foreground">Back to top ↑</a>
      </div>
    </footer>
  );
}
