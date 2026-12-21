/**
 * Deeper course content: month-by-month curriculum, what students build, and
 * where the skills lead. Keyed by course slug (see courses.ts).
 *
 * DRAFT: written from each course's scope, not from FutureLabs' own syllabus.
 * Replace with the real syllabus per course as instructors confirm it. The
 * 6 modules map to the 6-month plan.
 */
export interface Module {
  title: string;
  topics: string[];
}

export interface CourseDepth {
  /** One-line promise shown above the curriculum. */
  outcome: string;
  /** Things students build and can show to employers or clients. */
  projects: string[];
  /** Roles and ways of earning this course prepares you for. */
  careers: string[];
  /** Six modules, one per month of the 6-month plan. */
  curriculum: Module[];
}

export const courseDepth: Record<string, CourseDepth> = {
  "software-engineering": {
    outcome:
      "Go from zero to building and deploying full-stack web apps you can put in a portfolio.",
    projects: [
      "A responsive personal portfolio site, live on the internet",
      "An interactive web app with React (for example a budget or task tracker)",
      "A REST API with Node.js and a database",
      "A full-stack capstone product built with a team and deployed",
    ],
    careers: [
      "Front-end developer",
      "Back-end or full-stack developer",
      "Freelance web developer",
      "Junior software engineer",
    ],
    curriculum: [
      {
        title: "Month 1: Web foundations",
        topics: [
          "How the web works: browsers, servers, requests",
          "HTML structure and accessible markup",
          "CSS, Flexbox, Grid and responsive layouts",
          "Git and GitHub from day one",
        ],
      },
      {
        title: "Month 2: JavaScript",
        topics: [
          "Variables, functions, arrays and objects",
          "The DOM and handling user events",
          "Modern ES6+ features and async code",
          "Fetching data from APIs",
        ],
      },
      {
        title: "Month 3: React front ends",
        topics: [
          "Components, props and state",
          "Hooks and forms",
          "Routing and fetching data",
          "Styling with Tailwind CSS",
        ],
      },
      {
        title: "Month 4: Back end with Node.js",
        topics: [
          "Node.js and Express",
          "Building and documenting REST APIs",
          "Authentication and security basics",
          "Error handling and validation",
        ],
      },
      {
        title: "Month 5: Databases and deployment",
        topics: [
          "SQL and NoSQL databases",
          "Data modelling and queries",
          "Testing and debugging",
          "Deploying front end and back end",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Team capstone project from idea to launch",
          "Code reviews and working in a team",
          "Portfolio, GitHub profile and CV",
          "Interview practice and freelancing basics",
        ],
      },
    ],
  },

  "machine-learning-ai": {
    outcome:
      "Learn to prepare data, train models and explain what they do, with projects you can demonstrate.",
    projects: [
      "A price or demand prediction model on real data",
      "A classifier, for example spam or sentiment detection",
      "An image or text model using a pre-trained network",
      "A capstone model served through a simple web app",
    ],
    careers: [
      "Machine learning engineer (junior)",
      "Data scientist (junior)",
      "AI application developer",
      "AI research assistant",
    ],
    curriculum: [
      {
        title: "Month 1: Python for data",
        topics: [
          "Python basics: data types, loops, functions",
          "NumPy and pandas",
          "Reading, cleaning and exploring data",
          "Jupyter notebooks and Git",
        ],
      },
      {
        title: "Month 2: Maths and statistics you need",
        topics: [
          "Descriptive statistics and probability",
          "Linear algebra intuition",
          "Visualising data with Matplotlib",
          "Framing a problem as a prediction task",
        ],
      },
      {
        title: "Month 3: Core machine learning",
        topics: [
          "Regression and classification",
          "Train, validation and test splits",
          "Decision trees and ensembles",
          "Evaluating models: accuracy, precision, recall",
        ],
      },
      {
        title: "Month 4: Better models",
        topics: [
          "Feature engineering",
          "Overfitting and cross-validation",
          "Clustering and dimensionality reduction",
          "Tuning with scikit-learn",
        ],
      },
      {
        title: "Month 5: Deep learning and modern AI",
        topics: [
          "Neural network basics",
          "Working with images and text",
          "Using pre-trained and language models",
          "Responsible and ethical AI",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "End-to-end project: data to deployed model",
          "Serving a model behind a simple app",
          "Explaining results to non-technical people",
          "Portfolio and interview practice",
        ],
      },
    ],
  },

  "ai-automation": {
    outcome:
      "Automate real work: connect your tools, build workflows and AI assistants that save hours every week.",
    projects: [
      "An automated lead or enquiry follow-up workflow",
      "An AI assistant that answers customer questions",
      "A reporting workflow that pulls data and emails a summary",
      "A capstone automation for a real business or your own workflow",
    ],
    careers: [
      "Automation specialist",
      "AI operations or workflow consultant",
      "No-code and low-code developer",
      "Freelance automation builder for small businesses",
    ],
    curriculum: [
      {
        title: "Month 1: AI and automation foundations",
        topics: [
          "What AI can and cannot do at work",
          "Prompting for reliable results",
          "Finding tasks worth automating",
          "Spreadsheets as a workflow tool",
        ],
      },
      {
        title: "Month 2: No-code workflows",
        topics: [
          "Triggers, actions and conditions",
          "Connecting forms, email, sheets and chat",
          "Scheduling and notifications",
          "Handling errors and retries",
        ],
      },
      {
        title: "Month 3: APIs and data",
        topics: [
          "What an API is and how to call one",
          "Webhooks and JSON",
          "Moving data between apps",
          "Basic Python or scripting for glue code",
        ],
      },
      {
        title: "Month 4: AI inside your workflows",
        topics: [
          "Using language models in automations",
          "Classifying, summarising and extracting information",
          "Grounding answers in your own documents",
          "Keeping a human in the loop",
        ],
      },
      {
        title: "Month 5: Assistants and chatbots",
        topics: [
          "Designing a helpful assistant",
          "Building a website or WhatsApp chatbot",
          "Testing, safety and privacy",
          "Measuring time and cost saved",
        ],
      },
      {
        title: "Month 6: Capstone and client work",
        topics: [
          "Capstone: automate a real process end to end",
          "Documenting and handing over a workflow",
          "Pricing and finding automation clients",
          "Portfolio and case study writing",
        ],
      },
    ],
  },

  cybersecurity: {
    outcome:
      "Learn how systems get attacked and defended, and practise safely in lab environments.",
    projects: [
      "A home-lab network you set up and secure",
      "A vulnerability assessment report on a practice target",
      "A security-monitoring exercise with log analysis",
      "A capstone incident-response scenario with a written report",
    ],
    careers: [
      "Security analyst (SOC)",
      "Junior penetration tester",
      "IT security officer",
      "Compliance and risk assistant",
    ],
    curriculum: [
      {
        title: "Month 1: IT and networking foundations",
        topics: [
          "How computers and networks work",
          "IP addressing, DNS, HTTP and common ports",
          "The Linux command line",
          "Virtual machines and a safe practice lab",
        ],
      },
      {
        title: "Month 2: Security fundamentals",
        topics: [
          "The CIA triad, threats and risk",
          "Cryptography, hashing and passwords",
          "Authentication and access control",
          "Common attacks: phishing, malware, social engineering",
        ],
      },
      {
        title: "Month 3: Defending systems and networks",
        topics: [
          "Firewalls, VPNs and network segmentation",
          "Hardening Windows and Linux",
          "Logging and monitoring",
          "Securing cloud accounts",
        ],
      },
      {
        title: "Month 4: Ethical hacking",
        topics: [
          "Reconnaissance and scanning",
          "Finding and exploiting common vulnerabilities in labs",
          "Web application security: injection, XSS, broken auth",
          "Rules of engagement and legal limits",
        ],
      },
      {
        title: "Month 5: Detection and response",
        topics: [
          "Reading logs and alerts",
          "Incident response steps",
          "Digital forensics basics",
          "Writing clear security reports",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Capstone: assess, report and recommend fixes",
          "Security policies and basic compliance",
          "Preparing for entry-level security certifications",
          "CV and interview practice",
        ],
      },
    ],
  },

  "data-analysis": {
    outcome:
      "Turn raw numbers into clear answers and dashboards that people use to make decisions.",
    projects: [
      "A cleaned dataset and Excel analysis with charts",
      "SQL queries answering business questions",
      "An interactive Power BI or Tableau dashboard",
      "A capstone analysis presented as a story to stakeholders",
    ],
    careers: [
      "Data analyst",
      "Business or reporting analyst",
      "Operations and finance analyst",
      "Freelance dashboard builder",
    ],
    curriculum: [
      {
        title: "Month 1: Excel for analysis",
        topics: [
          "Formulas, lookups and tables",
          "Cleaning messy data",
          "Pivot tables and charts",
          "Asking a good analytical question",
        ],
      },
      {
        title: "Month 2: SQL",
        topics: [
          "SELECT, WHERE, GROUP BY and ORDER BY",
          "Joins across tables",
          "Subqueries and aggregations",
          "Writing queries that answer business questions",
        ],
      },
      {
        title: "Month 3: Statistics for analysts",
        topics: [
          "Averages, spread and distributions",
          "Correlation vs. causation",
          "Sampling and simple hypothesis tests",
          "Spotting misleading numbers",
        ],
      },
      {
        title: "Month 4: Dashboards with Power BI",
        topics: [
          "Connecting and modelling data",
          "Measures and calculated columns",
          "Interactive visuals and filters",
          "Publishing and sharing reports",
        ],
      },
      {
        title: "Month 5: Tableau and data storytelling",
        topics: [
          "Building visuals in Tableau",
          "Choosing the right chart",
          "Designing for clarity",
          "Presenting findings to non-technical audiences",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Capstone: a full analysis from raw data to recommendation",
          "Intro to Python for analysis",
          "Portfolio, CV and LinkedIn",
          "Interview and case-study practice",
        ],
      },
    ],
  },

  "product-design": {
    outcome:
      "Learn to research users and design apps and websites that are easy to use and good to look at.",
    projects: [
      "A user-research summary with personas and journeys",
      "Wireframes and a clickable prototype in Figma",
      "A complete mobile app design with a component library",
      "A capstone case study ready for your portfolio",
    ],
    careers: [
      "Product designer (UI/UX)",
      "UX researcher (junior)",
      "UI designer",
      "Freelance app and website designer",
    ],
    curriculum: [
      {
        title: "Month 1: Design foundations",
        topics: [
          "What product design is and the design process",
          "Layout, colour, typography and spacing",
          "Getting started with Figma",
          "Studying great and poor interfaces",
        ],
      },
      {
        title: "Month 2: User research",
        topics: [
          "Interviews and surveys",
          "Personas and user journeys",
          "Defining the problem",
          "Competitor and market analysis",
        ],
      },
      {
        title: "Month 3: Wireframes and flows",
        topics: [
          "Information architecture and user flows",
          "Low- and high-fidelity wireframes",
          "Mobile-first and responsive thinking",
          "Accessibility basics",
        ],
      },
      {
        title: "Month 4: UI and design systems",
        topics: [
          "Visual design for apps and web",
          "Components, variants and auto layout",
          "Building a design system",
          "Icons, imagery and branding",
        ],
      },
      {
        title: "Month 5: Prototyping and testing",
        topics: [
          "Interactive prototypes",
          "Usability testing and feedback",
          "Iterating on a design",
          "Handing off to developers",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Capstone: research to polished prototype",
          "Writing a portfolio case study",
          "Presenting and defending design decisions",
          "Freelancing, pricing and interviews",
        ],
      },
    ],
  },

  "graphic-design": {
    outcome:
      "Create brand visuals, posters and social graphics that businesses will pay for.",
    projects: [
      "A full brand identity: logo, colours, type and guidelines",
      "A set of social media campaign graphics",
      "Posters, flyers and a printed-ready brochure",
      "A capstone brand package for a real or mock client",
    ],
    careers: [
      "Graphic designer",
      "Brand and identity designer",
      "Social media designer",
      "Freelance designer or print-shop designer",
    ],
    curriculum: [
      {
        title: "Month 1: Design principles",
        topics: [
          "Composition, balance, hierarchy and contrast",
          "Colour theory and typography",
          "Reading a design brief",
          "Finding inspiration and building mood boards",
        ],
      },
      {
        title: "Month 2: Adobe Photoshop",
        topics: [
          "Layers, selections and masks",
          "Photo retouching and compositing",
          "Social media and ad graphics",
          "Exporting for web and print",
        ],
      },
      {
        title: "Month 3: Adobe Illustrator",
        topics: [
          "Vector shapes and the pen tool",
          "Logo design process",
          "Icons and illustrations",
          "Working with colour and type",
        ],
      },
      {
        title: "Month 4: Branding",
        topics: [
          "Brand strategy and identity",
          "Logo systems and variations",
          "Brand guidelines",
          "Stationery and mockups",
        ],
      },
      {
        title: "Month 5: Print and layout",
        topics: [
          "Flyers, posters and brochures",
          "CorelDRAW for print work",
          "Preparing files for the printer",
          "Packaging and signage basics",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Capstone: a complete brand package",
          "Building a portfolio on Behance or a website",
          "Pricing, contracts and finding clients",
          "Presenting work to clients",
        ],
      },
    ],
  },

  "digital-marketing": {
    outcome:
      "Learn to grow a business online: attract the right people, convert them and measure what works.",
    projects: [
      "A content calendar and social media plan",
      "A live paid ad campaign with a small test budget",
      "An email or WhatsApp marketing sequence",
      "A capstone growth plan with an analytics report",
    ],
    careers: [
      "Digital marketer",
      "Social media manager",
      "Performance or ads specialist",
      "Marketing assistant or freelance growth consultant",
    ],
    curriculum: [
      {
        title: "Month 1: Marketing foundations",
        topics: [
          "Customers, offers and positioning",
          "The marketing funnel",
          "Setting goals and measuring results",
          "Writing copy that sells",
        ],
      },
      {
        title: "Month 2: Social media marketing",
        topics: [
          "Instagram, Facebook, TikTok and LinkedIn",
          "Content strategy and calendars",
          "Community management",
          "Short-form video for brands",
        ],
      },
      {
        title: "Month 3: Paid advertising",
        topics: [
          "Meta and Google ads basics",
          "Audiences, budgets and bidding",
          "Creative and landing pages",
          "Reading ad results and optimising",
        ],
      },
      {
        title: "Month 4: Search and websites",
        topics: [
          "SEO fundamentals",
          "Keyword research and on-page SEO",
          "Landing pages and conversion",
          "Google Business Profile for local businesses",
        ],
      },
      {
        title: "Month 5: Email, WhatsApp and analytics",
        topics: [
          "Email and WhatsApp marketing",
          "Automation and customer follow-up",
          "Google Analytics and reporting",
          "A/B testing",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Capstone: a full growth plan for a real business",
          "Reporting to clients and managers",
          "Pricing your services and finding clients",
          "CV, portfolio and interviews",
        ],
      },
    ],
  },

  "virtual-assistance": {
    outcome:
      "Become a reliable remote assistant who can serve clients anywhere in the world.",
    projects: [
      "A professional client-ready inbox, calendar and file system setup",
      "A set of written processes and templates for a mock client",
      "A researched report and travel or event plan",
      "A capstone: run a mock client account for a month",
    ],
    careers: [
      "Virtual assistant",
      "Executive or administrative assistant",
      "Customer support representative",
      "Remote operations or project coordinator",
    ],
    curriculum: [
      {
        title: "Month 1: Professional foundations",
        topics: [
          "What virtual assistants do and the services you can sell",
          "Professional communication and email writing",
          "Time management and reliability",
          "Setting up your remote workspace",
        ],
      },
      {
        title: "Month 2: Office and productivity tools",
        topics: [
          "Google Workspace: Docs, Sheets, Calendar, Drive",
          "Managing inboxes and calendars",
          "Typing, formatting and document quality",
          "Basic bookkeeping and invoicing",
        ],
      },
      {
        title: "Month 3: Project and team tools",
        topics: [
          "Notion, Trello and Slack",
          "Zoom and meeting management",
          "Taking notes and writing minutes",
          "Building simple processes and templates",
        ],
      },
      {
        title: "Month 4: Client support skills",
        topics: [
          "Customer support and chat",
          "Research and data entry",
          "Social media scheduling",
          "Using AI tools to work faster",
        ],
      },
      {
        title: "Month 5: Working with clients",
        topics: [
          "Finding and pitching clients",
          "Onboarding a client and agreeing scope",
          "Pricing, contracts and getting paid internationally",
          "Confidentiality and handling difficult clients",
        ],
      },
      {
        title: "Month 6: Capstone and career prep",
        topics: [
          "Capstone: run a mock client account",
          "Profiles on Upwork, LinkedIn and similar sites",
          "CV and interview practice",
          "Growing from assistant to specialist",
        ],
      },
    ],
  },

  "content-creation": {
    outcome:
      "Plan, shoot, edit and publish content that builds an audience or wins you brand clients.",
    projects: [
      "A personal or brand content channel with a month of posts",
      "Short-form videos edited on your phone",
      "A long-form video or podcast episode",
      "A capstone content campaign with analytics",
    ],
    careers: [
      "Content creator",
      "Social media content producer",
      "Video editor",
      "Brand content freelancer",
    ],
    curriculum: [
      {
        title: "Month 1: Content foundations",
        topics: [
          "Choosing your niche and audience",
          "Content pillars and a posting plan",
          "Storytelling and hooks",
          "Understanding each platform",
        ],
      },
      {
        title: "Month 2: Photo and video with your phone",
        topics: [
          "Framing, lighting and composition",
          "Audio that sounds good",
          "Shooting short-form video",
          "Behind-the-scenes and day-in-the-life formats",
        ],
      },
      {
        title: "Month 3: Editing",
        topics: [
          "Mobile and desktop video editing",
          "Cuts, captions and sound",
          "Thumbnails and cover design",
          "Exporting for each platform",
        ],
      },
      {
        title: "Month 4: Writing and design",
        topics: [
          "Captions and scripts that hold attention",
          "Simple graphics with Canva and design apps",
          "Carousels and educational posts",
          "Brand consistency",
        ],
      },
      {
        title: "Month 5: Growth and analytics",
        topics: [
          "How platform algorithms reward content",
          "Reading analytics and improving",
          "Collaborations and community",
          "Posting consistently without burning out",
        ],
      },
      {
        title: "Month 6: Monetise and career prep",
        topics: [
          "Capstone: a full content campaign",
          "Pitching brands and sponsorships",
          "Rates, contracts and media kits",
          "Building a portfolio of work",
        ],
      },
    ],
  },
};
