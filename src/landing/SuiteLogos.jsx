import React from 'react';
import { CoopLogoMark } from './CoopLogo.jsx';

/**
 * One logo per product in the Kopkad Suite, sized for the hero tiles and the
 * product sections. `size` is the logo's height in pixels.
 */

// Kopkad Wealth: Kopkad's logo (dark on transparent, so on a white chip) plus the product word.
export const KopkadLogo = ({ size = 40 }) => (
  <span className="inline-flex items-center gap-2 bg-white rounded-xl px-3" style={{ height: size }} role="img" aria-label="Kopkad Wealth">
    <img src="/logo.svg" alt="" style={{ height: size * 0.62, width: 'auto' }} />
    <span aria-hidden="true" className="font-extrabold text-cyan-800 tracking-tight" style={{ fontSize: size * 0.5, lineHeight: 1 }}>Wealth</span>
  </span>
);

export const CoopXLogo = ({ size = 40, color = '#ffffff' }) => (
  <span className="inline-flex items-center gap-2 font-extrabold" style={{ color, fontSize: size * 0.62, height: size }} role="img" aria-label="CoopX">
    <CoopLogoMark size={size} color={color} />
    <span aria-hidden="true">CoopX</span>
  </span>
);

/**
 * The Runns wordmark: lower-case "runns" in Gluten, each letter slightly
 * tilted, the second "n" in the accent colour (runns.kopkad.ng brand rules).
 */
const RUNNS_TILT = [
  { rotate: -8, y: 1 },
  { rotate: 6, y: -2 },
  { rotate: -4, y: 2 },
  { rotate: 7, y: -1, accent: true },
  { rotate: -6, y: 1 },
];
export const RunnsWordmark = ({ size = 40, ink = '#ffffff', accent = '#25d366' }) => (
  <span
    role="img"
    aria-label="Runns"
    className="inline-flex items-center"
    style={{ fontFamily: "'Gluten', 'Comic Sans MS', cursive", fontWeight: 700, fontSize: size * 0.9, lineHeight: 1, height: size, letterSpacing: '0.03em', color: ink }}
  >
    {'runns'.split('').map((ch, i) => (
      <span
        key={i}
        aria-hidden="true"
        style={{ display: 'inline-block', transform: `rotate(${RUNNS_TILT[i].rotate}deg) translateY(${RUNNS_TILT[i].y}px)`, color: RUNNS_TILT[i].accent ? accent : undefined }}
      >
        {ch}
      </span>
    ))}
  </span>
);

// Placeholder mark until the pharmacy product has its own logo: a capsule.
/**
 * Dosebooks' mark: a bin card (stock record with tick-box rows) whose bottom
 * edge is a receipt tear, so it reads as both inventory and point of sale.
 * White on the product's magenta rounded square.
 */
export const DosebooksMark = ({ size = 40, accent = '#961451' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="9" fill={accent} />
    <path
      d="M9 8.5a2.5 2.5 0 0 1 2.5-2.5h17a2.5 2.5 0 0 1 2.5 2.5V31l-2.75 2.2-2.75-2.2-2.75 2.2-2.75-2.2-2.75 2.2-2.75-2.2-2.75 2.2L9 31z"
      fill="#fff"
    />
    <path d="M9 12.5h22" stroke={accent} strokeWidth="1.6" />
    <rect x="12" y="16" width="3.4" height="3.4" rx="0.8" fill={accent} />
    <path d="M18 17.7h10" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
    <rect x="12" y="21.5" width="3.4" height="3.4" rx="0.8" fill={accent} />
    <path d="M18 23.2h7" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
    <path d="M12 27.8h16" stroke={accent} strokeWidth="1.2" strokeDasharray="1.6 1.6" />
  </svg>
);

export const DosebooksLogo = ({ size = 40, name = 'Dosebooks', color = '#ffffff', accent = '#961451' }) => (
  <span className="inline-flex items-center gap-2.5 font-extrabold" style={{ color, fontSize: size * 0.55, height: size }} role="img" aria-label={name}>
    <DosebooksMark size={size} accent={accent} />
    <span aria-hidden="true">{name}</span>
  </span>
);

export const SuiteLogo = ({ product, size = 40 }) => {
  switch (product.id) {
    case 'kopkad': return <KopkadLogo size={size} />;
    case 'coopx': return <CoopXLogo size={size} />;
    case 'runns': return <RunnsWordmark size={size} accent={product.colors.accent} />;
    default: return <DosebooksLogo size={size} name={product.name} accent={product.colors.accent} />;
  }
};
