// Client work shown on /work. Add results to `result` once confirmed.

export type WorkItem = {
  client: string;
  industry: "F&B" | "Product & Fashion" | "Events";
  place?: string;
  services: string[];
  url?: string;
  image?: string; // full-page screenshot in /public/portfolio
  tone: "wine" | "ink" | "sand" | "cream";
  result?: string;
};

export const WORK: WorkItem[] = [
  {
    client: "Seezen Coffee House",
    industry: "F&B",
    place: "Kanpur",
    services: ["Social media", "Google Ads", "Website", "Reporting"],
    url: "https://www.seezen.in",
    image: "/portfolio/seezen.jpg",
    tone: "cream",
  },
  {
    client: "REZORA",
    industry: "Product & Fashion",
    place: "United Kingdom",
    services: ["Shopify store", "SEO · GEO · AEO"],
    url: "https://rezora.uk",
    tone: "ink",
  },
  {
    client: "Effortless Events",
    industry: "Events",
    services: ["Website", "Google Ads", "SEO"],
    url: "https://effortlessevents.in",
    image: "/portfolio/effortless-events.jpg",
    tone: "cream",
  },
  {
    client: "Zammaya",
    industry: "F&B",
    services: ["Website", "Reels & AI video"],
    url: "https://zammay.vercel.app",
    image: "/portfolio/zammaya.jpg",
    tone: "cream",
  },
  { client: "Og’s Cocktail Bar", industry: "F&B", place: "Goa", services: ["Instagram growth"], tone: "wine" },
  { client: "Paz Goa", industry: "F&B", place: "Goa", services: ["Reels"], tone: "sand" },
  { client: "AOT Caterers", industry: "F&B", services: ["Instagram content"], tone: "ink" },
  { client: "Bershka", industry: "Product & Fashion", services: ["Fashion"], tone: "wine" },
  { client: "Evara", industry: "Product & Fashion", services: ["Fashion · Kurtis"], tone: "sand" },
  { client: "Pronk", industry: "Product & Fashion", services: ["Fashion · Casual wear"], tone: "ink" },
];

export const INDUSTRY_FILTERS = ["All", "F&B", "Product & Fashion", "Events"] as const;

// Moving showcase rows on /work. Drop images into /public/work/<folder>/
// and list them here; rows with no images show placeholder tiles.
export type ShowcaseRow = {
  id: string;
  title: string;
  accent: string;
  aspect: string; // tailwind aspect class
  width: string; // tile width
  items: { src?: string; label: string; url?: string }[];
};

export const mshot = (url: string) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=750&vpw=1280&vph=800`;

const placeholders = (labels: string[]) => labels.map((label) => ({ label }));

export const SHOWCASE: ShowcaseRow[] = [
  {
    id: "creatives",
    title: "Social & artist",
    accent: "creatives",
    aspect: "aspect-[4/5]",
    width: "w-[240px] md:w-[280px]",
    items: placeholders(["Seezen", "Og’s", "Flair", "DJ night", "Live gig", "Guest artist"]),
  },
  {
    id: "grids",
    title: "Instagram",
    accent: "grids",
    aspect: "aspect-[4/5]",
    width: "w-[280px] md:w-[360px]",
    items: [
      { src: "/work/grids/mayfair.jpg", label: "Mayfair Instagram grid" },
      { src: "/work/grids/monet.jpg", label: "Monet Instagram grid" },
      { src: "/work/grids/cloud.jpg", label: "Cloud stay Instagram grid" },
      { src: "/work/grids/omora.jpg", label: "Omora Instagram grid" },
      { src: "/work/grids/surya.jpg", label: "Hotel Surya International Instagram grid" },
      { src: "/work/grids/velvet-bar.jpg", label: "Restaurant and bar Instagram grid" },
    ],
  },
  {
    id: "photoshoots",
    title: "Brand",
    accent: "photoshoots",
    aspect: "aspect-[4/5]",
    width: "w-[240px] md:w-[280px]",
    items: placeholders(["Food", "Interiors", "Drinks", "Product", "People", "Events"]),
  },
  {
    id: "websites",
    title: "Websites",
    accent: "we’ve built",
    aspect: "aspect-[16/10]",
    width: "w-[340px] md:w-[440px]",
    items: [
      { src: "/portfolio/seezen.jpg", label: "Seezen Coffee House", url: "https://www.seezen.in" },
      { src: "/portfolio/zammaya.jpg", label: "Zammaya", url: "https://zammay.vercel.app" },
      { src: "/portfolio/effortless-events.jpg", label: "Effortless Events", url: "https://effortlessevents.in" },
      { src: mshot("https://www.amaarebreezebar.com/"), label: "Amaare Breeze Bar", url: "https://www.amaarebreezebar.com/" },
      { src: mshot("https://rezora.uk"), label: "REZORA", url: "https://rezora.uk" },
      { src: mshot("https://www.kinderartimpex.com/"), label: "Kinder Art Impex", url: "https://www.kinderartimpex.com/" },
    ],
  },
];
