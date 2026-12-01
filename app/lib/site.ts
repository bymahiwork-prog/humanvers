// Shared site data for Humanverse. Copy comes from the
// "Humanverse Website — SEO Content" doc.

export const SITE = {
  name: "Humanverse",
  // TODO: replace with the live domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.humanverse.in",
  phone: "+91 95997 99389",
  phoneHref: "tel:+919599799389",
  whatsappHref: "https://wa.me/919599799389",
  email: "humanverse.info@gmail.com",
  instagram: "@humanverse_official",
  instagramHref: "https://instagram.com/humanverse_official",
};

export type Service = {
  n: string;
  slug: string;
  title: string;
  short: string;
  blurb: string;
  menu: string;
};

export const SERVICES: Service[] = [
  {
    n: "01",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Social Media",
    blurb: "Reels, grids and community management that build a brand people follow.",
    menu: "Reels, grids & community",
  },
  {
    n: "02",
    slug: "seo-geo-aeo",
    title: "SEO · GEO · AEO",
    short: "SEO · GEO · AEO",
    blurb:
      "Rank on Google, show up on Maps, and get recommended by ChatGPT, Gemini and Perplexity.",
    menu: "Google, Maps & AI search",
  },
  {
    n: "03",
    slug: "meta-google-ads",
    title: "Meta & Google Ads",
    short: "Meta Ads",
    blurb: "Campaigns built for bookings, leads and sales, tracked to the rupee.",
    menu: "Leads, bookings & sales",
  },
  {
    n: "04",
    slug: "website-design",
    title: "Web Design & Development",
    short: "Web Design",
    blurb:
      "Fast, search-ready websites and Shopify stores that turn visitors into enquiries.",
    menu: "Websites & Shopify stores",
  },
  {
    n: "05",
    slug: "ai-video-content",
    title: "Content & AI Video",
    short: "AI Video",
    blurb:
      "Real shoots and AI-generated video that make your product impossible to scroll past.",
    menu: "Shoots, AI video & scripts",
  },
  {
    n: "06",
    slug: "brand-growth-strategy",
    title: "Brand & Growth Strategy",
    short: "Strategy",
    blurb:
      "Positioning, pitch decks and monthly reports that show exactly what's working.",
    menu: "Positioning, decks & reports",
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;

export const INDUSTRIES = [
  {
    num: "01",
    tag: "F&B",
    title: "Restaurants & Cafés",
    blurb: "Reels, Google presence and launch campaigns that fill tables.",
    link: "Restaurant marketing",
    href: "/industries/restaurant-marketing",
  },
  {
    num: "02",
    tag: "REAL ESTATE",
    title: "Real Estate",
    blurb: "Lead-generation ads and listing content that bring site visits.",
    link: "Real estate marketing",
    href: "/industries/real-estate-marketing",
  },
  {
    num: "03",
    tag: "PRODUCT",
    title: "Product & D2C Brands",
    blurb: "Shopify stores, AI product video and ads that sell.",
    link: "D2C marketing",
    href: "/industries/d2c-marketing",
  },
];

export const CLIENTS = [
  "Seezen",
  "Effortless Events",
  "REZORA",
  "Zammaya",
  "Amaare",
  "Kinder Art Impex",
  "Art of Taste",
  "IBCA",
];

// Logos for the homepage client strip (cream versions on maroon).
// Clients without a logo file show their name in serif until one is added.
export const CLIENT_LOGOS: { name: string; src?: string; w?: number }[] = [
  { name: "Seezen", src: "/clients/seezen.png", w: 40 },
  { name: "Effortless Events", src: "/clients/effortless-events.png", w: 170 },
  { name: "REZORA" },
  { name: "Zammaya", src: "/clients/zammaya.png", w: 63 },
  { name: "Amaare", src: "/clients/amaare.svg", w: 62 },
  { name: "Kinder Art Impex" },
  { name: "Art of Taste" },
  { name: "IBCA" },
];

export type CaseStudy = {
  client: string;
  cat: string;
  metric?: string; // headline number, only when confirmed
  metricLabel: string;
  image?: string;
  rot: string;
};

export const CASES: CaseStudy[] = [
  {
    client: "Effortless Events",
    cat: "GOOGLE ADS · EVENTS",
    metric: "200",
    metricLabel: "conversations in 30 days",
    image: "/portfolio/effortless-events.jpg",
    rot: "-rotate-3",
  },
  {
    client: "Seezen Coffee House",
    cat: "META ADS · F&B",
    metricLabel: "Meta Ads, social media & website",
    image: "/portfolio/seezen.jpg",
    rot: "rotate-2",
  },
  {
    client: "IBCA",
    cat: "SOCIAL MEDIA",
    metricLabel: "Social media management",
    rot: "-rotate-1",
  },
];

export const STEPS = [
  { n: "i", title: "Understand", body: "We audit your brand, audience and competitors." },
  { n: "ii", title: "Strategize", body: "One clear plan across content, search and ads." },
  { n: "iii", title: "Create", body: "Content and campaigns made to perform." },
  { n: "iv", title: "Measure", body: "Honest monthly reports, in plain language." },
  { n: "v", title: "Grow", body: "We double down on what works and drop what doesn't." },
];

export const FAQS = [
  {
    q: "How much do your services cost?",
    a: "Every brand needs something different, so we don't sell one-size packages. Book a free call — we'll audit your brand and send you a clear plan and quote.",
  },
  {
    q: "What are GEO and AEO?",
    a: "GEO gets your brand recommended in AI answers like ChatGPT and Gemini. AEO wins Google's featured snippets and voice answers. Together with SEO, they make sure customers find you wherever they search.",
  },
  {
    q: "How soon will I see results from ads?",
    a: "Usually within the first few weeks. Effortless Events got 200 conversations in 30 days from Google Ads, and we keep optimising every week after launch.",
  },
  {
    q: "Do you work with brands outside India?",
    a: "Yes. We work with brands around the world — from India to the UK and beyond — and travel for shoots when a project needs it.",
  },
  {
    q: "Do you use AI or real shoots?",
    a: "Both. AI speeds up research, video and testing; real shoots and human editing keep your brand authentic.",
  },
  {
    q: "What do I get every month?",
    a: "A report with reach, leads, sales and what we'll change next month.",
  },
];
