"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  ADDRESS,
  BANK,
  CLASSES_START,
  COURSES,
  MAX_AGE,
  MAX_SEATS_PER_ORDER,
  MIN_AGE,
  NIGER_DELTA_STATES,
  PAY_ENDPOINT,
  LEAD_ENDPOINT,
  PHONE_DISPLAY,
  PRICE_NORMAL,
  SEATS_AVAILABLE,
  WHATSAPP_NUMBER,
  captureUtm,
  naira,
  offerIsOpen,
  savePercent,
  seatPrice,
  timeLeft,
} from "@/lib/genesis2";

const BROWN = "#2B1A13";
const ORANGE = "#FF904E";
const CREAM = "#FFFAF7";

/** Real student results go here. The section stays hidden until there are some. */
// Alumni testimonials already published on futurelabs.ng (src/data/data.ts), used verbatim.
const TESTIMONIALS: { name: string; result: string; quote: string }[] = [
  {
    name: "Justin Mark",
    result: "Business Development Manager",
    quote:
      "My experience at Future Labs, coupled with the opportunity to collaborate with an incredible community of talented innovators, has propelled my career to new heights. It gave me global exposure, led to an invaluable role at one of Nigeria’s top talent accelerators, and ultimately, to my current position as a manager at a leading UK EdTech firm.",
  },
  {
    name: "Usenmfon Uko",
    result: "Developer",
    quote:
      "Every day, I am grateful for the people and opportunities that have made my tech journey a breeze. Especially when I took a leap of faith by quitting my teaching job as a classroom teacher to start a tech career with little savings. My strategy? It's either it works or it works.",
  },
  {
    name: "Ukpono Titus",
    result: "Developer",
    quote:
      "Futurelabs provided me with the perfect platform to grow as a software developer. Their guidance and support helped me transition to Alphapay, where I now develop enterprise software solutions.",
  },
  {
    name: "Peter Ime",
    result: "Software Engineer",
    quote: "FutureLabs has been the shoulder I needed to hone my tech skills and build a successful career.",
  },
  {
    name: "Awah Bright",
    result: "Developer",
    quote:
      "The journey has not been smooth but I had a good start on the shoulder of @FutureLabsNG So if you are looking for a tech hub, community to join, visit them, their physical location is in Ikot Ekpene, Akwa Ibom State.",
  },
];

const FAQ = [
  ["When do classes start?", `Classes start on ${CLASSES_START}.`],
  [
    "Is it online or physical?",
    `Training is hybrid, followed by an internship. Physical sessions hold at ${ADDRESS}. We confirm the exact class days and times with you after you sign up.`,
  ],
  [
    "How long is the course?",
    `The course runs for 6 months, with classes 3 times a week. Classes start on ${CLASSES_START}.`,
  ],
  [
    "Can I pay in instalments?",
    `The Christmas price is a single ${naira(100_000)} payment per seat. If you need to spread payment, message us on WhatsApp before the offer ends.`,
  ],
  [
    "Can I buy for someone else?",
    `Yes. Choose more than one seat (up to ${MAX_SEATS_PER_ORDER}). We will message you on WhatsApp for each person's name, email and course. Every seat holder must live in the Niger Delta and be aged ${MIN_AGE} to ${MAX_AGE}.`,
  ],
  [
    "What if I miss a class?",
    "Tell your tutor and we will share the recording or materials so you can catch up. Attendance still counts towards your certificate.",
  ],
  [
    "Do I get a certificate?",
    "Yes. You earn a FutureLabs certificate when you complete your course.",
  ],
] as const;

function toWhatsAppDigits(raw: string): string {
  const d = raw.replace(/[^0-9+]/g, "");
  if (d.startsWith("+")) return d;
  if (d.startsWith("234")) return `+${d}`;
  if (d.startsWith("0")) return `+234${d.slice(1)}`;
  return d;
}

