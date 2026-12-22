"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { ADDRESS, CLASSES_START, PHONE_DISPLAY, VERIFY_ENDPOINT, WHATSAPP_NUMBER } from "@/lib/genesis2";

type State = "checking" | "confirmed" | "unconfirmed";

/**
 * Paystack sends the student here with ?reference=. This page asks the server to confirm
 * that payment, which creates the enrollment (the server call is safe to repeat). The
 * Paystack webhook does the same in the background, so either one is enough.
 */
export default function ThankYouClient() {
  const [state, setState] = useState<State>("checking");
  const [reference, setReference] = useState("");

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("reference") || "";
    setReference(ref);
    if (!ref) {
      setState("unconfirmed");
      return;
    }
    let cancelled = false;
    // Card payments confirm at once; bank transfer and USSD can take a minute, so retry briefly.
    const attempt = async (n: number) => {
      try {
        const res = await fetch(`${VERIFY_ENDPOINT}?reference=${encodeURIComponent(ref)}`, { method: "POST" });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (data.status === "success") return setState("confirmed");
      } catch {
        /* network blip: fall through to retry */
      }
      if (cancelled) return;
      if (n < 6) setTimeout(() => attempt(n + 1), 5000);
      else setState("unconfirmed");
    };
    attempt(0);
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
    <header className="sticky top-0 z-50 bg-white px-2 py-2 shadow-sm">
      <Navigation />
    </header>
    <main
      className="flex min-h-[70vh] items-center justify-center px-4 py-10"
      style={{ background: "#FFFAF7", color: "#2B1A13", fontFamily: "Poppins, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
        {state === "confirmed" && (
          <>
            <p className="text-4xl" aria-hidden="true">🎉</p>
            <h1 className="mt-2 text-3xl font-extrabold italic">
              You&apos;re <span style={{ color: "#FF904E" }}>in</span>
            </h1>
            <p className="mt-3 text-sm">Payment confirmed. Thank you for joining Project Genesis 2.</p>
            <ul className="mt-5 space-y-2 text-left text-sm">
              <li>1. Check your email for your receipt.</li>
              <li>2. Our team will contact you to confirm your seat and send next steps.</li>
              <li>3. Classes start {CLASSES_START} at {ADDRESS}.</li>
            </ul>
          </>
        )}
        {state === "checking" && (
          <>
            <h1 className="text-2xl font-extrabold">Confirming your payment…</h1>
            <p className="mt-3 text-sm">This usually takes a few seconds. Please keep this page open.</p>
          </>
        )}
        {state === "unconfirmed" && (
          <>
            <h1 className="text-2xl font-extrabold">We could not confirm your payment yet</h1>
            <p className="mt-3 text-sm">
              If you were charged, do not pay again. Message us with your reference and we will confirm your seat.
              {reference ? <> Your reference: <strong>{reference}</strong></> : null}
            </p>
          </>
        )}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}${reference ? `?text=${encodeURIComponent(`Hello FutureLabs, my Project Genesis 2 payment reference is ${reference}.`)}` : ""}`}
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
    <Footer />
    </div>
  );
}
