import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/app/Components/site/LegalPage";
import { BUSINESS } from "@/app/lib/legal";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | Humanverse" },
  description: "The terms that apply when you use the Humanverse website, and how our client services are agreed.",
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${BUSINESS.email}`} className="text-wine underline">{BUSINESS.email}</a>;

export default function TermsPage() {
  return (
    <LegalPage
      current="/terms"
      title="Terms & Conditions"
      summary={
        <>
          These terms cover your use of this website. Any work we do for you is agreed separately in a written proposal or
          agreement, and that document takes priority over these terms.
        </>
      }
      sections={[
        {
          h2: "1. About us",
          paras: [<>This website is run by {BUSINESS.tradingName}, a digital marketing agency based in {BUSINESS.country}. Contact: {mail}.</>],
        },
        {
          h2: "2. Using this website",
          paras: [
            "By using this website you agree to these terms. Please don’t misuse it, for example by trying to break its security, copying it in bulk, or using it for anything unlawful.",
          ],
        },
        {
          h2: "3. Information only, not a promise of results",
          paras: [
            "Everything on this website, including our Journal, is general information. It is not legal, financial or professional advice for your specific situation.",
            "Marketing results depend on many things outside our control, such as your budget, product, market and the platforms’ own systems. Results we mention for past clients are real, but they are not a guarantee of what you will get. We do not guarantee rankings, followers, leads or sales.",
          ],
        },
        {
          h2: "4. Our services",
          paras: [
            "Scope, deliverables, timelines, fees and payment terms for any project are set out in a written proposal or agreement that we both accept. If anything there conflicts with these terms, the proposal or agreement wins.",
            "Advertising budgets are paid to the ad platforms (such as Meta or Google) and are separate from our fees. The platforms’ own terms apply to that spend.",
          ],
        },
        {
          h2: "5. Use of AI",
          paras: [
            "We use AI tools for parts of our work, such as research, drafting and AI-generated video. A person on our team reviews what we deliver. We tell you when a deliverable is substantially AI-generated, and we never use AI to misrepresent what your product looks like or does.",
          ],
        },
        {
          h2: "6. Intellectual property",
          paras: [
            "The design, text and code of this website belong to us. Work shown in our portfolio belongs to the respective clients or rights holders and is shown to illustrate work we did for them. Client names and logos are the trademarks of their owners.",
            "Who owns the work we create for you is set out in your proposal or agreement.",
          ],
        },
        {
          h2: "7. Links to other websites",
          paras: ["We link to client websites and to platforms such as WhatsApp and Instagram. We are not responsible for their content, availability or privacy practices."],
        },
        {
          h2: "8. Liability",
          paras: [
            "We provide this website “as is” and do our best to keep it accurate and available, but we can’t promise it will always be error-free or online. To the extent the law allows, we are not liable for any indirect loss arising from your use of this website. Nothing in these terms limits liability that cannot be limited by law.",
          ],
        },
        {
          h2: "9. Governing law",
          paras: [
            "These terms are governed by the laws of India, and the courts at New Delhi, India have jurisdiction. If you are a consumer living elsewhere, you keep any protections your local law gives you.",
          ],
        },
        {
          h2: "10. Changes",
          paras: [
            <>
              We may update these terms from time to time; the date at the top shows the latest version. See also our{" "}
              <Link href="/privacy" className="text-wine underline">Privacy Policy</Link> and{" "}
              <Link href="/refunds" className="text-wine underline">Refund Policy</Link>.
            </>,
          ],
        },
      ]}
    />
  );
}
