// Journal articles. Each body block is a section with an H2 and paragraphs or a list.

export type JournalBlock = { h2: string; paras?: string[]; list?: string[] };

export type JournalPost = {
  slug: string;
  title: string;
  seoTitle: string; // under ~60 chars, used in <title>
  description: string;
  category: string;
  date: string; // ISO
  readMins: number;
  image: string;
  imageAlt: string;
  intro: string;
  body: JournalBlock[];
  faqs?: { q: string; a: string }[];
  related: string[]; // service slugs
};

export const JOURNAL: JournalPost[] = [
  {
    slug: "get-your-cafe-recommended-by-chatgpt",
    seoTitle: "Get Your Café Recommended by ChatGPT & AI Search",
    title: "How to get your café recommended by ChatGPT and Google’s AI answers",
    description:
      "A practical guide to GEO and AEO for cafés and restaurants: what AI assistants read, and the five fixes that make your place the one they recommend.",
    category: "SEO & GEO",
    date: "2026-12-04",
    readMins: 6,
    image: "/work/photoshoots/fnb-croissant-tea.jpg",
    imageAlt: "Croissant and tea on a café table",
    intro:
      "More people now ask an AI assistant “where should I get brunch nearby?” instead of scrolling Google. The assistant answers with two or three names. Here is how to make sure yours is one of them.",
    body: [
      {
        h2: "What AI assistants actually look at",
        paras: [
          "ChatGPT, Gemini, Perplexity and Google’s AI Overviews don’t guess. They pull from what is already written about you online: your Google Business Profile, your website, review sites, local blogs, listicles and social posts that are public.",
          "If those sources describe you clearly and consistently, the assistant can confidently recommend you. If they are thin, outdated or contradict each other, it picks someone else.",
        ],
      },
      {
        h2: "1. Make your Google Business Profile complete",
        paras: [
          "This is still the single most important listing for a café. Fill in every field: categories, hours (including holidays), menu link, price range, attributes like “outdoor seating” or “good for working”, and at least 20 recent photos.",
          "Write the description the way a guest would ask the question: what you serve, who it’s for and where you are.",
        ],
      },
      {
        h2: "2. Put clear answers on your website",
        paras: [
          "AI assistants love pages that answer questions directly. Add a short FAQ to your homepage: Do you take reservations? Is there parking? Do you have vegan options? Is it good for groups?",
          "Keep your name, address and phone number identical everywhere, and add restaurant structured data (schema) so machines can read your menu, hours and location.",
        ],
      },
      {
        h2: "3. Get reviews that mention specifics",
        paras: [
          "“Great place!” helps a little. “Best almond croissant in the area and quiet enough to work” helps far more, because it gives the AI words to match against what people ask.",
          "Ask happy guests to mention the dish they loved or the occasion they came for. Reply to every review, good or bad.",
        ],
      },
      {
        h2: "4. Be mentioned beyond your own pages",
        paras: [
          "Assistants trust what others say about you. Local food bloggers, “best cafés in…” lists, event pages and press features all count. One genuine mention on a respected local site can matter more than ten posts on your own feed.",
        ],
      },
      {
        h2: "5. Keep it fresh",
        paras: [
          "Post updates on your Google profile, refresh seasonal menus on your site, and keep photos current. Stale information is one of the most common reasons a place gets left out of AI answers.",
        ],
      },
      {
        h2: "A quick checklist",
        list: [
          "Google Business Profile 100% complete, with recent photos",
          "Same name, address and phone number everywhere",
          "FAQ section on your website, written in plain questions",
          "Restaurant schema on your website",
          "Reviews that mention dishes and occasions",
          "At least a few mentions on local blogs or lists",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between SEO, GEO and AEO?",
        a: "SEO helps you rank in Google’s normal results. GEO (generative engine optimisation) helps AI assistants like ChatGPT recommend you. AEO (answer engine optimisation) helps you appear in direct answers, featured snippets and voice search.",
      },
      {
        q: "How long does it take to show up in AI answers?",
        a: "It varies, because each assistant refreshes its sources on its own schedule. Fixing your Google profile and website is quick; earning reviews and outside mentions takes steady work over a few months.",
      },
    ],
    related: ["seo-geo-aeo", "social-media-marketing"],
  },
  {
    slug: "restaurant-instagram-monthly-plan",
    seoTitle: "Restaurant Instagram: What to Post Each Month",
    title: "What should a restaurant post on Instagram? A simple monthly plan",
    description:
      "A realistic monthly Instagram plan for restaurants, cafés and bars: the mix of reels, grids and stories that gets people to save, share and book.",
    category: "Social media",
    date: "2026-12-03",
    readMins: 5,
    image: "/work/photoshoots/fnb-cocktail-lineup.jpg",
    imageAlt: "A line-up of cocktails on a bar",
    intro:
      "Most restaurant feeds fail for one of two reasons: they post only food close-ups, or they post whenever someone remembers. A simple monthly plan fixes both.",
    body: [
      {
        h2: "Start with one goal per month",
        paras: [
          "Before you plan posts, decide what this month is for: filling weeknights, launching a new menu, pushing private bookings, or growing followers before a big event. Every post should help that one goal.",
        ],
      },
      {
        h2: "The mix that works",
        list: [
          "Reels (about half your posts): the moment a dish lands, a cocktail being made, the room filling up. Movement and people beat still food shots.",
          "Carousels: menus, “5 things to order”, behind-the-scenes from the kitchen. These get saved, and saves tell Instagram your content is useful.",
          "Single images: your best photography, used to keep the grid looking premium.",
          "Stories (daily): today’s special, tables left tonight, reposts of guests tagging you.",
        ],
      },
      {
        h2: "Plan the grid, not just the posts",
        paras: [
          "When someone visits your profile, they decide in about three seconds. Plan nine posts at a time so the grid has a consistent colour and rhythm, alternating close-ups with wider shots and text posts.",
        ],
      },
      {
        h2: "Hooks matter more than hashtags",
        paras: [
          "The first second of a reel decides whether anyone watches the rest. Open with the most appetising or surprising moment, and add a short on-screen line like “POV: you found the city’s best brunch”.",
          "Use a few local hashtags and tag your location, but don’t rely on them. Good hooks and shareable content do the heavy lifting.",
        ],
      },
      {
        h2: "Turn views into visits",
        paras: [
          "Every week, make it easy to act: a booking link in bio, a WhatsApp button, a story with “tables left tonight”. Content without a clear next step builds awareness but rarely fills tables on its own.",
        ],
      },
      {
        h2: "Check what worked, then do more of it",
        paras: [
          "At the end of the month, look at saves, shares and profile visits rather than likes. Keep the formats that worked, drop the ones that didn’t, and plan the next month around them.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should a restaurant post on Instagram?",
        a: "Consistency matters more than volume. Three to five feed posts a week plus daily stories is a strong, sustainable rhythm for most restaurants.",
      },
      {
        q: "Do restaurants need professional photoshoots?",
        a: "A good shoot every few months gives you a library of premium images for the grid and ads. Day-to-day reels can be filmed on a phone, as long as they are planned and well edited.",
      },
    ],
    related: ["social-media-marketing", "ai-video-content"],
  },
  {
    slug: "ai-product-video-for-d2c-brands",
    seoTitle: "AI Product Video for D2C Brands: When It Works",
    title: "AI product video for D2C brands: when it works, and when to shoot",
    description:
      "How product brands can use AI-generated video for ads and social, where it beats a traditional shoot, and where real footage still wins.",
    category: "Content & AI video",
    date: "2026-12-02",
    readMins: 5,
    image: "/work/photoshoots/fnb-garnish-pinch.jpg",
    imageAlt: "A hand adding a garnish, close up",
    intro:
      "AI video tools can now turn a handful of product photos into short, polished clips. Used well, they let a D2C brand test far more ad ideas for the same budget. Used badly, they look fake. Here is where the line is.",
    body: [
      {
        h2: "Where AI product video works well",
        list: [
          "Testing ad angles: make several versions of an idea quickly and let the numbers pick the winner.",
          "Product reveals and hero moments: a pan turning in soft light, a bottle catching a sunrise, a box opening.",
          "Seasonal and launch content when there is no time or budget for a full shoot.",
          "Backgrounds and settings you can’t easily access, like a sunny kitchen in winter.",
        ],
      },
      {
        h2: "Where a real shoot still wins",
        list: [
          "Hands using the product, food being cooked, fabric moving on a person. Close, detailed human interaction is still where AI slips.",
          "Founder and team content, testimonials and anything that has to feel real.",
          "Hero imagery for your website, which people look at closely and for longer.",
        ],
      },
      {
        h2: "The best approach is both",
        paras: [
          "Start with a short, well-planned shoot to capture accurate product photos and a few human moments. Use those as the base for AI video, so colours, shapes and details stay true to the real product.",
          "This gives you a steady stream of fresh creatives for ads, which matters because ad performance drops when people see the same video too often.",
        ],
      },
      {
        h2: "Keep it honest",
        paras: [
          "AI video should show your product as it really is. Never change what the product looks like or what it does. Customers who feel misled return products and leave reviews.",
        ],
      },
      {
        h2: "How to measure it",
        paras: [
          "Judge AI creatives like any other ad: hook rate (did people stop?), click-through rate and cost per purchase. Keep the winners running, refresh the rest every few weeks.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is AI product video cheaper than a shoot?",
        a: "Usually, per video. The biggest saving is in testing: you can make many variations of an idea without booking a new shoot for each one.",
      },
      {
        q: "Will customers notice it’s AI?",
        a: "Done carefully, with accurate product photos as the base, most short clips look natural. Close-up human interaction is where it is most noticeable, which is why we still shoot those moments for real.",
      },
    ],
    related: ["ai-video-content", "meta-google-ads"],
  },
];

export const journalHref = (slug: string) => `/journal/${slug}`;
export const getPost = (slug: string) => JOURNAL.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
