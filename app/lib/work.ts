// Work, split by industry first, then by type of work.
// Drop images into /public/work/<folder>/ and list them here.
// Rows with no items are hidden automatically.
export type ShowcaseItem = { src: string; label: string; url?: string };

export type ShowcaseRow = {
  id: string;
  title: string;
  accent: string;
  aspect: string; // tailwind aspect class
  width: string; // tile width
  items: ShowcaseItem[];
  still?: boolean; // show as a static grid instead of a moving row
};

export type WorkTab = { id: string; label: string; rows: ShowcaseRow[] };

export const mshot = (url: string) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=750&vpw=1280&vph=800`;

const social = (items: ShowcaseItem[]): ShowcaseRow => ({
  id: "social",
  title: "Social",
  accent: "media",
  aspect: "aspect-[4/5]",
  width: "w-[260px] md:w-[320px]",
  items,
});
const photoshoots = (items: ShowcaseItem[]): ShowcaseRow => ({
  id: "photoshoots",
  title: "Photo",
  accent: "shoots",
  aspect: "aspect-[4/5]",
  width: "w-[240px] md:w-[300px]",
  items,
});
const websites = (items: ShowcaseItem[], still = false): ShowcaseRow => ({
  id: "websites",
  still,
  title: "Websites",
  accent: "we’ve built",
  aspect: "aspect-[16/10]",
  width: "w-[320px] md:w-[420px]",
  items,
});

const FNB_SOCIAL: ShowcaseItem[] = [
      { src: "/work/grids/mayfair.jpg", label: "Mayfair Instagram grid" },
      { src: "/work/statics/ibca-chocolatier.jpg", label: "IBCA post — student chocolatier" },
      { src: "/work/grids/monet.jpg", label: "Monet Instagram grid" },
      { src: "/work/statics/ibca-after-you-join.jpg", label: "IBCA post — what happens after you join" },
      { src: "/work/grids/cloud.jpg", label: "Cloud stay Instagram grid" },
      { src: "/work/statics/ibca-learning-by-doing.jpg", label: "IBCA post — learning by doing" },
      { src: "/work/grids/omora.jpg", label: "Omora Instagram grid" },
      { src: "/work/statics/ibca-new-batch.jpg", label: "IBCA post — the new batch" },
      { src: "/work/grids/surya.jpg", label: "Hotel Surya International Instagram grid" },
      { src: "/work/statics/ibca-student-desserts.jpg", label: "IBCA post — made by students" },
      { src: "/work/grids/seezen.jpg", label: "Seezen Coffee House Instagram grid" },
      { src: "/work/statics/ibca-petit-gateau.jpg", label: "IBCA post — petit gateau buffet" },
    ];

export const WORK_TABS: WorkTab[] = [
  {
    id: "fnb",
    label: "F&B & Hospitality",
    rows: [
      social(FNB_SOCIAL),
      photoshoots([
        { src: "/work/photoshoots/fnb-martini-table.jpg", label: "Cocktails at a candlelit table — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-tartlets.jpg", label: "Plated tartlets — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-garnish-pinch.jpg", label: "Chef finishing a salad — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-cocktail-lineup.jpg", label: "Cocktail line-up — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-terrine.jpg", label: "Terrine with vegetable bundle — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-honey-spoon.jpg", label: "Crispy pouch with caviar — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-old-fashioned.jpg", label: "Old fashioned at the bar — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-fish.jpg", label: "Seared fish with parmesan tuile — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-sprouts-plate.jpg", label: "Plated small bites — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-croissant-tea.jpg", label: "Croissants and tea pour — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-salmon-toast.jpg", label: "Salmon and avocado toasts — food & drink photoshoot" },
        { src: "/work/photoshoots/fnb-coupe-cocktail.jpg", label: "Coupe cocktail with mint — food & drink photoshoot" },
      ]),
      websites([
        { src: "/portfolio/seezen.jpg", label: "Seezen Coffee House", url: "https://www.seezen.in" },
        { src: "/portfolio/zammaya.jpg", label: "Zammaya", url: "https://zammay.vercel.app" },
        { src: "/portfolio/effortless-events.jpg", label: "Effortless Events", url: "https://effortlessevents.in" },
        { src: mshot("https://www.amaarebreezebar.com/"), label: "Amaare Breeze Bar", url: "https://www.amaarebreezebar.com/" },
      ]),
    ],
  },
  {
    id: "product",
    label: "Product & Lifestyle",
    rows: [
      websites(
        [
        { src: mshot("https://rezora.uk"), label: "REZORA", url: "https://rezora.uk" },
        { src: mshot("https://www.kinderartimpex.com/"), label: "Kinder Art Impex", url: "https://www.kinderartimpex.com/" },
        ],
        true,
      ),
    ],
  },
];

// Homepage "Proof, not promises." row
export const HOME_ROW: ShowcaseRow = social(FNB_SOCIAL);
