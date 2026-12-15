// Journal articles live as one JSON file per post in content/journal/.
// The daily scheduled blog task adds new files there; this module loads them at build time.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type JournalBlock = { h2: string; paras?: string[]; list?: string[] };

export type JournalPost = {
  slug: string;
  title: string;
  seoTitle: string; // under ~60 chars, used in <title>
  description: string;
  category: string;
  date: string; // ISO, YYYY-MM-DD
  readMins: number;
  image: string;
  imageAlt: string;
  intro: string;
  body: JournalBlock[];
  faqs?: { q: string; a: string }[];
  related: string[]; // service slugs
};

const DIR = path.join(process.cwd(), "content", "journal");

function loadPosts(): JournalPost[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(path.join(DIR, f), "utf8")) as JournalPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

// Newest first.
export const JOURNAL: JournalPost[] = loadPosts();

export const journalHref = (slug: string) => `/journal/${slug}`;
export const getPost = (slug: string) => JOURNAL.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
