import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/app/Components/site/LegalPage";
import { BUSINESS } from "@/app/lib/legal";

export const metadata: Metadata = {
  title: { absolute: "Refund & Cancellation Policy | Humanverse" },
  description: "How cancellations and refunds work for Humanverse marketing, content and website services.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage
      current="/refunds"
      title="Refund & Cancellation Policy"
      summary={
        <>
          We sell services, not products. Your signed proposal or agreement sets out exactly what you pay for and how
          cancellations work. This page explains what applies where your proposal doesn’t say otherwise.
        </>
      }
      sections={[
        {
          h2: "1. Free audit",
          paras: ["The free audit call is free. There is nothing to pay or refund."],
        },
        {
          h2: "2. Monthly services",
          list: [
            "Social media, ads management and similar monthly services are billed in advance for each month.",
            "You can cancel by telling us in writing before your next billing date. The current paid month is not refunded, and we will complete the work planned for it.",
            "If we cancel for reasons on our side, we will refund the part of the month we did not deliver.",
          ],
        },
        {
          h2: "3. One-off projects",
          paras: ["For websites, shoots, AI video and other projects:"],
          list: [
            "Advance payments cover planning, booking and work that starts straight away, so they are not refundable once work has started.",
            "If a project is cancelled part-way, you pay for the work completed up to that point, and we refund any amount paid beyond that.",
            "Costs we pay to others on your behalf, such as shoot locations, props, models, stock assets or software, are not refundable once spent.",
          ],
        },
        {
          h2: "4. Ad spend",
          paras: [
            "Money spent on advertising goes directly to platforms such as Meta and Google, under their terms. We cannot refund ad spend that has already been used.",
          ],
        },
        {
          h2: "5. If you’re not happy",
          paras: [
            <>
              Tell us first. Email{" "}
              <a href={`mailto:${BUSINESS.email}`} className="text-wine underline">{BUSINESS.email}</a> with what went wrong
              and we will reply within 7 working days. Where we have not delivered what we agreed in writing, we will fix it
              or refund the affected part.
            </>,
          ],
        },
        {
          h2: "6. How refunds are paid",
          paras: [
            <>
              Approved refunds are paid to the original payment method within 14 working days. See also our{" "}
              <Link href="/terms" className="text-wine underline">Terms &amp; Conditions</Link>.
            </>,
          ],
        },
      ]}
    />
  );
}
