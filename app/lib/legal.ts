// Shared business details used across legal pages and the footer.
// Confirm the legal entity name, registered address and grievance officer before launch.
import { SITE } from "@/app/lib/site";

export const BUSINESS = {
  tradingName: "Humanverse",
  country: "India",
  email: SITE.email,
  phone: SITE.phone,
  grievanceOfficer: "Mahi, Founder",
  lastUpdated: "5 December 2026",
};

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/refunds", label: "Refund Policy" },
];
