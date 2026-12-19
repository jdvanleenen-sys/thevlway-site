# AGENTS.md — thevlway-site

Extends `C:\GitHub\AGENTS.md` (Jeff's vibe-code rules). Nothing here overrides them.

## What this is
The website for AI the vL Way at thevlway.com: one home page and a blog. The blog is where
stage 9 of the production line (`Jeff-HQ/40 Factory/production-line/`) publishes a post
behind every video. Owner facts (site, blog home) live in that line's `_config/my-line.md`.

## Stack
- Astro 7, static output. No server, no database, no logins, no secrets.
- Hosting: GitHub Pages via `.github/workflows/deploy.yml`, on push to `main`.
- Domain: `public/CNAME` = thevlway.com (registrar: Namecheap).
- Brand tokens: `src/styles/global.css`, sourced from `90 Jeff Standards/brand-ai-the-vl-way.md`.
  Change colours there first, then here.

## Layout
| Path | Job |
|---|---|
| `src/consts.ts` | Site name, owner, Clief Notes, EdubaWare and YouTube URLs, nav. The only place links live |
| `src/content.config.ts` | The blog post contract (frontmatter schema). A post missing a field fails the build |
| `src/content/blog/*.md` | One file per post. The filename is the URL slug |
| `src/lib/posts.ts` | Published posts, newest first; drafts excluded everywhere |
| `src/layouts/Base.astro` | Head, meta, header, footer |
| `src/pages/` | Home, blog index, post template, RSS feed |

## Adding a post (what stage 9 does)
1. Write `src/content/blog/<keyword-slug>.md` with `title`, `description` (50-170 chars),
   `pubDate`, `keyword`, and `youtubeId` if a video is behind it.
2. `npm run check && npm run build` must pass.
3. Branch, commit, merge to `main`, push. The workflow deploys; the sitemap and feed update themselves.

## Copy rules
Page copy follows `_business-plan/doctrine.md` lead order. No em dashes, numbers as words in a sentence
(digits only for prices, data and step, week or session labels; `scripts/check-site-clarity.mjs`
check 37), no emojis, specific CTAs. Prices live only in `src/consts.ts`: Learners is $97 USD a
month, Teams is $30 USD per seat a month (Jeff, 2026-11-24).

## Names and prices come from the build
Leg names, prices and what is never said live in `C:\GitHub\ai-the-vl-way\_shared\facts.md`. `src/consts.ts` mirrors it;
change facts.md first, then run `npm run check:prices` (compares consts.ts with facts.md, and with live
Stripe when `STRIPE_READ_KEY` holds a restricted read-only key in the environment; never in a file). Leg 1 is **AI the vL Way for Learners** (said in full once per page, then Learners),
Leg 2 is **AI the vL Way for Teams** (Jeff, 2026-11-29). The `/edubaware/` URL stays.
