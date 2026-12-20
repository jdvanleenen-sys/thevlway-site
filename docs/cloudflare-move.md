# Moving thevlway.com to Cloudflare

Plan, 2026-12-19. Nothing here has been done yet. Each step says who does it.

## Why

- Cloudflare can add response headers to every page; GitHub Pages cannot. Two of the agent-ready fixes
  (Link headers, Markdown for agents) need this.
- An EdubaWare workspace can publish to Cloudflare through the secrets proxy (proven by the 90 website
  launch test). That is the route to editing and publishing this site from EdubaWare later.

## What exists today (checked 2026-12-19)

| Part | Today |
|---|---|
| Domain registrar and DNS | Namecheap (nameservers dns1/dns2.registrar-servers.com) |
| Site hosting | GitHub Pages, built by `.github/workflows/deploy.yml` on every push to `main` |
| Email to contact@thevlway.com | Namecheap email forwarding (MX eforward1 to 5.registrar-servers.com) |
| Cloudflare | Account exists; only Web Analytics for this site |

DNS records found by lookup (Namecheap's Advanced DNS screen is the full list; check it before step 4):

| Name | Type | Value |
|---|---|---|
| thevlway.com | A | 185.199.108.153, .109.153, .110.153, .111.153 (GitHub Pages) |
| www | CNAME | jdvanleenen-sys.github.io |
| thevlway.com | MX | eforward1, 2, 3 (10), eforward4 (15), eforward5 (20) .registrar-servers.com |
| thevlway.com | TXT | v=spf1 include:spf.efwd.registrar-servers.com ~all |
| thevlway.com | TXT | google-site-verification=XBEkvk4KKiqYJgGzkIMC5BcghPrzoZw0wPI-lzXcsEQ (Search Console) |

None found: AAAA, DMARC, DKIM at common names, DNSSEC (DS). Confirm DNSSEC is off in Namecheap before
moving nameservers; if it is on, turn it off first.

## The email risk

Namecheap's free forwarding is set up inside Namecheap. Unverified, but likely: it stops working once the
domain's nameservers leave Namecheap, even if the MX records are copied. Plan: replace it with
Cloudflare Email Routing (free), which forwards contact@thevlway.com to the same inbox. Before step 4, note
where contact@ forwards today (Namecheap > Domain > Redirect Email).

## Steps

1. **Build on Cloudflare, beside the live site (Claude).** Add `wrangler.jsonc` (assets directory `dist`,
   no Worker code) and `public/_headers` (the Link header). Connect the repo in Cloudflare with Workers
   Builds, production branch `main`, build command `npm run build`. The Cloudflare build token stays in
   Cloudflare, not in GitHub. Result: the site at a workers.dev address while thevlway.com is unchanged.
   Static asset requests are free.
2. **Check the copy (Claude).** All 40 pages answer, trailing slashes behave as today, /play/ and /4-files/
   still forward, the welcome pages work, the Link header is present, `npm run check:prices` passes.
3. **Add the domain to Cloudflare, free plan (Jeff, with Claude watching).** Cloudflare imports the DNS
   records; compare them with the table above line by line. Set up Email Routing for contact@ and verify
   the destination inbox.
4. **Switch nameservers at Namecheap (Jeff).** Namecheap > Domain > Nameservers > Custom DNS, the two
   Cloudflare gives. Takes minutes to a day to spread.
5. **Point the domain at the Worker (Claude or Jeff).** Add thevlway.com and www as custom domains on the
   Worker. Then check: home page 200 with `server: cloudflare`, the HTTPS certificate, a Stripe buy link
   round trip to /welcome/, an email to contact@ arrives.
6. **Retire GitHub Pages after one quiet week (Claude, with Jeff's OK).** Turn off the Pages workflow,
   remove `public/CNAME`. Until then GitHub Pages stays up as the fallback.

## Rollback

Until step 6, the GitHub Pages site stays live. If something breaks after step 5, set the Cloudflare DNS
records back to the GitHub Pages A records and www CNAME above (proxy off): minutes, not a day. Moving the
nameservers back to Namecheap is the last resort, since that takes up to a day.

## Decision for Jeff: Markdown for agents

Cloudflare's built-in Markdown for agents needs a paid plan (Pro or higher, per Cloudflare's docs read
2026-12-19). Two ways:

- Pay for Pro on this domain and switch the setting on.
- Stay free: the build writes a Markdown copy of each page, and a few lines of Worker code return it when
  an agent asks for Markdown. Those requests count against the free Worker request allowance (check the current limit before choosing).

## After the move

The agent-ready fixes worth doing: Link headers, Markdown for agents, a small AI catalog listing the two
offers, the blog and the contact page. Skipped on purpose: API catalog, MCP server card, DNS-AID and
WebMCP, since the site has no API, MCP server or agent.