export default function Genesis2Client() {
  const [now, setNow] = useState<number | null>(null);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fallbackSent, setFallbackSent] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    state: "",
    age: "",
    course: "",
    seats: "1",
  });
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  // Bot guards: a hidden field real people never see, and when the page opened.
  const [website, setWebsite] = useState("");
  const [openedAt] = useState(() => Date.now());

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    setUtm(captureUtm(window.location.search, window.sessionStorage));
  }, []);

  const open = now === null ? true : offerIsOpen(now);
  const price = now === null ? seatPrice(0) : seatPrice(now);
  const left = useMemo(() => timeLeft(now ?? 0), [now]);
  const seats = Math.min(MAX_SEATS_PER_ORDER, Math.max(1, parseInt(form.seats, 10) || 1));
  const total = price * seats;
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const goToForm = () => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const age = parseInt(form.age, 10);
    if (!(age >= MIN_AGE && age <= MAX_AGE)) {
      setError(`Genesis is for people aged ${MIN_AGE} to ${MAX_AGE}.`);
      return;
    }
    const phone = toWhatsAppDigits(form.phone);
    if (!/^\+[1-9]\d{9,14}$/.test(phone)) {
      setError("Enter your WhatsApp number, e.g. 0708 034 3781.");
      return;
    }
    const course = COURSES.find((c) => c.slug === form.course);
    if (!course) {
      setError("Choose a course.");
      return;
    }

    if (!PAY_ENDPOINT) {
      // Online payment is not switched on yet: send the details to WhatsApp instead.
      const text =
        `Hello FutureLabs, I want to sign up for Project Genesis 2.\n` +
        `Name: ${form.full_name}\nEmail: ${form.email}\nWhatsApp: ${phone}\n` +
        `State: ${form.state}\nAge: ${age}\nCourse: ${course.title}\nSeats: ${seats}\n` +
        `Total: ${naira(total)}` +
        (Object.keys(utm).length ? `\nSource: ${utm.utm_source ?? ""} ${utm.utm_campaign ?? ""}` : "");
      // Save the sign-up in the LMS too, so it is not lost if the WhatsApp message is never sent.
      // Fire and forget: it must never block opening WhatsApp.
      try {
        void fetch(LEAD_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            hub_slug: "futurelabs",
            full_name: form.full_name.trim(),
            email: form.email.trim(),
            phone,
            source: "website",
            source_detail: `Project Genesis 2 | ${course.title} | ${seats} seat(s) | ${form.state} | age ${age}`,
            utm_source: utm.utm_source,
            utm_medium: utm.utm_medium,
            utm_campaign: utm.utm_campaign,
            marketing_consent: whatsappOptIn,
            website,
          }),
        }).catch(() => undefined);
      } catch {
        /* never block the WhatsApp hand-off */
      }
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setFallbackSent(true);
      return;
    }

    setBusy(true);
    try {
      const res = await fetch(PAY_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaign: "project-genesis-2",
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          phone,
          state: form.state,
          age,
          course_slug: course.slug,
          course_title: course.title,
          seats,
          whatsapp_opt_in: whatsappOptIn,
          website,
          elapsed_ms: Date.now() - openedAt,
          utm,
          callback_url: `${window.location.origin}/projectgenesis2/thank-you`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.authorization_url) throw new Error(data.error || "Could not start payment. Please try again.");
      window.location.href = data.authorization_url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start payment.");
      setBusy(false);
    }
  }

  const cta = `Sign up now – ${naira(price)}`;
  const input = "mt-1 w-full rounded-xl border border-[#E8D9CF] bg-white px-4 py-3 text-[15px] outline-none focus:border-[#FF904E]";

  return (
    <div style={{ fontFamily: "Poppins, system-ui, sans-serif", background: CREAM, color: BROWN }} className="pb-20 md:pb-0">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;1,800;1,900&display=swap"
      />

      {/* Top bar */}
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
        <Image src="/Futurelabs-logo.png" alt="FutureLabs" width={140} height={28} priority className="h-auto w-[120px] md:w-[140px]" />
        <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
          <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#B4501A" }}>
            Sponsored by
          </span>
          <Image src="/images/pind-logo.png" alt="PIND Foundation" width={87} height={36} className="h-7 w-auto" />
        </div>
      </header>

      {/* 1. Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-10 pt-4 md:pt-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B4501A]">
          {open ? "Christmas offer ends Dec 24" : "Offer ended"} · Classes start Jan 18
        </p>
        <h1 className="mt-2 text-[2.6rem] font-extrabold italic leading-[1.05] md:text-7xl">
          Gift yourself <br />a <span style={{ color: ORANGE }}>future</span>
        </h1>
        <p className="mt-3 max-w-xl text-base md:text-lg">Learn the skills the future is hiring for.</p>

        <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2 rounded-3xl p-5 md:p-7" style={{ background: ORANGE }}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">{open ? "Christmas price" : "Price per seat"}</p>
            <p className="text-5xl font-extrabold italic leading-none md:text-6xl">{naira(price)}</p>
          </div>
          {open && (
            <>
              <p className="pb-1 text-xl font-semibold line-through opacity-70">{naira(PRICE_NORMAL)}</p>
              <p className="rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ background: BROWN }}>
                Save {savePercent()}%
              </p>
            </>
          )}
        </div>

        <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm" aria-live="off">
          {open ? (
            <div className="flex items-center gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B4501A]">Offer ends in</p>
              <div className="flex gap-2 text-center" role="timer" aria-label="Time left on the Christmas offer">
                {(
                  [
                    ["Days", left.days],
                    ["Hrs", left.hours],
                    ["Min", left.minutes],
                    ["Sec", left.seconds],
                  ] as const
                ).map(([label, v]) => (
                  <div key={label} className="min-w-[48px] rounded-xl px-2 py-1.5 text-white" style={{ background: BROWN }}>
                    <p className="text-lg font-semibold leading-none">{now === null ? "--" : String(v).padStart(2, "0")}</p>
                    <p className="text-[9px] uppercase tracking-wider opacity-80">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-lg font-semibold">Offer ended</p>
          )}
          <p className="mt-3 text-sm">
            {SEATS_AVAILABLE ? `Only ${SEATS_AVAILABLE} seats.` : "Seats are limited."} Classes start {CLASSES_START}.
          </p>
        </div>

        <button
          type="button"
          onClick={goToForm}
          className="mt-5 rounded-full px-8 py-4 text-base font-semibold text-white"
          style={{ background: BROWN }}
        >
          Sign up now →
        </button>
      </section>

      {/* 2. Courses */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em]">10 career-ready courses</p>
        <h2 className="mt-1 text-3xl font-extrabold italic md:text-4xl">
          Pick the skill you want to <span style={{ color: ORANGE }}>own</span>
        </h2>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {COURSES.map((c, i) => (
            <li key={c.slug} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                style={i % 2 === 0 ? { background: ORANGE, color: BROWN } : { background: BROWN, color: ORANGE }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm text-[#B4501A]">{c.hook}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Why FutureLabs */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-3xl font-extrabold italic md:text-4xl">
          Why <span style={{ color: ORANGE }}>FutureLabs</span>
        </h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {[
            ["Hands-on", "You build real projects, not just watch lessons."],
            ["Career-ready", "Training followed by an internship, built around what employers hire for."],
            ["Certificate", "Finish your course and earn a FutureLabs certificate."],
            ["Mentorship", "Tutors and mentors who guide you from day one."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm">
          Hybrid training with an internship. The course runs for 6 months, with classes 3 times a week. Classes start {CLASSES_START} at {ADDRESS} and online.
        </p>
      </section>

      {/* 3b. Financial benefits of a tech skill */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-3xl font-extrabold italic md:text-4xl">
          A skill that <span style={{ color: ORANGE }}>pays you back</span>
        </h2>
        <p className="mt-3 text-sm md:text-base">
          Businesses everywhere need people who can build websites and apps, design, run ads, analyse data and automate work. Here is what that can mean for your money.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {[
            ["Earn from a skill, not just a job", "Employers hire for these skills, and you can also sell them directly to clients as a freelancer."],
            ["Work for clients anywhere", "Most tech work can be done remotely, so you can serve customers in your city, across Nigeria or abroad."],
            ["Start earning early", "Once you have a few projects to show, you can begin taking small paid jobs while you keep learning."],
            ["Pay once, keep it for life", "You pay once and keep the skill. It can keep earning for you long after the course ends."],
            ["Grow your own business", "Business owners can build their site, run their ads and read their numbers themselves, instead of paying someone each time."],
            ["Build your own income streams", "Freelancing, a better-paid role, or a side income: a tech skill gives you more than one way to earn."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-4 shadow-sm">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs opacity-70">
          What you earn depends on your effort, your course and the market. We do not promise a specific income.
        </p>
      </section>

      {/* 4. Who it's for */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-3xl font-extrabold italic md:text-4xl">
          Who it&apos;s <span style={{ color: ORANGE }}>for</span>
        </h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {[
            "Beginners starting from zero",
            "Career switchers who want a new path",
            "Students and recent graduates",
            "Job seekers who want to be job-ready",
            "Business owners who want digital skills to grow their business",
          ].map((t) => (
            <li key={t} className="rounded-2xl bg-white p-4 font-medium shadow-sm">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          No tech background needed. Genesis is open to residents of the Niger Delta aged {MIN_AGE} to {MAX_AGE}.
        </p>
      </section>

      {/* 5. Proof (hidden until real testimonials are added) */}
      {TESTIMONIALS.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-10">
          <h2 className="text-3xl font-extrabold italic md:text-4xl">What our alumni say</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-white p-5 shadow-sm">
                <blockquote className="text-sm">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">
                  {t.name} <span className="font-normal text-[#B4501A]">· {t.result}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 6. Sign-up */}
      <section id="signup" className="mx-auto max-w-2xl scroll-mt-4 px-4 py-10">
        <h2 className="text-3xl font-extrabold italic md:text-4xl">
          Secure your <span style={{ color: ORANGE }}>seat</span>
        </h2>
        <form onSubmit={submit} className="mt-5 space-y-4 rounded-3xl bg-white p-5 shadow-sm md:p-7">
          <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Full name
            <input required autoComplete="name" className={input} value={form.full_name} onChange={set("full_name")} />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input required type="email" autoComplete="email" className={input} value={form.email} onChange={set("email")} />
          </label>
          <label className="block text-sm font-medium">
            WhatsApp number
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0708 034 3781"
              className={input}
              value={form.phone}
              onChange={set("phone")}
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium">
              State of residence
              <select required className={input} value={form.state} onChange={set("state")}>
                <option value="">Select</option>
                {NIGER_DELTA_STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Age
              <input required type="number" min={MIN_AGE} max={MAX_AGE} inputMode="numeric" className={input} value={form.age} onChange={set("age")} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Course
            <select required className={input} value={form.course} onChange={set("course")}>
              <option value="">Choose a course</option>
              {COURSES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Number of seats
            <select className={input} value={form.seats} onChange={set("seats")}>
              {Array.from({ length: MAX_SEATS_PER_ORDER }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          {seats > 1 && (
            <p className="text-sm">We will message you on WhatsApp for the name, email and course of each extra seat holder.</p>
          )}

          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4"
              checked={whatsappOptIn}
              onChange={(e) => setWhatsappOptIn(e.target.checked)}
            />
            <span>Message me on WhatsApp with my receipt, seat confirmation and class updates. (We always email you too.)</span>
          </label>

          <div className="flex items-center justify-between rounded-2xl px-4 py-3" style={{ background: "#FFF1E8" }}>
            <span className="text-sm">
              {seats} × {naira(price)}
            </span>
            <span className="text-xl font-extrabold italic">{naira(total)}</span>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full px-6 py-4 text-base font-semibold text-white disabled:opacity-60"
            style={{ background: BROWN }}
          >
            {busy ? "Starting payment…" : PAY_ENDPOINT ? `Pay ${naira(total)} with Paystack` : `Sign up – ${naira(total)}`}
          </button>
          <p className="text-center text-xs">
            {PAY_ENDPOINT
              ? "Pay securely by card, bank transfer or USSD."
              : "Online payment opens shortly. Submit and we will confirm your seat on WhatsApp."}
          </p>

          {fallbackSent && (
            <div className="rounded-2xl bg-[#FFF1E8] p-4 text-sm">
              <p className="font-semibold">Your details are ready in WhatsApp. To pay by transfer:</p>
              <p className="mt-1">
                {BANK.bank} · {BANK.account} · {BANK.name}
              </p>
              <p className="mt-1">Send your receipt on WhatsApp to confirm your seat.</p>
            </div>
          )}
        </form>
      </section>

      {/* 7. FAQ */}
      <section className="mx-auto max-w-2xl px-4 py-10">
        <h2 className="text-3xl font-extrabold italic md:text-4xl">
          Questions, <span style={{ color: ORANGE }}>answered</span>
        </h2>
        <div className="mt-5 space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="rounded-2xl bg-white p-4 shadow-sm">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-sm">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="px-4 py-10 text-white" style={{ background: BROWN }}>
        <div className="mx-auto flex max-w-5xl flex-col gap-3 text-sm md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>{ADDRESS}</p>
            <p>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="underline">
                {PHONE_DISPLAY}
              </a>
            </p>
            <p>
              <a href="https://www.futurelabs.ng" className="underline">
                www.futurelabs.ng
              </a>
            </p>
            <p className="pt-2 text-xs opacity-80">Sponsored by PIND</p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello FutureLabs, I have a question about Project Genesis 2.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-full px-6 py-3 font-semibold"
            style={{ background: ORANGE, color: BROWN }}
          >
            Chat on WhatsApp
          </a>
        </div>
      </footer>

      {/* Sticky mobile bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8D9CF] bg-white/95 p-3 md:hidden">
        <button
          type="button"
          onClick={goToForm}
          className="w-full rounded-full py-3.5 text-base font-semibold text-white"
          style={{ background: BROWN }}
        >
          {cta}
        </button>
      </div>
    </div>
  );
}
