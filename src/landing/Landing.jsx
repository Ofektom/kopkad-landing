import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SuiteHero, ProductSection } from './Suite.jsx';
import { SUITE_PRODUCTS, SUITE_FAQS, SUITE_CONTACT } from '../content/suite';

/**
 * kopkad.ng's home page: the Kopkad Suite. It opens with the suite and its
 * products, gives each product one short section, and sends people to the
 * product's own site for the detail (Kopkad's lives on app.kopkad.ng).
 */

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  const id = `faq-${q.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <div className="border-t border-ink/15">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="w-full flex items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
        >
          {q}
          <ChevronDown size={22} className={`flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      {open && (
        <p id={id} className="pb-6 -mt-1 text-base leading-relaxed text-ink/75 max-w-[65ch]">
          {a}
        </p>
      )}
    </div>
  );
};

const Landing = () => (
  <div className="font-sans antialiased bg-mist text-ink">
    <SuiteHero />

    {SUITE_PRODUCTS.map((p, i) => (
      <ProductSection key={p.id} product={p} flip={i % 2 === 1} />
    ))}

    <section id="faq" aria-labelledby="faq-heading" className="py-24 px-5 sm:px-8 scroll-mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <h2 id="faq-heading" className="lg:col-span-4 font-display font-bold tracking-[-0.03em] text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.02]">
          Questions about the suite
        </h2>
        <div className="lg:col-span-8 border-b border-ink/15">
          {SUITE_FAQS.map((f) => <FaqItem key={f.q} {...f} />)}
        </div>
      </div>
    </section>

    <section aria-labelledby="contact-heading" className="bg-ink text-white py-20 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div className="max-w-2xl">
          <h2 id="contact-heading" className="font-display font-bold tracking-[-0.03em] text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            Building something for your shop, cooperative or community?
          </h2>
          <p className="mt-4 text-lg text-white/75">
            Tell us what you need. We reply to every message.
          </p>
        </div>
        <a
          href={`mailto:${SUITE_CONTACT}`}
          className="inline-flex items-center justify-center rounded-lg bg-white text-ink px-6 py-3.5 font-semibold hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Email {SUITE_CONTACT}
        </a>
      </div>
    </section>
  </div>
);

export default Landing;
