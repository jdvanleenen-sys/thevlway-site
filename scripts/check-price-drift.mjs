// Checks that prices and Stripe links agree across the three places they live:
// src/consts.ts (the site), ai-the-vl-way/_shared/facts.md (the source of truth), and live Stripe.
// Usage: node scripts/check-price-drift.mjs [path/to/facts.md]
// The Stripe part runs only when STRIPE_READ_KEY holds a restricted key with read access to
// Payment Links and Prices. The key is read from the environment and never written anywhere.
import { readFileSync } from 'node:fs';

const FACTS_DEFAULT = '../ai-the-vl-way/_shared/facts.md';
const factsPath = process.argv[2] ?? FACTS_DEFAULT;
const consts = readFileSync('src/consts.ts', 'utf8');
const facts = readFileSync(factsPath, 'utf8');
const failures = [];

function readConst(name) {
  const match = consts.match(new RegExp(`export const ${name} = '([^']*)'`));
  if (!match) throw new Error(`${name} not found in src/consts.ts`);
  return match[1];
}

function centsFromPrice(text) {
  return Math.round(Number(text.replace(/[^0-9.]/g, '')) * 100);
}

const offers = [
  { name: 'Learners', url: readConst('EDUBAWARE_CHECKOUT_URL'), cents: centsFromPrice(readConst('EDUBAWARE_PRICE')), welcome: readConst('WELCOME_LEARNERS_PATH') },
  { name: 'Teams', url: readConst('TEAMS_CHECKOUT_URL'), cents: centsFromPrice(readConst('TEAMS_PRICE')), welcome: readConst('WELCOME_TEAMS_PATH') },
];
const portalUrl = readConst('BILLING_PORTAL_URL');

function checkFacts() {
  const strip = (url) => url.replace(/^https:\/\//, '');
  for (const offer of offers) {
    if (!facts.includes(strip(offer.url))) failures.push(`${offer.name} checkout link in consts.ts is not in facts.md`);
    const dollars = `$${offer.cents / 100}`;
    if (!facts.includes(dollars)) failures.push(`${offer.name} price ${dollars} in consts.ts is not in facts.md`);
  }
  if (!facts.includes(strip(portalUrl))) failures.push('Billing page link in consts.ts is not in facts.md');
}

async function stripeGet(path, key) {
  const response = await fetch(`https://api.stripe.com/v1/${path}`, { headers: { Authorization: `Bearer ${key}` } });
  if (!response.ok) throw new Error(`Stripe ${path} answered ${response.status}`);
  return response.json();
}

async function checkStripe(key) {
  const links = await stripeGet('payment_links?active=true&limit=100', key);
  for (const offer of offers) {
    const link = links.data.find((item) => item.url === offer.url);
    if (!link) {
      failures.push(`${offer.name} checkout link is not an active Stripe Payment Link`);
      continue;
    }
    const items = await stripeGet(`payment_links/${link.id}/line_items`, key);
    const amount = items.data[0]?.price?.unit_amount;
    if (amount !== offer.cents) failures.push(`${offer.name}: Stripe charges ${amount} cents, consts.ts says ${offer.cents}`);
    const redirect = link.after_completion?.redirect?.url ?? '';
    if (!redirect.endsWith(offer.welcome)) failures.push(`${offer.name}: Stripe redirects to "${redirect}", expected ${offer.welcome}`);
  }
}

checkFacts();
const key = process.env.STRIPE_READ_KEY;
if (key) await checkStripe(key);
else console.log('STRIPE_READ_KEY not set: checked consts.ts against facts.md only.');

if (failures.length) {
  failures.forEach((line) => console.log(`FAIL ${line}`));
  process.exit(1);
}
console.log(`PASS prices and links agree (${key ? 'site, facts and live Stripe' : 'site and facts'})`);
