import Link from "next/link";
import Nav from "./headcomponents/Nav";
import { LEARNING_HUB_URL, loginUrl } from "@/lib/links";

/** Header for Academy pages: same links on every course page. */
export default function AcademyNav() {
  return (
    <nav
      aria-label="Academy"
      className="flex flex-wrap items-center justify-between gap-3 bg-white px-6 py-4 md:px-20"
    >
      <Nav />
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9rem] font-medium text-[#212C4A]">
        <li>
          <Link href="/academy#courses" className="hover:text-[#F57F20]">
            All courses
          </Link>
        </li>
        <li>
          <a
            href={LEARNING_HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F57F20]"
          >
            Self-paced Learning Hub
          </a>
        </li>
        <li>
          <a
            href={loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-[#F57F20] px-4 py-1.5 text-[#F57F20] hover:bg-[#F57F20] hover:text-white"
          >
            Log in
          </a>
        </li>
      </ul>
    </nav>
  );
}
