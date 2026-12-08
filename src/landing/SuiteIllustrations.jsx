import React from 'react';

/**
 * Illustrations for the Kopkad Suite, in the flat style of the page's original
 * illustrations: Kopkad's and CoopX's are the ones kopkad.ng already used;
 * Runns and the pharmacy product have their own in the same style. Decorative
 * only (the product's name and text carry the meaning). No background, so they
 * sit on each product's colour.
 */

export const KopkadArt = ({ className = '' }) => (
  <svg viewBox="0 0 480 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
    <rect x="140" y="20" width="200" height="360" rx="28" fill="#0e4f63" />
    <rect x="148" y="36" width="184" height="328" rx="20" fill="#f0fdff" />
    <rect x="148" y="36" width="184" height="36" rx="20" fill="#155e75" />
    <circle cx="240" cy="54" r="6" fill="#0e4f63" />
    <rect x="156" y="80" width="168" height="48" rx="10" fill="#155e75" />
    <text x="172" y="100" fontSize="10" fill="#a5f3fc" fontFamily="sans-serif">Total Savings</text>
    <text x="172" y="118" fontSize="14" fill="white" fontWeight="bold" fontFamily="sans-serif">₦485,000</text>
    <rect x="156" y="138" width="78" height="60" rx="10" fill="#fff7ed" />
    <circle cx="175" cy="158" r="10" fill="#fed7aa" />
    <text x="168" y="162" fontSize="10" fill="#c2410c" fontFamily="sans-serif">₦</text>
    <text x="162" y="178" fontSize="8" fill="#9a3412" fontFamily="sans-serif">Collected</text>
    <text x="162" y="190" fontSize="10" fill="#c2410c" fontWeight="bold" fontFamily="sans-serif">₦120k</text>
    <rect x="246" y="138" width="78" height="60" rx="10" fill="#f0fdff" />
    <circle cx="265" cy="158" r="10" fill="#a5f3fc" />
    <text x="260" y="162" fontSize="9" fill="#0e7490" fontFamily="sans-serif">+</text>
    <text x="251" y="178" fontSize="8" fill="#164e63" fontFamily="sans-serif">Members</text>
    <text x="258" y="190" fontSize="10" fill="#0e7490" fontWeight="bold" fontFamily="sans-serif">48</text>
    <rect x="156" y="210" width="168" height="90" rx="10" fill="white" />
    <text x="166" y="225" fontSize="8" fill="#6b7280" fontFamily="sans-serif">Monthly Collections</text>
    <rect x="168" y="260" width="18" height="30" rx="3" fill="#155e75" opacity="0.4" />
    <rect x="194" y="248" width="18" height="42" rx="3" fill="#155e75" opacity="0.6" />
    <rect x="220" y="240" width="18" height="50" rx="3" fill="#155e75" />
    <rect x="246" y="245" width="18" height="45" rx="3" fill="#f97316" />
    <rect x="272" y="235" width="18" height="55" rx="3" fill="#155e75" />
    <rect x="298" y="242" width="18" height="48" rx="3" fill="#155e75" opacity="0.7" />
    <rect x="156" y="312" width="168" height="44" rx="10" fill="white" />
    <circle cx="173" cy="334" r="10" fill="#fed7aa" />
    <text x="170" y="338" fontSize="9" fill="#9a3412" fontFamily="sans-serif">A</text>
    <rect x="190" y="328" width="70" height="6" rx="3" fill="#e5e7eb" />
    <rect x="190" y="338" width="50" height="5" rx="2" fill="#e5e7eb" />
    <rect x="282" y="327" width="34" height="14" rx="5" fill="#dcfce7" />
    <text x="286" y="338" fontSize="8" fill="#166534" fontFamily="sans-serif">Paid</text>
    <rect x="30" y="100" width="120" height="56" rx="14" fill="white" opacity="0.95" />
    <circle cx="54" cy="128" r="14" fill="#fed7aa" />
    <text x="48" y="133" fontSize="12" fill="#c2410c" fontFamily="sans-serif">₦</text>
    <text x="76" y="120" fontSize="8" fill="#6b7280" fontFamily="sans-serif">Payment</text>
    <text x="76" y="133" fontSize="10" fill="#111827" fontWeight="bold" fontFamily="sans-serif">₦5,000</text>
    <text x="76" y="144" fontSize="8" fill="#16a34a" fontFamily="sans-serif">✓ Approved</text>
    <rect x="330" y="200" width="120" height="56" rx="14" fill="white" opacity="0.95" />
    <circle cx="354" cy="228" r="14" fill="#d1fae5" />
    <text x="347" y="233" fontSize="14" fill="#059669" fontFamily="sans-serif">↑</text>
    <text x="376" y="220" fontSize="8" fill="#6b7280" fontFamily="sans-serif">Savings Rate</text>
    <text x="376" y="233" fontSize="11" fill="#111827" fontWeight="bold" fontFamily="sans-serif">+24.5%</text>
    <text x="376" y="244" fontSize="8" fill="#6b7280" fontFamily="sans-serif">this month</text>
    <circle cx="60" cy="300" r="8" fill="#f97316" opacity="0.3" />
    <circle cx="420" cy="80" r="12" fill="#155e75" opacity="0.2" />
    <circle cx="400" cy="340" r="6" fill="#f97316" opacity="0.4" />
  </svg>
);

