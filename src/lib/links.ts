/**
 * Every outbound link in the Academy flow goes through here, so the three
 * properties (futurelabs.ng, the LMS, the Learning Hub) are wired in one place.
 */

/** Student portal / LMS (repo: future-enroll-track). */
const PORTAL_ORIGIN = "https://admin.futurelabs.ng";

/** Public application and payment form. */
const ENROLL_URL = `${PORTAL_ORIGIN}/enroll`;

/** Login for existing students. */
export const loginUrl = `${PORTAL_ORIGIN}/login`;

/** Self-paced Learning Hub. */
export const LEARNING_HUB_URL = "https://ai.futurelabs.ng";

export const CONTACT = {
  phone: "0708 034 3781",
  tel: "+2347080343781",
  address: "#3 Chubb Road, Ikot Ekpene",
} as const;

/**
 * "Apply now" link to the portal's /enroll form. `program` is the course title,
 * which is how the portal names its programs; `course` is our slug and `plan`
 * the chosen length. The portal form should read these to pre-select the
 * programme (it does not yet: until then they are ignored and harmless).
 */
export function applyUrl(
  course?: { slug: string; title: string },
  source = "website",
  plan?: string
): string {
  const url = new URL(ENROLL_URL);
  if (course) {
    url.searchParams.set("program", course.title);
    url.searchParams.set("course", course.slug);
  }
  if (plan) url.searchParams.set("plan", plan);
  url.searchParams.set("source", source);
  return url.toString();
}
