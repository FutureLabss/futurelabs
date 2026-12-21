import type { StaticImageData } from "next/image";

import frame1 from "@/app/assets/images/Frame1.jpg";
import frame2 from "@/app/assets/images/Frame2.jpg";
import frame3 from "@/app/assets/images/Frame3.jpg";
import frame5 from "@/app/assets/images/Frame5.jpg";
import frame6 from "@/app/assets/images/Frame6.jpg";
import frame4 from "@/app/assets/images/Frame4.jpg";
import focus from "@/app/assets/images/focus.jpg";
import hero3 from "@/app/assets/images/hero--3.jpg";
import hero4 from "@/app/assets/images/hero--4.jpg";
import hero5 from "@/app/assets/images/hero--5.jpg";

/**
 * The single source of truth for the Academy catalogue (the 10-course flyer).
 * The catalogue page, course pages, sitemap and "Apply" links all read this.
 *
 * Pricing is the same for every course (see PLANS). `nextCohort` (null renders
 * as "Dates announced soon") is the next cohort start, currently 18 January 2027.
 *
 * DRAFT: `learn`, `tools`, `admission` and `chooseIf` were written from each
 * course's old description and tagline. Have the course lead review them.
 */
export interface Course {
  /** URL id: /academy/<slug>. Also sent to the portal as ?course=<slug>. */
  slug: string;
  title: string;
  /** One-liner from the flyer. */
  tagline: string;
  /** Longer overview shown on the course page. */
  about: string;
  learn: string[];
  tools: string[];
  admission: string[];
  /** "Choose this if…" line, to tell similar courses apart. */
  chooseIf: string;
  /** How it is delivered. */
  mode: "Online" | "Hybrid";
  /** Next cohort start, e.g. "March 2027". null = dates announced soon. */
  nextCohort: string | null;
  image: StaticImageData;
}

const NO_EXPERIENCE =
  "No prior experience is required. A laptop, a stable internet connection and a willingness to practise every week.";

/**
 * Regular prices, the same for every course. Students can start with as little
 * as MIN_FIRST_PAYMENT and pay the balance in instalments.
 */
export const MIN_FIRST_PAYMENT = 50000;

export interface Plan {
  id: "6-months" | "12-months";
  label: string;
  months: number;
  totalFee: number;
}

export const PLANS: Plan[] = [
  { id: "6-months", label: "6 Months", months: 6, totalFee: 200000 },
  { id: "12-months", label: "1 Year", months: 12, totalFee: 300000 },
];

