import type { Metadata } from "next";
import LegacyCourseRedirect from "./LegacyCourseRedirect";

// Old links (/course-details?course="Web Development") keep working by
// redirecting to /academy/<slug>. Not indexed; canonical is the catalogue.
export const metadata: Metadata = {
  title: "FutureLabs Academy Courses",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://futurelabs.ng/academy" },
};

export default function CourseDetailsRedirect() {
  return <LegacyCourseRedirect />;
}