export const CoopXArt = ({ className = '' }) => (
  <svg viewBox="0 20 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
    {/* Ground */}
    <ellipse cx="120" cy="250" rx="100" ry="9" fill="#000" opacity="0.18" />
    {/* === PERSON LEFT === */}
    <path d="M22 168 C18 168 14 172 14 182 L10 234 C10 238 14 240 28 240 L56 240 C70 240 74 238 74 234 L70 182 C70 172 66 168 62 168 Z" fill="#0d9488" />
    <rect x="34" y="154" width="10" height="16" rx="5" fill="#fed7aa" />
    <circle cx="39" cy="140" r="22" fill="#fed7aa" />
    <ellipse cx="39" cy="122" rx="23" ry="14" fill="#92400e" />
    <circle cx="33" cy="143" r="2.5" fill="#44403c" />
    <circle cx="45" cy="143" r="2.5" fill="#44403c" />
    <path d="M34 152 Q39 157 44 152" stroke="#9a3412" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {/* Left arm extended toward center */}
    <path d="M62 182 L90 196 L112 204" stroke="#fed7aa" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Right arm down */}
    <path d="M22 182 L10 198" stroke="#fed7aa" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* === PERSON CENTER === */}
    <path d="M88 172 C84 172 80 176 80 186 L76 238 C76 242 80 244 96 244 L144 244 C160 244 164 242 164 238 L160 186 C160 176 156 172 152 172 Z" fill="#f97316" />
    <rect x="111" y="156" width="12" height="18" rx="6" fill="#c47a3a" />
    <circle cx="117" cy="140" r="24" fill="#c47a3a" />
    <ellipse cx="117" cy="120" rx="26" ry="18" fill="#2d1400" />
    <circle cx="109" cy="143" r="3" fill="#4a2008" />
    <circle cx="125" cy="143" r="3" fill="#4a2008" />
    <path d="M110 154 Q117 160 124 154" stroke="#9a5020" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Both arms extended — center connector */}
    <path d="M152 186 L176 196 L196 192" stroke="#c47a3a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M80 186 L56 194" stroke="#c47a3a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* === PERSON RIGHT === */}
    <path d="M178 162 C174 162 170 166 170 176 L166 228 C166 232 170 234 184 234 L210 234 C224 234 228 232 228 228 L224 176 C224 166 220 162 216 162 Z" fill="#0d9488" />
    <rect x="190" y="148" width="10" height="16" rx="5" fill="#c47a3a" />
    <circle cx="195" cy="134" r="22" fill="#c47a3a" />
    <path d="M174 126 Q195 104 216 126 Q212 114 195 108 Q178 114 174 126 Z" fill="#1c1917" />
    <circle cx="189" cy="137" r="2.5" fill="#44403c" />
    <circle cx="201" cy="137" r="2.5" fill="#44403c" />
    <path d="M190 146 Q195 151 200 146" stroke="#9a5020" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {/* Right arm toward center */}
    <path d="M170 176 L144 192" stroke="#c47a3a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Left arm down */}
    <path d="M216 176 L228 192" stroke="#c47a3a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* === CENTRAL COIN SYMBOL === */}
    <g>
      <circle cx="120" cy="88" r="30" fill="#fef3c7" />
      <circle cx="120" cy="88" r="22" fill="#fbbf24" />
      <text x="113" y="95" fontSize="18" fill="#78350f" fontFamily="sans-serif" fontWeight="800">₦</text>
    </g>
    {/* Sparkle stars */}
    <text x="52" y="72" fontSize="14" fill="#f97316" opacity="0.8" fontFamily="sans-serif">★</text>
    <text x="174" y="66" fontSize="10" fill="#0d9488" opacity="0.7" fontFamily="sans-serif">★</text>
    <text x="18" y="110" fontSize="9" fill="#fbbf24" opacity="0.6" fontFamily="sans-serif">✦</text>
    <text x="210" y="108" fontSize="12" fill="#f97316" opacity="0.5" fontFamily="sans-serif">✦</text>
  </svg>
);

