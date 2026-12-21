import type { Metadata } from "next";
import Link from "next/link";
import { ADDRESS, CLASSES_START, PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/lib/genesis2";

export const metadata: Metadata = {
  title: "You're in | Project Genesis 2",
  robots: { index: false, follow: false },
};

/**
 * Paystack sends the student here after paying. The payment itself is recorded by
 * the server (verify call + Paystack webhook), so this page only confirms and
 * explains the next steps.
 */
export default function ThankYou() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-10"
      style={{ background: "#FFFAF7", color: "#2B1A13", fontFamily: "Poppins, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
        <p className="text-4xl" aria-hidden="true">
          🎉
        </p>
        <h1 className="mt-2 text-3xl font-extrabold italic">
          You&apos;re <span style={{ color: "#FF904E" }}>in</span>
        </h1>
        <p className="mt-3 text-sm">
          Thank you for joining Project Genesis 2. We are confirming your payment now.
        </p>
        <ul className="mt-5 space-y-2 text-left text-sm">
          <li>1. Check your email for your receipt and next steps.</li>
          <li>2. We will message you on WhatsApp to confirm your seat.</li>
          <li>
            3. Classes start {CLASSES_START} at {ADDRESS}.
          </li>
        </ul>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          className="mt-6 block rounded-full px-6 py-3 font-semibold"
          style={{ background: "#FF904E", color: "#2B1A13" }}
        >
          Chat on WhatsApp · {PHONE_DISPLAY}
        </a>
        <Link href="/" className="mt-4 inline-block text-sm underline">
          futurelabs.ng
        </Link>
      </div>
    </main>
  );
}
