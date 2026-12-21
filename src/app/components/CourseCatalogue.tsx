import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import { courses } from "@/data/courses";

/** The 10-course list from the flyer: number, name, one-liner, quick facts. */
export default function CourseCatalogue() {
  return (
    <section id="courses" className="mx-auto max-w-[1100px] scroll-mt-8 px-4 py-16">
      <p className="text-[0.8rem] font-bold uppercase tracking-[0.2em] text-[#212C4A]">
        {courses.length} career-ready courses
      </p>
      <h2 className="mt-2 text-[2rem] font-extrabold leading-9 text-[#231D4F] md:text-[2.6rem] md:leading-[3rem]">
        Learn the skills the{" "}
        <span className="text-[#F57F20]">future</span> is hiring for
      </h2>

      <ol className="mt-8 grid gap-3 md:grid-cols-2">
        {courses.map((course, i) => (
          <li key={course.slug} className="rounded-2xl bg-white shadow-sm">
            <Link
              href={`/academy/${course.slug}`}
              className="group flex h-full items-center gap-4 rounded-2xl px-4 py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F57F20]"
            >
              <span
                aria-hidden="true"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[1rem] font-bold md:h-14 md:w-14 ${
                  (i + Math.floor(i / 2)) % 2 === 0
                    ? "bg-[#F57F20] text-[#2A1A12]"
                    : "bg-[#2A1A12] text-[#F57F20]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[1.15rem] font-bold text-[#2A1A12] md:text-[1.4rem]">
                  {course.title}
                </span>
                <span className="block text-[0.9rem] text-[#B4501A]">
                  {course.tagline}
                </span>
                <span className="mt-1 block text-[0.75rem] text-gray-500">
                  6 or 12 months · {course.mode}
                </span>
              </span>
              <FaArrowRightLong
                aria-hidden="true"
                className="shrink-0 text-[#F57F20] transition-transform group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
