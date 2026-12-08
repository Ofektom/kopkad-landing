import React from 'react';
import { ArrowRight, ArrowDown, ArrowUpRight, Mail, Check } from 'lucide-react';
import { SUITE_PRODUCTS, SUITE_CONTACT } from '../content/suite';
import { SuiteLogo } from './SuiteLogos.jsx';
import { goToSection } from '../utils/appNav';

const isExternal = (href) => /^https?:\/\//.test(href);

const StatusChip = ({ product, dark = true }) => {
  const live = product.status === 'live';
  const label = live ? 'Live' : (product.statusLabel || 'Coming soon');
  const cls = live
    ? (dark ? 'bg-white/15 text-white' : 'bg-green-100 text-green-800')
    : (dark ? 'bg-amber-300/20 text-amber-100 border border-amber-200/40' : 'bg-amber-100 text-amber-800');
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${live ? 'bg-green-300' : 'bg-amber-300'}`} aria-hidden="true" />
      {label}
    </span>
  );
};

/** Follow a product's home link: scroll to its section, or open its own site. */
const follow = (e, product) => {
  if (!isExternal(product.href)) {
    e.preventDefault();
    goToSection(product.href.slice(1));
  }
};

/**
 * The Kopkad Suite hero: the first thing on the home page. One tile per
 * product in its own colours; a tile opens the product's home page, and
 * "Overview" scrolls to its section further down.
 */
export const SuiteHero = () => (
  <section
    id="suite"
    aria-labelledby="suite-heading"
    className="relative overflow-hidden bg-gray-950 pt-28 pb-20 px-4 scroll-mt-16"
  >
    <div
      className="absolute inset-0 opacity-[0.07] pointer-events-none"
      style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }}
      aria-hidden="true"
    />
    <div className="absolute -top-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-cyan-600 opacity-20 blur-3xl pointer-events-none" aria-hidden="true" />
    <div className="absolute -bottom-40 -left-32 w-[28rem] h-[28rem] rounded-full bg-orange-500 opacity-10 blur-3xl pointer-events-none" aria-hidden="true" />

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="max-w-3xl">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-5">
          Products by Kopkad
        </span>
        <h1 id="suite-heading" className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
          Kopkad <span className="text-orange-400">Suite</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed">
          Software for how Africans actually save, lend, trade and get everyday things done.
          Pick the product that fits you.
        </p>
      </div>

      <ul className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" aria-label="Products in the Kopkad Suite">
        {SUITE_PRODUCTS.map((p) => (
          <li
            key={p.id}
            data-testid={`suite-${p.id}`}
            className="relative rounded-3xl p-6 flex flex-col sm:min-h-[19rem] shadow-xl ring-1 ring-white/10 transition-transform hover:-translate-y-1 focus-within:-translate-y-1"
            style={{ background: p.colors.bg, color: p.colors.ink }}
          >
            <div className="flex items-start justify-between gap-3">
              <SuiteLogo product={p} size={40} />
            </div>
            <div className="mt-6 flex-1">
              <StatusChip product={p} />
              <h2 className="mt-3 text-2xl font-extrabold">
                <a
                  href={p.href}
                  onClick={(e) => follow(e, p)}
                  className="after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:ring-4 focus-visible:after:ring-white/70"
                >
                  {p.name}
                </a>
              </h2>
              <p className="mt-1 font-semibold" style={{ color: p.colors.accent }}>{p.tagline}</p>
              <p className="mt-2 text-sm opacity-80">{p.audience}</p>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                {isExternal(p.href) ? <>Visit {p.name} <ArrowUpRight size={16} /></> : <>See {p.name} <ArrowDown size={16} /></>}
              </span>
              {isExternal(p.href) && (
                <a
                  href={`#${p.section}`}
                  onClick={(e) => { e.preventDefault(); goToSection(p.section); }}
                  className="relative z-10 underline underline-offset-4 opacity-80 hover:opacity-100"
                >
                  Overview<span className="sr-only"> of {p.name}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/**
 * A product's own section on the home page: logo, status, overview, what it
 * offers and how to get it. Used for the products whose detail does not
 * already have a richer section of its own (Runns, the pharmacy product).
 */
export const ProductSection = ({ product }) => {
  const p = product;
  const mail = () => {
    window.location.href = `mailto:${SUITE_CONTACT}?subject=${encodeURIComponent(p.mail)}`;
  };
  return (
    <section
      id={p.section}
      aria-labelledby={`${p.section}-heading`}
      className="relative overflow-hidden py-20 px-4 scroll-mt-16"
      style={{ background: p.colors.bg, color: p.colors.ink }}
    >
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-15 blur-2xl pointer-events-none" style={{ background: p.colors.accent }} aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <SuiteLogo product={p} size={56} />
              <StatusChip product={p} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest opacity-70">Part of the Kopkad Suite · {p.audience}</span>
            <h2 id={`${p.section}-heading`} className="mt-3 text-3xl sm:text-4xl font-extrabold leading-tight">
              {p.tagline}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed opacity-85">{p.overview}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            {p.mail ? (
              <button
                onClick={mail}
                className="px-6 py-3 rounded-xl font-bold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{ background: p.colors.accent, color: p.colors.bg }}
              >
                {p.cta} <Mail size={18} />
              </button>
            ) : (
              <a
                href={p.href}
                className="px-6 py-3 rounded-xl font-bold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{ background: p.colors.accent, color: p.colors.bg }}
              >
                {p.cta} <ArrowRight size={18} />
              </a>
            )}
            {p.secondary && (
              <a
                href={p.secondary.href}
                className="px-6 py-3 rounded-xl font-semibold inline-flex items-center justify-center gap-2 border border-white/40 hover:bg-white/10 transition-colors"
              >
                {p.secondary.label}
              </a>
            )}
          </div>
        </div>

        <ul className={`grid grid-cols-1 sm:grid-cols-2 ${p.offerings.length > 4 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-4`}>
          {p.offerings.map(({ title, desc }) => (
            <li key={title} className="rounded-2xl p-5 bg-white/[0.08] ring-1 ring-white/15">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: p.colors.accent, color: p.colors.bg }} aria-hidden="true">
                <Check size={18} strokeWidth={3} />
              </span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed opacity-75">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SuiteHero;
