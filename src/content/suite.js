/**
 * The Kopkad Suite: the products shown in the home page's hero band and, one
 * by one, in their own sections below it. kopkad.ng keeps each product short;
 * the full detail lives on each product's own site.
 *
 * Each product has:
 * - `href`: its home page (its own site, or `#section` when it has none yet).
 * - `section`: the id of its section on this page.
 * - `colors`: the product's brand colours (`bg` panel and section, `accent`).
 * - `art`: 3D illustrations from Microsoft Fluent Emoji (MIT; public/suite/,
 *   licence in public/LICENSE-fluent-emoji.txt). Decorative only.
 *
 * Status:
 * - 'live': people use it today.
 * - 'soon': built or in build, not open to the public yet. Do not add dates,
 *   prices or claims the product does not meet yet.
 *
 * The pharmacy product's name is only set here (NAME_NEW_PRODUCT).
 */
export const NAME_NEW_PRODUCT = 'Dosebooks';

export const SUITE_CONTACT = 'support@kopkad.ng';

export const APP_URL = import.meta.env.VITE_APP_URL || 'https://app.kopkad.ng';
export const COOP_URL = import.meta.env.VITE_COOP_URL || 'https://cooperative.kopkad.ng';
export const RUNNS_URL = import.meta.env.VITE_RUNNS_URL || 'https://runns.kopkad.ng';

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
const art = (...names) => names.map((n) => `/suite/${n}.webp`);

