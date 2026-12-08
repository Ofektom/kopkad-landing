import React from 'react';
import { SUITE_PRODUCTS, SUITE_CONTACT } from '../content/suite';
import { SuiteLogo } from './SuiteLogos.jsx';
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

/**
 * A product's illustrations, overlapped and tilted like objects on a table.
 * Decorative: the product's name and text carry the meaning.
 */
const SPOTS = [
  { left: '18%', top: '6%', size: 0.62, rotate: -8, z: 3 },
  { left: '56%', top: '0%', size: 0.44, rotate: 10, z: 2 },
  { left: '48%', top: '44%', size: 0.40, rotate: -4, z: 4 },
  { left: '4%', top: '50%', size: 0.34, rotate: 14, z: 1 },
];
export const ArtCluster = ({ product, size = 240, className = '' }) => (
  <div className={`suite-art relative ${className}`} style={{ width: size, height: size }} aria-hidden="true">
    {product.art.map((src, i) => {
      const s = SPOTS[i];
      const px = Math.round(size * s.size);
      return (
        <img
          key={src}
          src={src}
          alt=""
          width={px}
          height={px}
          loading="lazy"
          decoding="async"
          className="absolute drop-shadow-[0_12px_18px_rgba(0,0,0,0.28)]"
          style={{ left: s.left, top: s.top, width: px, height: px, transform: `rotate(${s.rotate}deg)`, zIndex: s.z }}
        />
      );
    })}
  </div>
);

/** Follow a product's home link: scroll to its section, or open its own site. */
const follow = (e, product) => {
  if (!isExternal(product.href)) {
    e.preventDefault();
    goToSection(product.href.slice(1));
  }
};

/** Exclusion floats that keep text inside a slanted panel (see .slant in index.css). */
const SEGMENTS = [0, 1, 2, 3];
const Slants = () => SEGMENTS.map((k) => (
  <React.Fragment key={k}>
    <span className={`slant slant-l slant-${k}`} aria-hidden="true" />
    <span className={`slant slant-r slant-${k}`} aria-hidden="true" />
  </React.Fragment>
));

/**
 * The home page's opening. On wide screens the whole section is split by
 * slanted lines (60° to the bottom edge) into the four products; the corner
 * left at the top-left holds the title and the one at the bottom-right holds
 * the suite's three words. Narrow screens stack the same pieces.
 */
export const SuiteHero = () => (
  <section id="suite" aria-labelledby="suite-heading" className="suite-hero scroll-mt-16">
    <h1 id="suite-heading" className="suite-title font-extrabold text-ink tracking-tight leading-[0.9]">
      Kopkad{' '}
      <br />
      Suite
    </h1>

    <ul className="suite-band" aria-label="Products in the Kopkad Suite">
      {SUITE_PRODUCTS.map((p, i) => (
        <li
          key={p.id}
          data-testid={`suite-${p.id}`}
          className="suite-panel group text-white"
          style={{ background: p.colors.bg, '--i': i }}
        >
          <div className="suite-panel-flow">
            <Slants />
            <a
              href={p.href}
              onClick={(e) => follow(e, p)}
              aria-label={p.name}
              className="suite-panel-link inline-block focus:outline-none"
            >
              <SuiteLogo product={p} size={36} />
            </a>
            <p className="mt-3 text-[0.98rem] leading-snug font-medium">{p.short}</p>
            <p className="mt-3 text-sm">
              {isExternal(p.href) && (
                <span className="font-semibold underline underline-offset-4 decoration-white/40 group-hover:decoration-white" aria-hidden="true">
                  {p.hrefLabel}
                </span>
              )}
            </p>
            <p className="mt-3"><Status product={p} /></p>
          </div>
          <ArtCluster product={p} size={200} className="suite-panel-art" />
        </li>
      ))}
    </ul>

    <p className="suite-words font-extrabold text-ink tracking-tight leading-[1.02]">
      Save.
      <br />
      Trade.
      <br />
      Thrive.
    </p>
  </section>
);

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
          <ArtCluster product={p} size={360} className="max-w-full scale-[0.8] sm:scale-100" />
        </div>
      </div>
    </section>
  );
};

export default SuiteHero;