export const courses: Course[] = [
  {
    slug: "software-engineering",
    title: "Software Engineering",
    tagline: "Turn ideas into apps people actually use.",
    about:
      "Step into software engineering and build modern, interactive web applications from scratch. You start with HTML, CSS and JavaScript, move on to a front-end framework, then build the backend with Node.js and ship real projects.",
    learn: [
      "HTML, CSS and responsive layouts",
      "JavaScript fundamentals and modern ES6+",
      "React and component-based front ends",
      "Backend development with Node.js and APIs",
      "Databases, version control and deployment",
      "Performance, debugging and working in a team",
    ],
    tools: ["HTML/CSS", "JavaScript", "React", "Node.js", "Git & GitHub"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want to build and ship working software end to end.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: frame1,
  },
  {
    slug: "machine-learning-ai",
    title: "Machine Learning & AI",
    tagline: "Teach computers to learn, predict and see.",
    about:
      "Learn how machine learning models are built, trained and evaluated, from preparing data to predicting outcomes and working with images and language.",
    learn: [
      "Python for data and machine learning",
      "Preparing, cleaning and exploring data",
      "Supervised and unsupervised learning",
      "Neural networks, computer vision and language basics",
      "Evaluating and improving models",
      "Putting a model to work in a simple app",
    ],
    tools: ["Python", "NumPy & pandas", "scikit-learn", "Jupyter"],
    admission: [
      "Basic comfort with computers and school-level maths. Programming experience is helpful but not required.",
    ],
    chooseIf: "You want to build systems that learn from data.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: hero5,
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    tagline: "Let AI do the busywork while you do the big work.",
    about:
      "Learn to hand repetitive work to AI: connect your everyday tools, build automated workflows and create assistants that save hours every week.",
    learn: [
      "Where AI and automation fit in real work",
      "Prompting that gets reliable results",
      "Building no-code and low-code workflows",
      "Connecting apps and APIs together",
      "Building simple AI assistants and chatbots",
      "Measuring the time and cost you save",
    ],
    tools: ["AI assistants", "Workflow automation tools", "Spreadsheets", "APIs"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want to work faster by automating what you already do.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: frame4,
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    tagline: "Be the reason hackers fail.",
    about:
      "Learn how systems get attacked and how to defend them: from networking basics to finding weaknesses, securing accounts and responding to incidents.",
    learn: [
      "Networking and operating system fundamentals",
      "Common threats, attacks and vulnerabilities",
      "Securing accounts, devices and applications",
      "Ethical hacking and vulnerability assessment",
      "Monitoring, incident response and reporting",
      "Security habits for teams and businesses",
    ],
    tools: ["Linux", "Network scanners", "Security testing tools"],
    admission: [
      "Basic comfort with computers. No security or programming background is required.",
    ],
    chooseIf: "You want to protect systems and data for a living.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: focus,
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    tagline: "Find the story hiding in the numbers.",
    about:
      "Gain in-demand skills in data analysis, visualisation and business intelligence: collecting and cleaning data, analysing it with statistics and SQL, and presenting it in dashboards.",
    learn: [
      "Data collection, cleaning and preparation",
      "Statistics for decision-making",
      "SQL for querying data",
      "Dashboards and data visualisation",
      "Business intelligence reporting",
      "Telling a clear story with data",
    ],
    tools: ["Excel", "SQL", "Power BI", "Tableau"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You like finding answers in data and explaining them clearly.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: frame3,
  },
  {
    slug: "product-design",
    title: "Product Design",
    tagline: "Design apps people love to tap.",
    about:
      "Learn design thinking, UI/UX fundamentals and prototyping, and get hands-on experience designing intuitive websites and apps that people enjoy using.",
    learn: [
      "Design thinking and user research",
      "UI design principles, layout and typography",
      "Wireframing and prototyping",
      "Designing responsive websites and apps",
      "Usability testing and iteration",
      "Handing designs over to developers",
    ],
    tools: ["Figma", "Prototyping tools"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want to design how websites and apps look and feel.",
    mode: "Online",
    nextCohort: "18 January 2027",
    image: frame2,
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    tagline: "Make brands impossible to scroll past.",
    about:
      "Master digital graphics, branding and visual storytelling, with training in Adobe Photoshop, Illustrator and CorelDRAW to create designs that get noticed.",
    learn: [
      "Composition, colour and typography",
      "Visual communication and branding",
      "Photo editing and manipulation",
      "Logo and identity design",
      "Social media and print graphics",
      "Building a client-ready portfolio",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "CorelDRAW"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want to create brand visuals, posters and social graphics.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: frame5,
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Get brands seen, clicked and bought.",
    about:
      "Understand digital marketing strategy, social media management, SEO and paid advertising, including marketing funnels, analytics and campaign optimisation.",
    learn: [
      "Marketing strategy and audience research",
      "Social media management",
      "Search engine optimisation (SEO)",
      "Paid advertising campaigns",
      "Marketing funnels and email",
      "Analytics and campaign optimisation",
    ],
    tools: ["Social media platforms", "Google Analytics", "Ad platforms"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want to grow a business or brand online.",
    mode: "Online",
    nextCohort: "18 January 2027",
    image: frame6,
  },
  {
    slug: "virtual-assistance",
    title: "Virtual Assistance",
    tagline: "Work for clients worldwide, from anywhere.",
    about:
      "Learn to run the admin side of a business remotely: inboxes, calendars, customer records and communication, and how to find and keep international clients.",
    learn: [
      "Remote work habits and time management",
      "Email, calendar and inbox management",
      "Customer records and basic bookkeeping tasks",
      "Professional communication with clients",
      "Productivity and collaboration tools",
      "Finding clients and pricing your services",
    ],
    tools: ["Google Workspace", "Notion", "Slack", "Zoom"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want flexible remote work serving clients around the world.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: hero4,
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    tagline: "Make content people share, save and follow.",
    about:
      "Learn to plan, produce and publish content that builds an audience: from ideas and scripts to filming, editing and measuring what works.",
    learn: [
      "Content strategy and planning a calendar",
      "Writing hooks, captions and scripts",
      "Filming and editing short-form video",
      "Photo and basic graphic creation",
      "Growing and engaging an audience",
      "Reading analytics and improving",
    ],
    tools: ["Phone camera", "Video editing apps", "Design apps", "Analytics"],
    admission: [NO_EXPERIENCE],
    chooseIf: "You want to build an audience or create content for brands.",
    mode: "Hybrid",
    nextCohort: "18 January 2027",
    image: hero3,
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

/** Previous and next course in catalogue order (wraps around). */
export function getNeighbours(slug: string): { prev: Course; next: Course } {
  const i = courses.findIndex((c) => c.slug === slug);
  return {
    prev: courses[(i - 1 + courses.length) % courses.length],
    next: courses[(i + 1) % courses.length],
  };
}

/**
 * Old URLs looked like /course-details?course="Web Development" and used the
 * course title. Map those titles (and the renamed ones) to the new slugs.
 */
const LEGACY_TITLES: Record<string, string> = {
  "web development": "software-engineering",
  "data analytics": "data-analysis",
  "web design": "product-design",
};

export function resolveLegacyCourse(name: string | null): string | undefined {
  if (!name) return undefined;
  const key = name.trim().toLowerCase();
  return (
    LEGACY_TITLES[key] ??
    courses.find((c) => c.title.toLowerCase() === key || c.slug === key)?.slug
  );
}

/** "NGN150,000" */
export function formatNaira(amount: number): string {
  return `NGN${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}
