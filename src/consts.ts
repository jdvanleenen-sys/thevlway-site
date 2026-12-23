export const SITE_NAME = 'AI the vL Way';
export const SITE_DESCRIPTION =
  'Simple AI systems for the office work behind the job, built around the way you already work.';
export const OWNER_NAME = 'Jeff van Leenen';
export const OWNER_LOCATION = 'Calgary, Alberta';

export const YOUTUBE_URL = 'https://www.youtube.com/@thevLway';
// Robo-Intern, the game Bip and Bit come from. thevlway.com/play forwards here (the short "Bip's First Day" names it).
export const ROBO_INTERN_URL = 'https://claude.ai/code/artifact/52eee8c6-a5c2-401c-a2a0-8630848288ef';

export const CONTACT_EMAIL = 'contact@thevlway.com';
// Cloudflare Web Analytics beacon for thevlway.com (cookieless; site added 2026-12-19). Public by design: it ships in every page.
export const CF_ANALYTICS_TOKEN = 'bb3a0a68260e4be4adaa604a7691108a';
// Stripe payment links on Jeff's Stripe account "AI the vL Way - Edubaware" (checked live 2026-12-11).
export const EDUBAWARE_CHECKOUT_URL = 'https://buy.stripe.com/00w8wO1AsdHyf5O9kA8Vi01';
export const EDUBAWARE_FOUNDING_SEATS = 'five';
export const EDUBAWARE_FOUNDING_SEATS_START = 'Five';
export const EDUBAWARE_PAGE_URL = 'https://thevlway.com/edubaware/';
// Paid affiliate link. Render it through AffiliateLink.astro or DOOR_LINKS so rel="sponsored" and the disclosure stay with it.
export const CLIEF_NOTES_AFFILIATE_URL =
  'https://www.skool.com/cliefnotes/about?ref=9b87167cad844357b07892d1da8b1c51';
export const CLIEF_NOTES_DISCLOSURE = "I'm a Clief Notes affiliate and earn a commission if you upgrade.";
// Learners and Teams are separate offers with separate prices. Names and prices mirror C:\GitHub\ai-the-vl-way\_shared\facts.md.
export const EDUBAWARE_PRICE = '$97 USD';
export const EDUBAWARE_PRICE_AMOUNT = '97';
export const TEAMS_PRICE = '$30 USD';
export const EDUBAWARE_REFUND_DAYS = 'seven';
// Where buyers land after paying (Stripe after_completion redirect, 2026-12-11), and where they sign in.
export const WELCOME_LEARNERS_PATH = '/welcome/learners/';
export const WELCOME_TEAMS_PATH = '/welcome/teams/';
export const EDUBAWARE_APP_URL = 'https://chat.eduba.io/';
export const TEAMS_REFUND_DAYS = 'seven';
// Stripe customer portal (config bpc_1UoUriAqiCS2bF1srMyZx5oc, live 2026-12-19): card, invoices, cancel; Teams can change seat count.
export const BILLING_PORTAL_URL = 'https://billing.stripe.com/p/login/cNi00i3IAavm0aUdAQ8Vi00';
export const TEAMS_PATH = '/teams/';
export const TEAMS_EMAIL_URL = `mailto:${CONTACT_EMAIL}?subject=TEAMS`;
export const TEAMS_CHECKOUT_URL = 'https://buy.stripe.com/cNi00i3IAavm0aUdAQ8Vi00';
// One-hour paid call (Jeff, 2026-12-10). Booked and paid on Cal.com, account thevlway (2026-12-11).
export const CALL_RATE = '$325 USD';
export const CALL_PATH = '/call/';
export const BOOK_CALL_URL = 'https://cal.com/thevlway/call';
export const OWNER_AUTHORITY =
  "I have been a teacher for over 30 years. Today I am an executive at a home building company, where I build the AI workflows and tools our staff use and have started teaching them AI. I am one of Jake Van Clief's 7 Masters of ICM and have won three ICM competitions.";
export const ICM_PAPER_URL = 'https://arxiv.org/abs/2603.16021';
export const ICM_PLAIN = 'ICM is a way of setting up folders and files that show AI where to look.';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/teams/', label: 'Teams' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
  { href: '/call/', label: 'Book a call' },
] as const;

interface DoorLink {
  href: string;
  label: string;
  rel?: 'sponsored';
}

// The 2 doors in the shared menu and footer.
export const DOOR_LINKS: readonly DoorLink[] = [
  { href: '/edubaware/', label: 'Learners' },
  { href: CLIEF_NOTES_AFFILIATE_URL, label: 'Clief Notes (affiliate link)', rel: 'sponsored' },
];
