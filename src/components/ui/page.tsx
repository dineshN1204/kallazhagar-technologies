import { Link } from 'react-router-dom';
import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight, BarChart3, Bot, Cloud, Code2, Globe, Layers, Palette, Search,
  ShoppingCart, Smartphone, Zap, type LucideIcon,
} from 'lucide-react';

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, accent, dark = false, center = false }: { eyebrow: string; title: string; accent: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      <p className={`eyebrow ${dark ? 'text-volt' : 'text-ink/60'}`}>
        <span className={`h-px w-8 ${dark ? 'bg-volt' : 'bg-ink'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className={`mt-5 font-display text-4xl font-bold tracking-tight text-balance md:text-5xl lg:text-6xl ${dark ? 'text-white' : 'text-ink'}`}>
        {title}{' '}
        <span className={`font-serifit font-normal italic tracking-normal ${dark ? 'text-volt' : 'text-lime-700'}`}>{accent}</span>
      </h2>
    </Reveal>
  );
}

export function Ticker({ items, dark = false, reverse = false }: { items: string[]; dark?: boolean; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden py-3.5 ${dark ? 'bg-ink text-white' : 'bg-volt text-ink'}`} aria-hidden="true">
      <div className={`flex w-max whitespace-nowrap ${reverse ? 'animate-marquee-rev' : 'animate-marquee-slow'}`}>
        {[0, 1].map((half) => (
          <span key={half} className="flex">
            {row.map((item, i) => (
              <span key={`${item}-${i}`} className="mx-5 flex items-center gap-10 font-mono text-xs font-semibold uppercase tracking-[0.22em]">
                {item} <span aria-hidden="true">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  globe: Globe, web: Globe, layers: Layers, cloud: Cloud, barchart: BarChart3,
  chart: BarChart3, code: Code2, bot: Bot, ai: Bot, palette: Palette, design: Palette,
  search: Search, seo: Search, cart: ShoppingCart, shop: ShoppingCart, smartphone: Smartphone,
  mobile: Smartphone, zap: Zap, automation: Zap, app: Code2, default: Zap,
};

export function ServiceIcon({ icon }: { icon?: string }) {
  const key = String(icon ?? '').toLowerCase().replace(/[^a-z]/g, '');
  const found = Object.entries(SERVICE_ICONS).find(([name]) => key.includes(name));
  const Icon = found ? found[1] : SERVICE_ICONS.default;
  return <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />;
}

export function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `faq-panel-${index}`;
  return (
    <div className="border-b border-ink/12">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
      >
        <span className="font-mono text-xs font-bold text-ink/35">{String(index + 1).padStart(2, '0')}</span>
        <span className={`flex-1 text-base font-semibold transition-colors ${open ? 'text-ink' : 'text-ink/80'}`}>{q}</span>
        <span aria-hidden="true" className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xl leading-none transition-all duration-300 ${open ? 'rotate-45 border-ink bg-ink text-volt' : 'border-ink/20 text-ink'}`}>+</span>
      </button>
      {open && (
        <div id={panelId} className="pb-7 pl-10 pr-4 text-sm leading-relaxed text-slate-600 md:pl-12">
          {a}
        </div>
      )}
    </div>
  );
}

/** Dark editorial page hero (Slash-style): ink grid, lime glow, serif-italic accent word. */
export function PageHero({
  eyebrow, title, accent, sub, children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const anim = reduce ? {} : { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 } };
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-volt/15 blur-[130px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-12 lg:pb-24 lg:pt-24">
        <div className={children ? 'min-w-0 lg:col-span-7' : 'min-w-0 lg:col-span-12'}>
          <motion.p {...anim} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="eyebrow text-volt">
            <span className="h-px w-8 bg-volt" aria-hidden="true" /> {eyebrow}
          </motion.p>
          <motion.h1
            {...anim}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.55rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {title}
            {accent ? <> <span className="font-serifit font-normal italic tracking-normal text-volt">{accent}</span></> : null}
          </motion.h1>
          {sub ? (
            <motion.p {...anim} transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/65 md:text-xl">
              {sub}
            </motion.p>
          ) : null}
        </div>
        {children ? <motion.div {...anim} transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="relative min-w-0 lg:col-span-5">{children}</motion.div> : null}
      </div>
    </section>
  );
}

/** Final CTA band (Home pattern): ink rounded panel, lime glow, serif accent. */
export function CtaBand({
  title, accent, text, primaryTo = '/contact', primaryLabel = 'Start your project', secondaryLabel, secondaryHref, note, className = '',
}: {
  title: string;
  accent: string;
  text: string;
  primaryTo?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-center text-white sm:px-12 lg:py-20">
        <div aria-hidden="true" className="absolute -top-32 left-1/2 h-80 w-[560px] -translate-x-1/2 rounded-full bg-volt/20 blur-[110px]" />
        {note ? <p aria-hidden="true" className="relative mx-auto w-fit rotate-[-3deg] font-hand text-2xl text-volt">{note}</p> : null}
        <h2 className="relative mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          {title} <span className="font-serifit font-normal italic text-volt">{accent}</span>
        </h2>
        <p className="relative mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{text}</p>
        <div className="relative mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to={primaryTo} className="btn-white">
            {primaryLabel} <ArrowRight className="h-4 w-4" />
          </Link>
          {secondaryLabel && secondaryHref ? (
            secondaryHref.startsWith('mailto:') ? (
              <a href={secondaryHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                {secondaryLabel}
              </a>
            ) : (
              <Link to={secondaryHref} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                {secondaryLabel}
              </Link>
            )
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

/** Consistent dark loading / error / empty state for inner pages. */
export function PageState({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-28 text-center">
      <span aria-hidden="true" className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-volt font-display text-xl font-extrabold text-ink shadow-[0_12px_32px_rgba(203,251,69,0.35)]">K</span>
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h1>
      {text ? <p className="mt-4 text-slate-600">{text}</p> : null}
      {children ? <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div> : null}
    </div>
  );
}
