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
