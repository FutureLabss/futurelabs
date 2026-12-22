/**
 * Project Genesis 2: January 2027 cohort, sponsored by PIND.
 * Everything the landing page needs to change lives here.
 */

/** Offer closes 24 Dec 2026, 11:59 PM WAT (UTC+1). */
export const OFFER_ENDS_AT = "2026-12-24T23:59:59+01:00";
export const CLASSES_START = "Monday, January 18, 2027";

export const PRICE_OFFER = 100_000;
export const PRICE_NORMAL = 200_000;
export const MAX_SEATS_PER_ORDER = 5;

/**
 * TODO(owner): the number of seats on offer. While null the page says "Seats are
 * limited" without a number. Set it, e.g. 50, to show "Only N seats".
 */
export const SEATS_AVAILABLE: number | null = 20;

/** Genesis eligibility: Niger Delta residents aged 16 to 35. */
export const MIN_AGE = 16;
export const MAX_AGE = 35;
export const NIGER_DELTA_STATES = [
  "Abia",
  "Akwa Ibom",
  "Bayelsa",
  "Cross River",
  "Delta",
  "Edo",
  "Imo",
  "Ondo",
  "Rivers",
] as const;

export const WHATSAPP_NUMBER = "2347080343781";
export const PHONE_DISPLAY = "0708 034 3781";
export const ADDRESS = "#3 Chubb Road, Ikot Ekpene";

/** Moniepoint account for bank-transfer fallback (see future-enroll-track siteConfig). */
export const BANK = { bank: "Moniepoint MFB", account: "8288339819", name: "FutureLabs Ltd" };

const FUNCTIONS = "https://ozjxktxbzhkujavmzjrf.supabase.co/functions/v1";

/**
 * Where the sign-up form posts (the paystack-enroll-init edge function). The function is
 * public and prices everything on the server, so no key is needed in the browser.
 * Set NEXT_PUBLIC_GENESIS_PAY_URL to "off" to fall back to the WhatsApp message.
 */
export const PAY_ENDPOINT =
  process.env.NEXT_PUBLIC_GENESIS_PAY_URL === "off"
    ? ""
    : process.env.NEXT_PUBLIC_GENESIS_PAY_URL || `${FUNCTIONS}/paystack-enroll-init`;
/** Confirms a payment by its Paystack reference and creates the enrollment. */
export const VERIFY_ENDPOINT = `${FUNCTIONS}/paystack-verify`;
/**
 * Sign-ups are also saved to the LMS as CRM leads (same capture-lead function the
 * admin sign-in page uses), so nobody is lost if they never send the WhatsApp message.
 */
export const LEAD_ENDPOINT = `${FUNCTIONS}/capture-lead`;

/** Course length in months. Every course is 6 months except Content Creation (3 months). */
export const COURSES = [
  { slug: "software-engineering", title: "Software Engineering", months: 6, hook: "Turn ideas into apps people actually use." },
  { slug: "machine-learning-ai", title: "Machine Learning & AI", months: 6, hook: "Teach computers to learn, predict and see." },
  { slug: "ai-automation", title: "AI Automation", months: 6, hook: "Let AI do the busywork while you do the big work." },
  { slug: "cybersecurity", title: "Cybersecurity", months: 6, hook: "Be the reason hackers fail." },
  { slug: "data-analysis", title: "Data Analysis", months: 6, hook: "Find the story hiding in the numbers." },
  { slug: "product-design", title: "Product Design", months: 6, hook: "Design apps people love to tap." },
  { slug: "graphic-design", title: "Graphic Design", months: 6, hook: "Make brands impossible to scroll past." },
  { slug: "digital-marketing", title: "Digital Marketing", months: 6, hook: "Get brands seen, clicked and bought." },
  { slug: "virtual-assistance", title: "Virtual Assistance", months: 6, hook: "Work for clients worldwide, from anywhere." },
  { slug: "content-creation", title: "Content Creation", months: 3, hook: "Make content people share, save and follow." },
] as const;

export function offerIsOpen(now: number = Date.now()): boolean {
  return now <= new Date(OFFER_ENDS_AT).getTime();
}

/** Price per seat right now: ₦100,000 until the deadline, ₦200,000 after. */
export function seatPrice(now: number = Date.now()): number {
  return offerIsOpen(now) ? PRICE_OFFER : PRICE_NORMAL;
}

export function savePercent(): number {
  return Math.round(((PRICE_NORMAL - PRICE_OFFER) / PRICE_NORMAL) * 100);
}

export function naira(n: number): string {
  return `₦${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function timeLeft(now: number = Date.now()) {
  const ms = Math.max(0, new Date(OFFER_ENDS_AT).getTime() - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    ended: ms === 0,
  };
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"] as const;

/** Reads UTM params from the URL; remembers the first ones seen this session. */
export function captureUtm(search: string, storage: Pick<Storage, "getItem" | "setItem">): Record<string, string> {
  const params = new URLSearchParams(search);
  const fresh: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) fresh[k] = v.slice(0, 200);
  }
  try {
    if (Object.keys(fresh).length) {
      storage.setItem("g2_utm", JSON.stringify(fresh));
      return fresh;
    }
    return JSON.parse(storage.getItem("g2_utm") || "{}");
  } catch {
    return fresh;
  }
}
