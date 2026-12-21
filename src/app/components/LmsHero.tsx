import Link from "next/link";
import { applyUrl } from "@/lib/links";
export default function LmsHero() {
  return (
    <section className="h-screen">
      <div className="flex flex-col px-5 items-start justify-start w-full relative lg:px-12">
        <video
          src="/hero-video.mp4"
          width="100%"
          height="100%"
          autoPlay={true}
          muted={true}
          loop={true}
          className="absolute top-0 left-0 z-[-2] object-cover h-screen"
        ></video>
        <div className="flex flex-col w-full md:max-w-[1130px]  mx-auto  mt-[20rem] mb-20 ">
          <h1 className="font-semibold text-[2rem] leading-8 w-full text-white">
            Where Your Journey to <br />
            <span className="text-[#F57F20]">Infinite Possibilities</span>{" "}
            <br />
            Begins.
          </h1>
          <p className="font-medium mt-3 text-white text-[0.8rem]">
            Learn, Create, and Thrive with Future-Ready Tech Skills
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href="#courses"
              className="font-semibold rounded-md bg-[#F57f20] px-10 py-3 text-white text-[0.8rem] flex items-center justify-center"
            >
              Browse courses
            </Link>
            <a
              href={applyUrl(undefined, "academy-hero")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold rounded-md border border-white px-10 py-3 text-white text-[0.8rem] flex items-center justify-center"
            >
              Apply now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
