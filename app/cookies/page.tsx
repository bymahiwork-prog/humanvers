import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/app/Components/site/LegalPage";
import { BUSINESS } from "@/app/lib/legal";

export const metadata: Metadata = {
  title: { absolute: "Cookie Policy | Humanverse" },
  description: "This website sets no cookies and uses no tracking. Here is exactly what that means and what happens when you follow links to other sites.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage
      current="/cookies"
      title="Cookie Policy"
      summary={<>This website does not set any cookies and does not use analytics, advertising pixels or other tracking. That is why you don’t see a cookie banner.</>}
      sections={[
        {
          h2: "1. What cookies are",
          paras: ["Cookies are small files a website saves in your browser. Similar technologies include local storage and tracking pixels. Some are needed for a site to work; others track what you do for analytics or advertising."],
        },
        {
          h2: "2. What this website uses",
          list: [
            "No cookies.",
            "No local storage or similar browser storage.",
            "No analytics such as Google Analytics.",
            "No advertising or social media pixels such as the Meta Pixel.",
            "No embedded videos, maps or social media feeds that load content from other companies.",
          ],
          paras: ["Fonts and images are served from our own website, so your browser doesn’t connect to Google Fonts or other third parties to show them."],
        },
        {
          h2: "3. Links to other websites",
          paras: [
            "When you tap a link to WhatsApp, Instagram or a client’s website, you leave our site. Those sites may set their own cookies, and their own cookie and privacy policies apply.",
          ],
        },
        {
          h2: "4. If this changes",
          paras: [
            <>
              If we add analytics or other non-essential cookies in future, we will update this policy first and ask for your
              consent where the law requires it, before anything is set. Questions:{" "}
              <a href={`mailto:${BUSINESS.email}`} className="text-wine underline">{BUSINESS.email}</a>. See also our{" "}
              <Link href="/privacy" className="text-wine underline">Privacy Policy</Link>.
            </>,
          ],
        },
      ]}
    />
  );
}