export const RunnsArt = ({ className = '' }) => (
  <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
    <ellipse cx="160" cy="258" rx="124" ry="10" fill="#000" opacity="0.18" />
    {/* Route to the customer's gate */}
    <path d="M36 236 C 86 186, 146 214, 196 154 S 258 98, 270 78" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
    <path d="M270 82 c0 0 -18 -16 -18 -30 a18 18 0 0 1 36 0 c0 14 -18 30 -18 30 z" fill="#25d366" />
    <circle cx="270" cy="52" r="7" fill="#ffffff" />
    {/* Agent */}
    <path d="M92 172 C88 172 84 176 84 186 L80 240 C80 244 84 246 100 246 L140 246 C156 246 160 244 160 240 L156 186 C156 176 152 172 148 172 Z" fill="#25d366" />
    <path d="M108 172 L120 186 L132 172" stroke="#128c7e" strokeWidth="4" strokeLinejoin="round" fill="none" />
    <rect x="114" y="156" width="12" height="18" rx="6" fill="#c47a3a" />
    <circle cx="120" cy="140" r="24" fill="#c47a3a" />
    <path d="M95 134 Q120 104 145 134 Q142 116 120 112 Q98 116 95 134 Z" fill="#1c1917" />
    <circle cx="112" cy="143" r="3" fill="#4a2008" />
    <circle cx="128" cy="143" r="3" fill="#4a2008" />
    <path d="M113 154 Q120 160 127 154" stroke="#9a5020" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M84 188 L70 214" stroke="#c47a3a" strokeWidth="13" strokeLinecap="round" fill="none" />
    <path d="M154 188 L178 206 L196 204" stroke="#c47a3a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Market basket */}
    <path d="M192 202 Q223 150 254 202" stroke="#92400e" strokeWidth="6" fill="none" strokeLinecap="round" />
    <circle cx="206" cy="196" r="12" fill="#ef4444" />
    <circle cx="228" cy="190" r="13" fill="#dc2626" />
    <path d="M224 180 l4 -6 l4 6" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" />
    <ellipse cx="246" cy="194" rx="10" ry="15" fill="#16a34a" transform="rotate(25 246 194)" />
    <path d="M196 188 Q210 168 236 172" stroke="#facc15" strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M250 182 q12 -4 10 12" stroke="#f97316" strokeWidth="7" strokeLinecap="round" fill="none" />
    <path d="M184 202 L262 202 L252 250 L194 250 Z" fill="#b45309" />
    <path d="M190 216 L258 216 M192 230 L256 230 M194 244 L254 244" stroke="#92400e" strokeWidth="3" />
    <path d="M208 202 L206 250 M223 202 L223 250 M238 202 L240 250" stroke="#92400e" strokeWidth="3" />
    {/* Approval on the customer's phone */}
    <rect x="18" y="44" width="134" height="62" rx="14" fill="#ffffff" opacity="0.97" />
    <circle cx="42" cy="75" r="13" fill="#fee2e2" />
    <circle cx="42" cy="77" r="8" fill="#ef4444" />
    <text x="62" y="68" fontSize="10" fill="#111827" fontWeight="bold" fontFamily="sans-serif">Tomatoes +₦300</text>
    <rect x="62" y="78" width="58" height="18" rx="9" fill="#dcfce7" />
    <text x="91" y="91" fontSize="9" fill="#166534" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">Approve</text>
  </svg>
);

