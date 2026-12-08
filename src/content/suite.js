/**
 * The Kopkad Suite: the products shown in the home page's hero and, one by one,
 * in their own sections further down.
 *
 * Each product has:
 * - `href`: its home page. Products with their own site open it; products whose
 *   home is this page (Kopkad) or that have no site yet (Dosebooks) scroll to
 *   their section.
 * - `section`: the id of its section on this page (overview and offerings).
 * - `colors`: the product's own brand colours, used for its tile and section.
 *
 * Status:
 * - 'live': people use it today.
 * - 'soon': built or in build, not open to the public yet. Do not add dates,
 *   prices or claims the product does not meet yet.
 *
 * The pharmacy product's name is only set here (NAME_NEW_PRODUCT), so renaming it
 * is a one-line change.
 */
export const NAME_NEW_PRODUCT = 'Dosebooks';

export const SUITE_CONTACT = 'support@kopkad.ng';

export const RUNNS_URL = import.meta.env.VITE_RUNNS_URL || 'https://runns.kopkad.ng';
export const COOP_URL = import.meta.env.VITE_COOP_URL || 'https://cooperative.kopkad.ng';

export const SUITE_PRODUCTS = [
  {
    id: 'kopkad',
    name: 'Kopkad',
    tagline: 'Know your money. Grow your wealth.',
    audience: 'For individuals, merchants and savings agents',
    status: 'live',
    href: '#kopkad',
    section: 'kopkad',
    colors: { bg: '#155e75', accent: '#fb923c', ink: '#ffffff' },
  },
  {
    id: 'coopx',
    name: 'CoopX',
    tagline: 'Run a cooperative end to end.',
    audience: 'For cooperative societies',
    status: 'live',
    href: COOP_URL,
    section: 'coopx',
    colors: { bg: '#431407', accent: '#f97316', ink: '#ffffff' },
  },
  {
    id: 'runns',
    name: 'Runns',
    tagline: 'Your market runs, done for you.',
    audience: 'For busy families and the agents who shop for them',
    status: 'soon',
    statusLabel: 'Launching in Uyo',
    href: RUNNS_URL,
    section: 'runns',
    colors: { bg: '#075e54', accent: '#25d366', ink: '#ffffff' },
    overview:
      'Send your market list and a verified agent near you buys it at the market and brings it to your gate. '
      + 'You approve any price change from your phone, and your money is held safe until you have your items.',
    offerings: [
      { title: 'Send your list your way', desc: 'Type it, snap a photo of a handwritten list, attach a file or record a voice note.' },
      { title: 'A verified agent near you', desc: 'Agents are ID-checked. Only agents close enough to serve you are shown, so delivery is fast and cheap.' },
      { title: 'You approve every change', desc: 'If a price goes up, the agent sends a photo and asks you first. Nothing extra is bought without your OK.' },
      { title: 'Money held safe', desc: 'The agent gets the money in parts, each part backed by photos and prices you can see. What is not spent comes back to you.' },
      { title: 'Live tracking and chat', desc: 'Follow your agent on the map, chat or call them, and send a note for a favourite seller.' },
      { title: 'A PIN at your gate', desc: 'Check your items first, then give the agent your delivery PIN. The order is only complete when you do.' },
    ],
    cta: 'Visit Runns',
    secondary: { label: 'Become an agent', href: `${RUNNS_URL}/become-an-agent` },
  },
  {
    id: 'dosebooks',
    name: NAME_NEW_PRODUCT,
    tagline: 'Know what is on your shelf.',
    audience: 'For pharmacies, patent medicine stores and shops',
    status: 'soon',
    statusLabel: 'Coming soon',
    href: '#dosebooks',
    section: 'dosebooks',
    colors: { bg: '#312e81', accent: '#a5b4fc', ink: '#ffffff' },
    overview:
      'Know what is on your shelf and what is about to expire. Starting with shops in Akwa Ibom.',
    offerings: [
      { title: 'Stock by batch', desc: 'Record every batch you receive, so you always know what you have and where it came from.' },
      { title: 'Expiry alerts', desc: 'See what expires soon and sell it first, before it becomes a loss.' },
      { title: 'Low-stock alerts', desc: 'Know what to reorder before a customer asks for something you have run out of.' },
      { title: 'A counter that works offline', desc: 'Keep selling when the network is down; sales sync when it is back.' },
    ],
    cta: 'Ask to be a pilot shop',
    mail: `${NAME_NEW_PRODUCT} pilot`,
  },
];
