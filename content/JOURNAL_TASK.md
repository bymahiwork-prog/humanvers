# Daily Journal task: how to write and publish the day's posts

This file is the playbook for the scheduled "Humanverse daily blog" task. Each run starts fresh, so everything it needs is here.

## What to do on each run

1. Work out today's date in India (Asia/Kolkata), as YYYY-MM-DD.
2. Open `content/journal-calendar.json`. Find every entry with `"status": "planned"` and a `date` on or before today. Those are due. Usually that is 1 or 2 posts. If one was missed on an earlier day, write it too, but never more than 3 in one run.
3. If nothing is due, stop: change nothing, push nothing.
4. For each due entry, write one post (rules below) and save it as `content/journal/<slug>.json`.
5. In the calendar entry, set `"status": "published"` and `"slug": "<slug>"`. Keep the entry's planned `date`; the post's own `date` is the day it is actually published.
6. Build, check, commit and push (see "Publishing").

## The post file

Each post is one JSON file with exactly these fields (see the three existing files in `content/journal/` for full examples):

```json
{
  "slug": "lowercase-words-with-hyphens",
  "title": "The calendar title, word for word",
  "seoTitle": "A shorter version under 60 characters",
  "description": "One or two sentences, 120-160 characters, for Google and social previews.",
  "category": "One of: Social media | SEO & GEO | Ads | Product brands | Restaurants & bars | Hospitality | Events | Brand growth",
  "date": "YYYY-MM-DD (today)",
  "readMins": 5,
  "image": "/work/photoshoots/<file>.jpg",
  "imageAlt": "Plain description of the image",
  "intro": "Two or three sentences that state the answer or the promise of the post.",
  "body": [ { "h2": "Section heading", "paras": ["..."], "list": ["..."] } ],
  "faqs": [ { "q": "A question people search", "a": "A direct two or three sentence answer." } ],
  "related": ["service-slug", "service-slug"]
}
```

- `slug`: from the title, short (4-8 words), no dates, unique in `content/journal/`.
- `category` maps from the calendar `pillar`: Social media & content → Social media; Google, SEO & AI search → SEO & GEO; Ads → Ads; Product & D2C brands → Product brands; Restaurants & bars → Restaurants & bars; Hotels & hospitality → Hospitality; Events & catering → Events; Launches & growing a brand → Brand growth.
- `related`: 1-2 of these service slugs only: `social-media-marketing`, `seo-geo-aeo`, `meta-google-ads`, `website-design`, `ai-video-content`, `brand-growth-strategy`.
- `image`: pick one that fits from `public/work/photoshoots/` (food and drink shoots) or `public/work/grids/` (Instagram grids). Do not use `public/about/` images. Avoid using the same image as the previous 2 posts.
- `body`: 5-7 sections. Each section is an `h2` plus `paras` (1-3 short paragraphs) and/or a `list`. 700-1,100 words in total. `readMins` = words ÷ 200, rounded.
- `faqs`: 2-3 questions that people actually type into Google, answered directly.

## Writing rules (these matter more than volume)

Google penalises mass-produced pages written mainly to rank ("scaled content abuse"). Every post must be genuinely useful on its own.

- Write for business owners and marketers across F&B, hospitality, events and product/D2C brands, in India and abroad. Humanverse is not a café agency: unless the title is about a specific industry, use examples from a mix of industries (a product brand, a hotel, an event company, a restaurant), not cafés by default. Plain, warm English. Short sentences. No jargon without a one-line explanation.
- Give practical steps, checklists, examples and templates someone can use today. Lead each section with its point.
- Never invent statistics, studies, percentages, prices, client results or quotes. If a number is not below, do not use one.
- Only these Humanverse facts may be used, and only where they genuinely fit:
  - Effortless Events: Google Ads brought 200 conversations in the first 30 days.
  - Humanverse built REZORA's UK Shopify store, and the websites for Seezen Coffee House and Effortless Events.
  - Humanverse runs Instagram for Seezen Coffee House and IBCA, and shoots food and drink content on location.
  - Humanverse works with F&B, hospitality, events and product brands worldwide.
- Do not name competitors. Do not claim to be "the best" or "number one". Do not promise rankings or results.
- No two posts may read alike: check the last 5 posts in `content/journal/` and use a different structure and opening.
- Do not copy text from other websites. Write it fresh.
- End the last section with one natural line inviting the reader to book a free audit with Humanverse (no hard sell).

## Publishing

The repo is `bymahiwork-prog/humanvers` (Next.js, deployed by Vercel from `main`). Read `AGENTS.md` first.

1. Validate every new JSON file parses and has every field above.
2. Build locally. Google Fonts cannot be reached from the sandbox, so temporarily stub them in `app/layout.tsx`: back the file up, remove the `next/font/google` import and replace each `Inter(...)`, `Inter_Tight(...)`, `Cormorant_Garamond(...)` and `Unbounded(...)` call with `{ variable: "" }`. Run `npx next build`. Then restore `app/layout.tsx` exactly from the backup. Never commit the stub.
3. If the build fails, fix the post (not the site code) and build again. If it still fails, do not push; report what failed.
4. Commit only `content/journal/` and `content/journal-calendar.json`, with the message `Journal: <title of each post>`. Use the commit author `Claude <noreply@anthropic.com>` and end the message with the attribution lines the session gives you.
5. Push to `main`. Wait about 2 minutes, then check the deploy with `gh api repos/bymahiwork-prog/humanvers/commits/main/status`. If a Vercel check failed, push an empty commit titled `Retrigger deploy` once.
6. Report: the titles published, their URLs on https://www.humanverseai.in/journal/<slug>, and anything that went wrong.