export const DosebooksArt = ({ className = '' }) => (
  <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
    <ellipse cx="160" cy="258" rx="124" ry="10" fill="#000" opacity="0.2" />
    {/* Shelf */}
    <rect x="62" y="74" width="196" height="178" rx="12" fill="#e0e7ff" />
    <rect x="62" y="74" width="196" height="16" rx="8" fill="#a5b4fc" />
    <rect x="72" y="146" width="176" height="7" rx="3" fill="#a5b4fc" />
    <rect x="72" y="208" width="176" height="7" rx="3" fill="#a5b4fc" />
    {/* Stock: boxes and bottles by batch */}
    <rect x="80" y="106" width="34" height="40" rx="4" fill="#f87171" />
    <rect x="118" y="114" width="28" height="32" rx="4" fill="#fbbf24" />
    <rect x="150" y="100" width="36" height="46" rx="4" fill="#60a5fa" />
    <path d="M168 114 v18 M159 123 h18" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
    <rect x="190" y="110" width="26" height="36" rx="6" fill="#ffffff" />
    <rect x="193" y="102" width="20" height="10" rx="3" fill="#4338ca" />
    <rect x="220" y="118" width="22" height="28" rx="4" fill="#34d399" />
    <rect x="80" y="170" width="40" height="38" rx="4" fill="#34d399" />
    <rect x="124" y="176" width="30" height="32" rx="4" fill="#f472b6" />
    <rect x="158" y="164" width="26" height="44" rx="6" fill="#ffffff" />
    <rect x="161" y="156" width="20" height="10" rx="3" fill="#4338ca" />
    <rect x="188" y="172" width="54" height="36" rx="4" fill="#fbbf24" />
    <path d="M215 182 v16 M207 190 h16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
    {/* Capsule */}
    <g transform="rotate(-35 54 52)">
      <rect x="30" y="42" width="48" height="20" rx="10" fill="#ffffff" />
      <path d="M54 42 h14 a10 10 0 0 1 0 20 h-14 z" fill="#f87171" />
    </g>
    {/* Expiry alert */}
    <rect x="186" y="26" width="124" height="58" rx="14" fill="#ffffff" opacity="0.97" />
    <rect x="200" y="40" width="26" height="28" rx="5" fill="#eef2ff" />
    <rect x="200" y="40" width="26" height="9" rx="4" fill="#ef4444" />
    <text x="213" y="63" fontSize="10" fill="#312e81" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">14</text>
    <text x="234" y="52" fontSize="9.5" fill="#111827" fontWeight="bold" fontFamily="sans-serif">Expires soon</text>
    <text x="234" y="66" fontSize="8" fill="#6b7280" fontFamily="sans-serif">Batch B-0217</text>
    {/* Low stock */}
    <rect x="14" y="200" width="118" height="44" rx="12" fill="#ffffff" opacity="0.97" />
    <circle cx="32" cy="222" r="6" fill="#f59e0b" />
    <text x="44" y="218" fontSize="9.5" fill="#111827" fontWeight="bold" fontFamily="sans-serif">Low stock</text>
    <text x="44" y="232" fontSize="8" fill="#6b7280" fontFamily="sans-serif">Paracetamol, 6 left</text>
  </svg>
);

export const SuiteArt = ({ product, className = '' }) => {
  switch (product.id) {
    case 'kopkad': return <KopkadArt className={className} />;
    case 'coopx': return <CoopXArt className={className} />;
    case 'runns': return <RunnsArt className={className} />;
    default: return <DosebooksArt className={className} />;
  }
};
