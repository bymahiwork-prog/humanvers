import type { MetadataRoute } from "next";
import { SITE, SERVICES } from "@/app/lib/site";
import { INDUSTRY_PAGES, industryHref } from "@/app/lib/industries";
import { JOURNAL, journalHref } from "@/app/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${SITE.url}${path}`;
  return [
    { url: u("/"), changeFrequency: "monthly", priority: 1 },
    { url: u("/work"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: u("/contact"), changeFrequency: "yearly", priority: 0.7 },
    { url: u("/journal"), changeFrequency: "weekly", priority: 0.7 },
    ...["/privacy", "/terms", "/cookies", "/refunds"].map((p) => ({ url: u(p), changeFrequency: "yearly" as const, priority: 0.3 })),
    ...SERVICES.map((s) => ({ url: u(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...INDUSTRY_PAGES.map((p) => ({ url: u(industryHref(p.slug)), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...JOURNAL.map((p) => ({ url: u(journalHref(p.slug)), lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
