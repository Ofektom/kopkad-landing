import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
// The suite words' rounded font, Latin letters only, bundled with the site.
import '@fontsource/m-plus-rounded-1c/latin-800.css';
import { SUITE_PRODUCTS, SUITE_CONTACT } from '../content/suite';
import { SuiteLogo } from './SuiteLogos.jsx';
import { SuiteArt } from './SuiteIllustrations.jsx';
import { goToSection } from '../utils/appNav';

const isExternal = (href) => /^https?:\/\//.test(href);

/** Only products that are not open yet carry a status; live is the default. */
const Status = ({ product }) =>
  product.status === 'live' ? null : (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium rounded-full px-3 py-1 bg-white/15 ring-1 ring-white/25">
      <span className="w-2 h-2 rounded-full bg-amber-300" aria-hidden="true" />
      {product.statusLabel}
    </span>
  );

/** Follow a product's home link: scroll to its section, or open its own site. */
const follow = (e, product) => {
  if (!isExternal(product.href)) {
    e.preventDefault();
    goToSection(product.href.slice(1));
  }
};

const WORDS = ['save', 'trade', 'thrive'];

/** One product panel in the moving band. Copies after the first are hidden from assistive tech. */
const Panel = ({ product: p, copy }) => (
  <li
    data-testid={copy ? undefined : `suite-${p.id}`}
    className="suite-panel group text-white"
    style={{ background: p.colors.bg }}
    aria-hidden={copy || undefined}
    inert={copy || undefined}
  >
    <div className="suite-panel-text">
        <a
          href={p.href}
          onClick={(e) => follow(e, p)}
          aria-label={p.name}
          tabIndex={copy ? -1 : undefined}
          className="suite-panel-link inline-block focus:outline-none"
        >
          <SuiteLogo product={p} size={44} />
        </a>
        <p className="mt-4 text-[1.2rem] leading-snug font-semibold">{p.short}</p>
        {p.status !== 'live' && (
          <p className="mt-3 text-[0.95rem]">
            <Status product={p} />
          </p>
        )}
    </div>
    <SuiteArt product={p} className="suite-panel-art" />
  </li>
);

/**
 * The home page's opening, sized to fill the screen below the navbar: the
 * title and the suite's three words on top, then the products as a full-width
 * band of panels slanted at 60° to the bottom edge, drifting slowly to the
 * left. Hovering or focusing the band pauses it; the button beside the words
 * pauses it for touch and keyboard users.
 */
export const SuiteHero = () => {
  const [paused, setPaused] = useState(false);
  return (
    <section id="suite" aria-labelledby="suite-heading" className="suite-hero scroll-mt-16">
      <div className="suite-top max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <h1 id="suite-heading" className="suite-title font-extrabold text-ink tracking-tight">
          Kopkad{' '}
          <br />
          Suite
        </h1>
        <div className="flex items-center gap-4 lg:pb-3">
          <ul className="suite-words" aria-label="What the suite is for">
            {WORDS.map((w, i) => (
              <li key={w}>
                {i > 0 && <span className="suite-dot" aria-hidden="true" />}
                {w}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-pressed={paused}
            className="suite-pause"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            <span className="sr-only">{paused ? 'Play the product band' : 'Pause the product band'}</span>
          </button>
        </div>
      </div>

      <div className={`suite-marquee ${paused ? 'is-paused' : ''}`}>
        <ul className="suite-track" aria-label="Products in the Kopkad Suite">
          {/* A copy of the last product fills the left edge, so the first one starts fully in view. */}
          <Panel key="lead-copy" product={SUITE_PRODUCTS[SUITE_PRODUCTS.length - 1]} copy />
          {SUITE_PRODUCTS.map((p) => <Panel key={p.id} product={p} />)}
          {SUITE_PRODUCTS.map((p) => <Panel key={`${p.id}-copy`} product={p} copy />)}
        </ul>
      </div>
    </section>
  );
};

/**
 * A product's own section: what it is, what it offers, where to get it.
 * Sections alternate the illustration's side and open with the same slant
 * as the hero band.
 */
export const ProductSection = ({ product, flip = false }) => {
  const p = product;
  const mail = () => {
    window.location.href = `mailto:${SUITE_CONTACT}?subject=${encodeURIComponent(p.mail)}`;
  };
  const primary = 'inline-flex items-center justify-center rounded-lg px-6 py-3.5 font-semibold text-base transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  return (
    <section
      id={p.section}
      aria-labelledby={`${p.section}-heading`}
      className="py-24 text-white scroll-mt-16"
      style={{ background: p.colors.bg }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <div className="flex flex-wrap items-center gap-4">
            <SuiteLogo product={p} size={52} />
            <Status product={p} />
          </div>
          <h2 id={`${p.section}-heading`} className="mt-8 font-extrabold tracking-tight leading-[1.05] text-[clamp(2.25rem,4.5vw,3.5rem)] max-w-[16ch]">
            {p.tagline}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85 max-w-[60ch]">{p.overview}</p>
          <p className="mt-3 text-base text-white/65">{p.audience}.</p>

          <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10">
            {p.offerings.map(({ title, desc }) => (
              <div key={title} className="border-t border-white/20 pt-4 pb-6">
                <dt className="font-semibold text-[1.05rem]">{title}</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-white/75">{desc}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            {p.mail ? (
              <button type="button" onClick={mail} className={primary} style={{ background: p.colors.accent, color: p.colors.bg }}>
                {p.cta}
              </button>
            ) : (
              <a href={p.href} className={primary} style={{ background: p.colors.accent, color: p.colors.bg }}>
                {p.cta}
              </a>
            )}
            {p.secondary && (
              <a href={p.secondary.href} className="font-semibold underline underline-offset-4 decoration-2 decoration-white/40 hover:decoration-white">
                {p.secondary.label}
              </a>
            )}
          </div>
        </div>
        <div className={`lg:col-span-5 flex justify-center ${flip ? 'lg:order-1' : ''}`}>
          <SuiteArt product={p} className="w-full max-w-[26rem] h-auto" />
        </div>
      </div>
    </section>
  );
};

export default SuiteHero;