export const SUITE_PRODUCTS = [
  {
    id: 'kopkad',
    name: 'Kopkad',
    tagline: 'Know your money. Grow your wealth.',
    short: 'Plan every income, save with interest and track your spending.',
    audience: 'For savers, merchants and savings agents',
    status: 'live',
    href: APP_URL,
    hrefLabel: host(APP_URL),
    section: 'kopkad',
    colors: { bg: '#155e75', accent: '#fdba74' },
    art: art('money_bag', 'chart_increasing', 'coin'),
    overview:
      'Kopkad shows you where your money goes and helps you grow it: Wealth Builder splits every income before you spend, '
      + 'your savings earn interest, and free money lessons teach the habits that build wealth.',
    offerings: [
      { title: 'Wealth Builder', desc: 'Split every income into Living, Savings and Give before you spend, and keep to a daily budget.' },
      { title: 'Savings that earn interest', desc: 'No commission to save. Interest accrues daily and is paid monthly; 10% withholding tax applies.' },
      { title: 'Locked Savings', desc: 'Lock money for 3 to 12 months at a fixed rate set when you open the plan.' },
      { title: 'Expense tracking', desc: 'Log income and spending in seconds and get your own money statements.' },
      { title: 'Thrift groups', desc: 'Join a digital ajo or esusu with a link and pay each slot by card, transfer or wallet.' },
      { title: 'Kopkad Pay for merchants', desc: 'Your phone is the POS. Customers pay from their wallet by reading out an SMS code.' },
    ],
    cta: 'Open Kopkad',
    secondary: { label: 'Create a free account', href: `${APP_URL}/signup` },
  },
  {
    id: 'coopx',
    name: 'CoopX',
    tagline: 'Run a cooperative end to end.',
    short: 'Member wallets, contributions and loans for cooperative societies.',
    audience: 'For cooperative societies',
    status: 'live',
    href: COOP_URL,
    hrefLabel: host(COOP_URL),
    section: 'coopx',
    colors: { bg: '#431407', accent: '#fb923c' },
    art: art('handshake', 'ledger', 'coin'),
    overview:
      'CoopX gives a cooperative society one place for its members, their money and its records, '
      + 'with a free yourname.kopkad.ng address from the day you sign up.',
    offerings: [
      { title: 'Member wallets', desc: 'Every member gets a wallet with their own 10-digit account number, funded by bank transfer.' },
      { title: 'Thrift contributions', desc: 'Run rotating contribution groups and credit payouts straight to member wallets.' },
      { title: 'Loans', desc: 'Issue and track member loans with interest, repayment schedules and manager approval.' },
      { title: 'Pay for what you use', desc: 'Pick only the services you need and pay the sum of their monthly prices.' },
    ],
    cta: 'Visit CoopX',
  },
  {
    id: 'runns',
    name: 'Runns',
    tagline: 'Your market runs, done for you.',
    short: 'Send your market list; a verified agent near you shops and delivers it.',
    audience: 'For busy families and the agents who shop for them',
    status: 'soon',
    statusLabel: 'Launching in Uyo',
    href: RUNNS_URL,
    hrefLabel: host(RUNNS_URL),
    section: 'runns',
    colors: { bg: '#075e54', accent: '#25d366' },
    art: art('basket', 'tomato', 'motor_scooter', 'hot_pepper'),
    overview:
      'Send your market list and a verified agent near you buys it at the market and brings it to your gate. '
      + 'You approve any price change from your phone, and your money is held safe until you have your items.',
    offerings: [
      { title: 'Send your list your way', desc: 'Type it, snap a handwritten list, attach a file or record a voice note.' },
      { title: 'An agent near you', desc: 'Agents are ID-checked, and only agents close enough to serve you are shown.' },
      { title: 'You approve every change', desc: 'If a price goes up, the agent sends a photo and asks you first.' },
      { title: 'Money held safe', desc: 'The agent is paid in parts against photos and prices you can see. What is not spent comes back.' },
      { title: 'Live tracking and chat', desc: 'Follow your agent on the map, chat or call, and name a favourite seller.' },
      { title: 'A PIN at your gate', desc: 'Check your items, then give the agent your delivery PIN to complete the order.' },
    ],
    cta: 'Visit Runns',
    secondary: { label: 'Become an agent', href: `${RUNNS_URL}/become-an-agent` },
  },
  {
    id: 'dosebooks',
    name: NAME_NEW_PRODUCT,
    tagline: 'Know what is on your shelf.',
    short: 'Stock by batch and expiry alerts for pharmacies and shops.',
    audience: 'For pharmacies, patent medicine stores and shops',
    status: 'soon',
    statusLabel: 'Coming soon',
    href: '#dosebooks',
    section: 'dosebooks',
    colors: { bg: '#312e81', accent: '#c7d2fe' },
    art: art('pill', 'adhesive_bandage', 'calendar'),
    overview: 'Know what is on your shelf and what is about to expire. Starting with shops in Akwa Ibom.',
    offerings: [
      { title: 'Stock by batch', desc: 'Record every batch you receive, so you know what you have and where it came from.' },
      { title: 'Expiry alerts', desc: 'See what expires soon and sell it first, before it becomes a loss.' },
      { title: 'Low-stock alerts', desc: 'Know what to reorder before a customer asks for something you have run out of.' },
      { title: 'A counter that works offline', desc: 'Keep selling when the network is down; sales sync when it is back.' },
    ],
    cta: 'Ask to be a pilot shop',
    mail: `${NAME_NEW_PRODUCT} pilot`,
  },
];

/** Questions about the suite as a whole; product detail lives on each product's site. */
export const SUITE_FAQS = [
  {
    q: 'What is the Kopkad Suite?',
    a: 'A family of products built by one team in Uyo: Kopkad for personal money and merchants, CoopX for cooperative societies, Runns for market shopping, and a stock and expiry tool for pharmacies that is coming soon. Each product has its own site and account.',
  },
  {
    q: 'What is Kopkad?',
    a: 'Kopkad is a financial intelligence and wealth growth app: plan every income with Wealth Builder, save with interest, lock money for your goals, track your spending and learn the habits that build wealth. Merchants and savings agents use it too. Everything it does is on app.kopkad.ng.',
  },
  {
    q: 'What is Runns?',
    a: 'Runns is market shopping done for you, launching in Uyo. You send your list, a verified agent near you buys it and brings it to your gate, and you approve any price change. Your money is held safe and released to the agent in parts against photos of what they bought; what is not spent comes back to you.',
  },
  {
    q: 'Is my money safe?',
    a: 'Payments go through licensed payment providers and money moves to and from verified bank accounts. Kopkad is a technology company, not a bank. Each product explains how it handles your money on its own site.',
  },
  {
    q: 'How do I reach the team?',
    a: 'Email support@kopkad.ng or call 09079095259. We are at 4A Akpabio Street, Uyo, Akwa Ibom State.',
  },
];
