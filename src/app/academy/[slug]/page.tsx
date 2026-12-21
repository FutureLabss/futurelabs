import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PiStudent } from "react-icons/pi";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

import AcademyNav from "@/app/components/AcademyNav";
import CourseTabs from "@/app/components/CourseTabs";
import Footer from "@/app/components/Footer";
import {
  MIN_FIRST_PAYMENT,
  PLANS,
  courses,
  formatNaira,
  getCourse,
  getNeighbours,
} from "@/data/courses";
import { CONTACT, LEARNING_HUB_URL, applyUrl } from "@/lib/links";

// Static export: only the slugs below exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const course = getCourse(params.slug);
  if (!course) return {};
  const title = `${course.title} Course | FutureLabs Academy`;
  const description = `${course.tagline} ${course.about}`;
  const url = `https://futurelabs.ng/academy/${course.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website" },
  };
}

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = getCourse(params.slug);
  if (!course) notFound();

  const { prev, next } = getNeighbours(course.slug);
  const apply = applyUrl(course, "course-page");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.about,
    url: `https://futurelabs.ng/academy/${course.slug}`,
    provider: {
      "@type": "Organization",
      name: "FutureLabs",
      sameAs: "https://futurelabs.ng",
    },
  };

  return (
    <div className="bg-[#F5F5FA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AcademyNav />

      <main className="mx-auto px-4 xl:max-w-[1300px]">
        <nav aria-label="Breadcrumb" className="py-4 text-[0.85rem] text-gray-500">
          <Link href="/academy" className="hover:text-[#F57F20]">
            Academy
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page" className="text-[#212C4A]">
            {course.title}
          </span>
        </nav>

        {/* Banner */}
        <div className="relative h-[220px] w-full overflow-hidden rounded-2xl md:h-[300px]">
          <Image
            src={course.image}
            alt={`${course.title} course`}
            priority
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
            <h1 className="text-3xl font-bold md:text-4xl">{course.title}</h1>
            <p className="mt-2 max-w-xl text-[0.95rem] text-white/90">
              {course.tagline}
            </p>
          </div>
        </div>

        <div className="mt-6 gap-6 md:flex">
          <div className="md:w-[65%]">
            <CourseTabs course={course} />

            <section className="mt-8">
              <h2 className="mb-2 text-xl font-bold">This course includes</h2>
              <ul className="space-y-3 rounded-md bg-white p-6 text-gray-600 shadow-sm">
                {[
                  "Hands-on projects every month, not just theory",
                  "A capstone project for your portfolio",
                  "Assignments to track your progress",
                  course.mode === "Hybrid" ? "Hybrid classes: online and in person" : "Online classes",
                  "Access to the Self-paced Learning Hub",
                  "Flexible payment: start from ₦50,000, pay the rest in instalments",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <PiStudent aria-hidden="true" className="shrink-0" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8 rounded-2xl bg-[#212C4A] p-6 text-white">
              <h2 className="text-lg font-bold">Want to start at your own pace?</h2>
              <p className="mt-1 text-[0.9rem] text-white/80">
                Explore the Self-paced Learning Hub while you decide on a cohort.
              </p>
              <a
                href={LEARNING_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-semibold text-[#F57F20] underline"
              >
                Open the Learning Hub
              </a>
            </section>
          </div>

          {/* Details card */}
          <aside className="mt-6 md:mt-0 md:w-[35%]">
            <div className="rounded-md bg-[#212C4A] p-8 text-white shadow-md md:sticky md:top-6">
              <dl className="space-y-4">
                {PLANS.map((plan) => (
                  <div key={plan.id}>
                    <dt className="text-sm text-white/70">{plan.label}</dt>
                    <dd className="text-xl font-bold">
                      {formatNaira(plan.totalFee)}
                    </dd>
                    <dd className="text-[0.85rem] text-white/80">
                      start from {formatNaira(MIN_FIRST_PAYMENT)}, pay the rest in instalments
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="text-sm text-white/70">Next cohort</dt>
                  <dd className="font-semibold">
                    {course.nextCohort ?? "Dates announced soon"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-white/70">Format</dt>
                  <dd className="font-semibold">
                    {course.mode === "Hybrid"
                      ? "Hybrid (online and in person)"
                      : course.mode}
                  </dd>
                </div>
              </dl>

              <a
                href={apply}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block rounded-xl bg-[#F57F20] px-6 py-3 text-center font-semibold text-white hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Apply now
              </a>

              <p className="mt-4 text-[0.85rem] text-white/80">
                Questions? Call{" "}
                <a className="underline" href={`tel:${CONTACT.tel}`}>
                  {CONTACT.phone}
                </a>{" "}
                or visit us at {CONTACT.address}.
              </p>
            </div>
          </aside>
        </div>

        {/* Prev / next */}
        <nav
          aria-label="Other courses"
          className="mb-20 mt-12 flex items-center justify-between gap-4 border-t border-gray-200 pt-6 text-[0.9rem]"
        >
          <Link
            href={`/academy/${prev.slug}`}
            className="flex items-center gap-2 text-[#212C4A] hover:text-[#F57F20]"
          >
            <FaArrowLeftLong aria-hidden="true" />
            <span>
              <span className="block text-[0.7rem] text-gray-500">Previous</span>
              {prev.title}
            </span>
          </Link>
          <Link href="/academy#courses" className="text-center font-semibold text-[#F57F20]">
            All courses
          </Link>
          <Link
            href={`/academy/${next.slug}`}
            className="flex items-center gap-2 text-right text-[#212C4A] hover:text-[#F57F20]"
          >
            <span>
              <span className="block text-[0.7rem] text-gray-500">Next</span>
              {next.title}
            </span>
            <FaArrowRightLong aria-hidden="true" />
          </Link>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
