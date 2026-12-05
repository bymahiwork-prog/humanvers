// Full copy for each service page, from the "Humanverse Website — SEO Content" doc.

export type ServicePage = {
  slug: string;
  n: string;
  metaTitle: string;
  metaDescription: string;
  display: [string, string]; // [plain, italic accent]
  h1: string;
  intro: string;
  visual: { k1: string; v1: string; k2: string; v2: string; img?: string; wide?: boolean; mock?: "search" };
  pillarsHeading: [string, string];
  pillars: { n: string; title: string; body: string }[];
  included: string[];
  faqs: { q: string; a: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "social-media-marketing",
    n: "01",
    metaTitle: "Social Media Marketing Agency | Humanverse",
    metaDescription:
      "Instagram and social media management for restaurants, hospitality and D2C brands. Reels, grid design, content calendars and community care.",
    display: ["Feeds people", "stop for."],
    h1: "Social Media Marketing Agency",
    intro:
      "Reels, grids and stories that make people follow, save and walk in. Planned monthly, posted on time, built around what your audience actually watches.",
    visual: {
      k1: "MONTHLY GRID",
      v1: "9-post feed preview",
      img: "/work/grids/seezen.jpg",
      k2: "REEL HOOK",
      v2: "“POV: you found the city’s best brunch”",
    },
    pillarsHeading: ["Content that", "works the algorithm."],
    pillars: [
      { n: "01", title: "Plan", body: "A monthly calendar of reels, carousels and stories mapped to your goals." },
      { n: "02", title: "Create", body: "Shoots, edits and hooks made for saves and shares, not just likes." },
      { n: "03", title: "Grow", body: "Replies, trend jumps and monthly insights on what to post more of." },
    ],
    included: [
      "Monthly content calendar",
      "Agreed number of posts a month",
      "Reel scripting & editing",
      "Grid & feed design",
      "Stories & highlights",
      "Captions & hashtags",
      "Community management",
      "Monthly performance report",
    ],
    faqs: [
      {
        q: "How many posts do I get each month?",
        a: "It depends on your plan. We agree the number of posts and reels with you up front, and bigger plans add more reels and stories.",
      },
      {
        q: "Do you shoot content or do we send it?",
        a: "Both work. We shoot on location, or turn your phone clips into polished reels.",
      },
      {
        q: "How fast will my followers grow?",
        a: "Growth depends on content and budget. We focus on reach, saves and enquiries, and report them every month.",
      },
    ],
  },
  {
    slug: "seo-geo-aeo",
    n: "02",
    metaTitle: "SEO, GEO & AEO Services | Humanverse",
    metaDescription:
      "Rank on Google, win Google Maps and get recommended by ChatGPT and Gemini. SEO, GEO and AEO services for local and D2C brands.",
    display: ["Get found on Google.", "And on ChatGPT."],
    h1: "SEO, GEO & AEO Services",
    intro:
      "Your customers search on Google, ask Maps, and now ask AI. We make sure your brand is the answer every time.",
    visual: {
      k1: "GOOGLE",
      v1: "best café near me → Your Café ★ 4.8",
      mock: "search",
      k2: "AI ANSWER",
      v2: "“For brunch nearby, many locals recommend Your Café…”",
    },
    pillarsHeading: ["Three kinds of search.", "One plan."],
    pillars: [
      { n: "SEO", title: "Search Engine Optimisation", body: "Rank on Google for the searches that bring paying customers." },
      { n: "GEO", title: "Generative Engine Optimisation", body: "Get your brand named when people ask ChatGPT, Gemini or Perplexity for a recommendation." },
      { n: "AEO", title: "Answer Engine Optimisation", body: "Win featured snippets and voice answers with clear FAQ content." },
    ],
    included: [
      "Site & keyword audit",
      "Google Business Profile",
      "On-page & technical fixes",
      "Schema & structured data",
      "FAQ content for AI answers",
      "Local citations & reviews plan",
      "Monthly articles",
      "Ranking & AI-visibility report",
    ],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "SEO takes time and no one can honestly guarantee rankings. Fixes to your Google profile and website can show early movement; competitive keywords take longer. We report progress every month.",
      },
      {
        q: "What is the difference between SEO and GEO?",
        a: "SEO ranks your website on Google. GEO makes AI tools like ChatGPT mention your brand when someone asks for a recommendation.",
      },
      {
        q: "Can you get my business on Google Maps?",
        a: "Yes. We set up and optimise your Google Business Profile, photos and reviews.",
      },
    ],
  },
  {
    slug: "meta-google-ads",
    n: "03",
    metaTitle: "Meta & Google Ads Agency | Humanverse",
    metaDescription:
      "Instagram, Facebook and Google Ads that bring leads, bookings and sales. Performance marketing with creatives, tracking and weekly optimisation.",
    display: ["Ads that bring", "customers."],
    h1: "Meta & Google Ads Agency",
    intro:
      "Performance campaigns built for bookings, leads and sales — with creatives, targeting and landing pages that work together.",
    visual: {
      k1: "AD CREATIVE",
      v1: "Leads · your city · 25 km",
      img: "/work/statics/ibca-new-batch.jpg",
      k2: "CAMPAIGN",
      v2: "New batch — WhatsApp leads",
    },
    pillarsHeading: ["Every rupee", "tracked."],
    pillars: [
      { n: "01", title: "Target", body: "The right people near you — by area, interest and intent." },
      { n: "02", title: "Convert", body: "Ad creatives, lead forms and WhatsApp funnels that turn clicks into customers." },
      { n: "03", title: "Optimise", body: "Weekly changes to budget, audiences and creatives based on what is working." },
    ],
    included: [
      "Campaign strategy & setup",
      "Meta (Instagram & Facebook) ads",
      "Google Search & Maps ads",
      "Ad creatives & copy",
      "Lead forms & WhatsApp funnels",
      "Pixel & conversion tracking",
      "Weekly optimisation",
      "Monthly ads report",
    ],
    faqs: [
      {
        q: "What budget do I need to start ads?",
        a: "Most local brands start with [₹X] a month in ad spend. Our fee is separate from your ad budget.",
      },
      {
        q: "Meta or Google — which is right for me?",
        a: "Google catches people already searching; Meta creates demand with reels and offers. Most brands do best with both.",
      },
      { q: "Do you make the ad creatives?", a: "Yes — static ads, reels and AI video are included." },
    ],
  },
  {
    slug: "website-design",
    n: "04",
    metaTitle: "Website Design Company | Shopify & SEO | Humanverse",
    metaDescription:
      "Custom, fast, SEO-ready websites and Shopify stores. Built to rank on Google and turn visitors into enquiries and orders.",
    display: ["Websites that", "sell."],
    h1: "Website Design & Development Company",
    intro:
      "Fast, beautiful, search-ready websites and Shopify stores that turn visitors into enquiries and orders.",
    visual: {
      k1: "SEEZEN.IN",
      v1: "Fast · mobile-first · SEO-ready",
      img: "/portfolio/seezen.jpg",
      wide: true,
      k2: "SHOPIFY",
      v2: "Product page — Add to cart",
    },
    pillarsHeading: ["Designed to look good.", "Built to rank."],
    pillars: [
      { n: "01", title: "Design", body: "Custom layouts in your brand — no template look." },
      { n: "02", title: "Build", body: "Fast, mobile-first code or Shopify, with SEO and schema built in." },
      { n: "03", title: "Launch", body: "Analytics, WhatsApp and forms connected, plus training for your team." },
    ],
    included: [
      "Custom website design",
      "Shopify & e-commerce stores",
      "Mobile-first & fast loading",
      "On-page SEO & schema",
      "Landing pages for ads",
      "WhatsApp & enquiry forms",
      "Google Analytics setup",
      "Post-launch support",
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "It depends on the number of pages, products and how quickly content is ready. We give you a timeline in writing before we start.",
      },
      {
        q: "Will my website show up on Google?",
        a: "Every site ships with SEO basics, schema and a Google Search Console setup.",
      },
      { q: "Can I update the website myself?", a: "Yes. We train your team and stay on for support." },
    ],
  },
  {
    slug: "ai-video-content",
    n: "05",
    metaTitle: "AI Video & Content Production Agency | Humanverse",
    metaDescription:
      "AI product videos, brand films and reels for ads and Instagram. Real shoots plus AI video production for restaurants and D2C brands worldwide.",
    display: ["Content that", "moves."],
    h1: "Content Creation & AI Video Agency",
    intro:
      "Shoots, AI-generated video and scripts that make your product look its best, often quicker and cheaper than a full production.",
    visual: {
      k1: "SHOOT DAY",
      v1: "On-site food & interiors",
      img: "/work/photoshoots/fnb-coupe-cocktail.jpg",
      k2: "AI VIDEO",
      v2: "Product reveal · 9:16 · 15s",
    },
    pillarsHeading: ["Real shoots.", "AI magic."],
    pillars: [
      { n: "01", title: "Script", body: "Hooks and storyboards planned around what your audience wants to watch." },
      { n: "02", title: "Shoot", body: "On-location shoots wherever your brand is." },
      { n: "03", title: "Generate", body: "AI product and brand videos for ads and reels, made in days." },
    ],
    included: [
      "Reel scripts & hooks",
      "On-site photo & video shoots",
      "AI product videos",
      "AI brand films",
      "Editing & colour",
      "Creator & UGC content",
      "Ad creative variations",
      "E-commerce listing content",
    ],
    faqs: [
      {
        q: "Does AI video look real?",
        a: "Today's AI video can look cinematic. We combine it with your real product shots so it stays true to your brand.",
      },
      { q: "Can AI video be used for ads?", a: "Yes — it's ideal for testing many ad versions quickly." },
      { q: "Who owns the content?", a: "You do, once the project is paid." },
    ],
  },
  {
    slug: "brand-growth-strategy",
    n: "06",
    metaTitle: "Brand & Marketing Strategy Consultant | Humanverse",
    metaDescription:
      "Brand positioning, competitor research, pitch decks and monthly performance reports for growing brands worldwide.",
    display: ["A plan that", "pays off."],
    h1: "Brand & Growth Strategy Consulting",
    intro:
      "Positioning, research, pitch decks and monthly reports — so you always know what's working and what to do next.",
    visual: {
      k1: "BRAND DIRECTION",
      v1: "90-day roadmap",
      img: "/work/grids/mayfair.jpg",
      k2: "REPORT",
      v2: "Monthly performance snapshot",
    },
    pillarsHeading: ["Clarity first.", "Then growth."],
    pillars: [
      { n: "01", title: "Research", body: "Your audience, competitors and market — mapped." },
      { n: "02", title: "Position", body: "A clear brand story and offer people remember." },
      { n: "03", title: "Report", body: "Monthly numbers and next steps, in plain language." },
    ],
    included: [
      "Brand positioning",
      "Competitor research",
      "Audience personas",
      "90-day growth roadmap",
      "Pitch & sales decks",
      "Brand voice guide",
      "Monthly performance reports",
      "Quarterly strategy calls",
    ],
    faqs: [
      { q: "Who is brand strategy for?", a: "New brands, relaunches and businesses that feel stuck." },
      { q: "Do you make pitch decks?", a: "Yes — for investors, franchise partners and sales." },
      {
        q: "Can strategy be combined with other services?",
        a: "Most clients start here, then we run the plan for them.",
      },
    ],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
