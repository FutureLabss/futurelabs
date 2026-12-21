import type { Metadata } from "next";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "You're in | Project Genesis 2",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return <ThankYouClient />;
}
