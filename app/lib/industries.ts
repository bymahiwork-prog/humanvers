// Industry landing pages. Both share one layout: banner, problems, services, proof, result, FAQ.

export type IndustryPage = {
  slug: string;
  workTab: "fnb" | "product"; // which Work tab to pull proof from
  short: string; // dropdown label
  metaTitle: string;
  metaDescription: string;
  h1: string;
  hook: [string, string]; // [plain, italic accent]
  intro: string;
  image?: string;
  bannerList: string[];
  problems: { title: string; body: string }[];
  services: string[]; // service slugs, in order
  result?: { value: string; label: string; client: string };
  faqs: { q: string; a: string }[];
};

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    slug: "restaurant-marketing",
    workTab: "fnb",
    short: "F&B & Hospitality",
    metaTitle: "Restaurant & Hospitality Marketing Agency | Humanverse",
    metaDescription:
      "Marketing for restaurants, cafés, bars, hotels and event brands. Instagram, food photoshoots, Google Maps ranking, Meta & Google ads and websites that fill tables.",
    h1: "Restaurant & Hospitality Marketing Agency",
    hook: ["Full tables.", "Booked rooms."],
    intro:
      "Instagram, photoshoots, Google presence and ads for restaurants, cafés, bars, hotels and event brands, built to turn scrolling into reservations.",
    image: "/work/photoshoots/fnb-martini-table.jpg",
    bannerList: ["Restaurants & cafés", "Bars & lounges", "Hotels & stays", "Events & catering"],
    problems: [
      {
        title: "Great food, quiet weeknights.",
        body: "Weekends are full but Tuesday is empty. We plan content and offers that give people a reason to come midweek.",
      },
      {
        title: "Posting, but nobody’s booking.",
        body: "Pretty posts don’t pay rent. We build reels and ads around one action: reserve, call or walk in.",
      },
      {
        title: "Hard to find on Google.",
        body: "If you’re not in the top three on Maps, you’re invisible. We fix your profile, photos, reviews and local search.",
      },
    ],
    services: ["social-media-marketing", "ai-video-content", "seo-geo-aeo", "meta-google-ads", "website-design"],
    result: { value: "200", label: "conversations in 30 days from Google Ads", client: "Effortless Events" },
    faqs: [
      {
        q: "How do you market a restaurant on Instagram?",
        a: "We plan a monthly grid of reels, carousels and stories built from real moments in your space: the food, the drinks, the people. Every month we look at what got saved and shared, and make more of that.",
      },
      {
        q: "Do you do food and drink photoshoots?",
        a: "Yes. We shoot on location and travel for shoots, and we can also turn your own phone clips into polished reels.",
      },
      {
        q: "Can you get my restaurant ranking on Google Maps?",
        a: "We optimise your Google Business Profile, photos, categories and reviews, and back it with local SEO on your website so you show up when people search nearby.",
      },
      {
        q: "Do you run ads for restaurants, hotels and events?",
        a: "Yes, on Meta and Google, built for bookings and enquiries. For Effortless Events, Google Ads brought 200 conversations in 30 days.",
      },
      {
        q: "Do you work with hospitality brands outside India?",
        a: "Yes. We work with clients worldwide, handle most work remotely and travel for shoots.",
      },
    ],
  },
  {
    slug: "d2c-marketing",
    workTab: "product",
    short: "Product & D2C Brands",
    metaTitle: "D2C & Product Brand Marketing Agency | Humanverse",
    metaDescription:
      "Marketing for product and D2C brands. Shopify websites, AI product video, Meta & Google ads and SEO that turn browsers into buyers, worldwide.",
    h1: "D2C & Product Brand Marketing Agency",
    hook: ["From scroll", "to cart."],
    intro:
      "Shopify stores, AI product video, ads and search for product brands that want people to stop, want it and buy it.",
    bannerList: ["Shopify stores", "AI product video", "Meta & Google ads", "SEO · GEO · AEO"],
    problems: [
      {
        title: "Good product, nobody stops.",
        body: "In a crowded feed, the first second decides. We make product video and creatives with a hook that earns the second look.",
      },
      {
        title: "Traffic, but no checkouts.",
        body: "Visitors arrive and leave. We build fast, clear Shopify stores where the next step is always obvious.",
      },
      {
        title: "Shoots cost too much to test.",
        body: "A new shoot for every ad idea adds up. AI product video lets you test more angles without booking a new shoot each time.",
      },
    ],
    services: ["website-design", "ai-video-content", "meta-google-ads", "seo-geo-aeo", "social-media-marketing"],
    faqs: [
      {
        q: "Do you build Shopify stores?",
        a: "Yes. We design and build Shopify stores, including REZORA’s UK store, with product pages written for search and AI answers.",
      },
      {
        q: "What is AI product video?",
        a: "Short product films made with AI tools from your product photos, without a full shoot. They’re quick to make, so you can test more ad ideas.",
      },
      {
        q: "Do you run ads for e-commerce brands?",
        a: "Yes, on Meta and Google, tracked to sales rather than likes, with fresh creatives every month.",
      },
      {
        q: "Can you help us launch a new product brand?",
        a: "Yes. We can handle positioning, the website, launch content and the first ad campaigns together.",
      },
      {
        q: "Do you work with brands outside India?",
        a: "Yes. We work with brands worldwide, including REZORA in the UK.",
      },
    ],
  },
];

export const industryHref = (slug: string) => `/industries/${slug}`;
export const getIndustryPage = (slug: string) => INDUSTRY_PAGES.find((p) => p.slug === slug);
