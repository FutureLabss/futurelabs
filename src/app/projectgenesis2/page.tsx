import type { Metadata } from "next";
import Genesis2Client from "./Genesis2Client";

export const metadata: Metadata = {
  title: "Project Genesis 2 | Gift yourself a future | FutureLabs x PIND",
  description:
    "Christmas offer: ₦100,000 for a January 2027 tech course at FutureLabs, sponsored by PIND. Offer ends December 24, 2026. Classes start January 18.",
  alternates: { canonical: "https://futurelabs.ng/projectgenesis2" },
  openGraph: {
    title: "Project Genesis 2: Gift yourself a future",
    description: "10 career-ready tech courses at ₦100,000. Offer ends December 24. Sponsored by PIND.",
    url: "https://futurelabs.ng/projectgenesis2",
    type: "website",
  },
};

export default function Page() {
  return <Genesis2Client />;
}
