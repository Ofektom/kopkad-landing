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

/**
 * The home page's opening: the suite's name, then the products as one
 * full-width band of slanted panels (60° to the bottom edge), each in its
 * own colours. A panel opens the product's home page.
 */
export const SuiteHero = () => (
  <section id="suite" aria-labelledby="suite-heading" className="bg-mist pt-28 sm:pt-32 scroll-mt-16">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 sm:pb-16">
      <h1
        id="suite-heading"
        className="lg:col-span-7 font-display font-extrabold text-ink tracking-[-0.045em] leading-[0.86] text-[clamp(4.25rem,13vw,11.5rem)]"
      >
        Kopkad{' '}
        <br />
        Suite
      </h1>
      <div className="lg:col-span-5 lg:pb-5 max-w-md">
        <p className="text-lg sm:text-xl leading-relaxed text-ink/80">
          Four products from one team in Uyo: for saving and growing money, running a cooperative,
          getting your market shopping done, and keeping a pharmacy&apos;s shelf in order.
        </p>
        <p className="mt-5 text-base text-ink/70">
          Questions? Write to{' '}
          <a href={`mailto:${SUITE_CONTACT}`} className="font-semibold text-ink underline underline-offset-4 decoration-2 decoration-ink/30 hover:decoration-ink">
            {SUITE_CONTACT}
          </a>
        </p>
      </div>
    </div>

    <ul className="suite-band" aria-label="Products in the Kopkad Suite">
      {SUITE_PRODUCTS.map((p, i) => (
        <li
          key={p.id}
          data-testid={`suite-${p.id}`}
          className="suite-panel group text-white"
          style={{ background: p.colors.bg, '--i': i }}
        >
          <div className="suite-panel-flow">
            {/* Text follows the slanted edges (shape-outside on these two floats). */}
            <span className="slant-l" aria-hidden="true" />
            <span className="slant-r" aria-hidden="true" />
            <a
              href={p.href}
              onClick={(e) => follow(e, p)}
              aria-label={p.name}
              className="suite-panel-link inline-block focus:outline-none"
            >
              <SuiteLogo product={p} size={40} />
            </a>
            <p className="mt-3 text-[1.05rem] leading-snug font-medium">{p.short}</p>
            <p className="mt-3 text-sm flex flex-wrap items-center gap-x-4 gap-y-2">
              <Status product={p} />
              {isExternal(p.href) && (
                <span className="font-semibold underline underline-offset-4 decoration-white/40 group-hover:decoration-white" aria-hidden="true">
                  {p.hrefLabel}
                </span>
              )}
            </p>
          </div>
          <ArtCluster product={p} size={170} className="suite-panel-art" />
        </li>
      ))}
    </ul>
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
      className="product-section text-white scroll-mt-16"
      style={{ background: p.colors.bg }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <div className="flex flex-wrap items-center gap-4">
            <SuiteLogo product={p} size={52} />
            <Status product={p} />
          </div>
          <h2 id={`${p.section}-heading`} className="mt-8 font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(2.4rem,5vw,4rem)] max-w-[14ch]">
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
