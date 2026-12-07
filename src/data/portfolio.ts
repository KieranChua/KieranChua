/**
 * All portfolio content lives in this file.
 * Edit the text, links and lists here; the page updates itself.
 */

/**
 * The three things Kieran works across. Each one keeps the same colour
 * everywhere on the site: marketing is emerald, AI is violet, web is cyan.
 */
export type Discipline = "marketing" | "ai" | "web";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  discipline: Discipline;
  summary: string;
  /** Short facts shown at the top of the case study. Add real results here. */
  metrics: { label: string; value: string }[];
  highlights: string[];
  stack: string[];
  link?: { label: string; href: string };
  /** Either a screenshot in /public, or one of the built-in illustrations. */
  visual:
    | { kind: "image"; src: string; alt: string }
    | { kind: "price" }
    | { kind: "telemetry" };
};

export type Video = {
  youtubeId: string;
  title: string;
  category: string;
  description: string;
};

export type EventPhoto = {
  title: string;
  role: string;
  location: string;
  /** Path inside /public. The file name must match exactly. */
  src: string;
  alt: string;
};

export type Experience = {
  title: string;
  organisation: string;
  /** Shown in the left column: a date range, a score or a qualification. */
  marker: string;
  description: string;
  topics: string[];
  discipline: Discipline;
};

export type SkillGroup = {
  title: string;
  discipline: Discipline;
  skills: string[];
};

export const profile = {
  name: "Kieran Chua Shan En",
  shortName: "Kieran Chua",
  headline: "Bridging AI Automation, Marketing & Web Execution",
  valueProp:
    "Helping businesses scale with deployable AI agent workflows, data-backed marketing strategy, and high-converting digital storefronts.",
  status: "Available for Q1 2027 Internship",
  email: "kierancse@gmail.com",
};

export const links = {
  agency: "https://iunami.com/",
  client: "https://www.untitled-salons.com/",
  linkedin: "https://www.linkedin.com/in/kieran-chua-shan-en-b67062394/",
};

export const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "Past work", href: "#past-work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
];

export const quickMetrics: {
  label: string;
  value: string;
  icon: "venture" | "credential" | "education" | "focus";
}[] = [
  { label: "Venture", value: "Co-Founder @ iunami", icon: "venture" },
  { label: "Credential", value: "CIM Score: 96/100", icon: "credential" },
  { label: "Education", value: "Sunway BSc Business", icon: "education" },
  { label: "Core focus", value: "AI & Growth Ops", icon: "focus" },
];

export const projects: Project[] = [
  {
    id: "iunami",
    title: "iunami",
    subtitle: "AI Agent & Workflow Automation Agency",
    role: "Co-Founder • Venture",
    discipline: "ai",
    summary:
      "An agency that builds AI agents, automations and websites for small and growing businesses. I work with clients from the first call, turn what they need into a scope, and help carry it through to launch.",
    metrics: [
      { label: "Role", value: "Co-Founder" },
      { label: "Working on it", value: "2026 to present" },
      { label: "Covers", value: "Discovery to launch" },
    ],
    highlights: [
      "Run client discovery to find the process worth automating first.",
      "Translate business requirements into a scope the build can follow.",
      "Plan AI agent architectures around the client's existing workflow.",
      "Deliver the website work that sits alongside the automation.",
    ],
    stack: ["AI agents", "Workflow automation", "Client scoping", "Web delivery"],
    link: { label: "Visit iunami.com", href: links.agency },
    visual: {
      kind: "image",
      src: "/images/projects/iunami.webp",
      alt: "The iunami homepage, headed “We solve business problems through technology.”",
    },
  },
  {
    id: "untitled-salons",
    title: "Untitled Salons",
    subtitle: "Salon website and booking flow",
    role: "Client Delivery • Web",
    discipline: "web",
    summary:
      "A commercial website for a hair salon in Petaling Jaya, delivered through iunami. It shows visitors the space, the service menu and the reviews, then takes them straight to booking.",
    metrics: [
      { label: "Client", value: "Hair salon, Petaling Jaya" },
      { label: "Delivered through", value: "iunami" },
      { label: "Deployed on", value: "Vercel" },
    ],
    highlights: [
      "Designed the commercial site around the salon's own space and tone.",
      "Kept booking within reach from the header and the opening screen.",
      "Laid out services with prices and durations so clients can decide before they message.",
      "Deployed the finished site to production on Vercel.",
    ],
    stack: ["Commercial web design", "UI/UX", "Booking flow", "Vercel"],
    link: { label: "Visit untitled-salons.com", href: links.client },
    visual: {
      kind: "image",
      src: "/images/projects/untitled-salons.webp",
      alt: "The Untitled Salon homepage, with a photo of the salon floor and a booking button",
    },
  },
  {
    id: "price-intelligence",
    title: "E-Commerce Price Intelligence & Retention Engine",
    subtitle: "Competitor price scanner with coupon emails",
    role: "Automation • Growth",
    discipline: "marketing",
    summary:
      "A Python scanner that watches competitor prices in real time. When a price moves, it triggers an email workflow with a dynamic coupon, so customers have a reason to stay.",
    metrics: [
      { label: "Trigger", value: "Competitor price change" },
      { label: "Response", value: "Dynamic coupon email" },
      { label: "Built in", value: "Python" },
    ],
    highlights: [
      "Scans competitor listings and compares them with the store's own prices.",
      "Starts a coupon workflow when a price change calls for a response.",
      "Generates the coupon offer dynamically as part of the email workflow.",
      "Connects pricing data directly to customer retention.",
    ],
    stack: ["Python", "Price monitoring", "Email automation", "Retention marketing"],
    visual: { kind: "price" },
  },
  {
    id: "gaming-telemetry",
    title: "Competitive Gaming Telemetry & Media Suite",
    subtitle: "Live game overlays and video editing",
    role: "Engineering • Media",
    discipline: "web",
    summary:
      "Live overlays driven by Game State Integration (GSI), the data feed a game publishes while it runs. Paired with Lua scripting and video editing that turns the sessions into content people keep watching.",
    metrics: [
      { label: "Data source", value: "Live game state (GSI)" },
      { label: "Written in", value: "Python and Lua" },
      { label: "Edited in", value: "CapCut and Filmora" },
    ],
    highlights: [
      "Reads live game state in Python and drives on-screen overlays from it.",
      "Uses Lua for in-game scripting.",
      "Edits footage in CapCut and Wondershare Filmora with viewer retention in mind.",
      "Covers the full path from raw data to published video.",
    ],
    stack: ["Python", "GSI", "Lua", "CapCut", "Wondershare Filmora"],
    visual: { kind: "telemetry" },
  },
];

export const videos: Video[] = [
  {
    youtubeId: "1g6ESjhzl2Q",
    title: "iunami Agency Promotional Video",
    category: "Brand Promo",
    description: "A short film introducing what the agency builds and who it helps.",
  },
  {
    youtubeId: "J1UdboYkbEY",
    title: "iunami Notion Extension — Product Introduction",
    category: "Product Launch",
    description: "Launch video for managing Notion workspaces from the browser side panel.",
  },
  {
    youtubeId: "qB4zDj4QrlQ",
    title: "Software Company Tutorial & Walkthrough Edit",
    category: "Client Tutorial",
    description: "Edited walkthrough for a software client.",
  },
];

export const eventPhotos: EventPhoto[] = [
  {
    title: "OSK 3-in-1 Latte In-Store Sampling Activation",
    role: "Brand Ambassador",
    location: "The Starling Mall / Klang Valley",
    src: "/images/IMG_20240907_105527_1.jpg",
    alt: "OSK promoter holding a tray of latte samples beside supermarket tea shelves",
  },
  {
    title: "KS Ayamoza Organic Chicken Supermarket Roadshow",
    role: "Event Promoter",
    location: "Jaya Grocer, The Starling Mall",
    src: "/images/WhatsApp Image 2026-12-07 at 4.26.26 PM.jpeg",
    alt: "Promoter in a pink apron holding a pack of chicken beside a shopper at the KS Ayamoza display",
  },
  {
    title: "Lennox Collagen & Wellness Exhibition Booth",
    role: "Brand Ambassador",
    location: "Exhibition Convention Centre",
    src: "/images/IMG-20240903-WA0030.jpg",
    alt: "Brand ambassador beside a display of wellness products beneath a pink Lennox sign",
  },
  {
    title: "OSK Japanese Tea & Latte Retail Merchandising",
    role: "Brand Ambassador",
    location: "Jaya Grocer, The Starling Mall",
    src: "/images/IMG-20240907-WA0074.jpg",
    alt: "Shopper tasting a drink beside an OSK promoter holding a sampling tray",
  },
  {
    title: "Tiger Beer Event Setup & Logistics Crew",
    role: "Event Operations",
    location: "Kuala Lumpur & Selangor",
    src: "/images/IMG-20240903-WA0056.jpg",
    alt: "Event crew moving blue and orange Tiger Beer barrels at the back of a truck",
  },
];

export const experience: Experience[] = [
  {
    title: "Co-Founder",
    organisation: "iunami",
    marker: "2026 — Present",
    description:
      "I look after client relations, translate what clients ask for into technical requirements, and keep daily operations moving.",
    topics: ["Client relations", "Technical requirement translation", "Daily operations"],
    discipline: "ai",
  },
  {
    title: "Chartered Institute of Marketing (CIM) Certification",
    organisation: "Chartered Institute of Marketing",
    marker: "Score: 96/100",
    description:
      "Professional marketing certification covering how strategy is set, how customers move towards a purchase, and how an offer is positioned.",
    topics: [
      "Strategic marketing frameworks",
      "Customer journey architecture",
      "Commercial positioning",
    ],
    discipline: "marketing",
  },
  {
    title: "BSc (Hons) Business",
    organisation: "Sunway Business School, Sunway University",
    marker: "Degree",
    description:
      "Business degree with a focus on marketing, strategy and building new ventures.",
    topics: [
      "Services Marketing",
      "Integrated Marketing Communication (IMC)",
      "Strategic Management",
      "Entrepreneurship",
    ],
    discipline: "marketing",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Marketing & Strategy",
    discipline: "marketing",
    skills: [
      "CIM Certified (96/100)",
      "Integrated Marketing (IMC)",
      "Campaign Strategy",
      "Services Marketing",
      "Client Scoping & Discovery",
      "Go-To-Market Positioning",
    ],
  },
  {
    title: "AI & Automation",
    discipline: "ai",
    skills: [
      "AI Agent Architecture",
      "Workflow Automation",
      "Python Scripting",
      "Lua Scripting",
      "GSI Telemetry Pipelines",
      "Price Intelligence Bots",
    ],
  },
  {
    title: "Design & Media",
    discipline: "web",
    skills: [
      "UI/UX Web Delivery",
      "Commercial Web Design",
      "Canva Brand Systems",
      "CapCut Editing",
      "Wondershare Filmora",
      "Short-Form Retention",
    ],
  },
];

export const contactTopics = ["Internship", "Client project", "Something else"];

/**
 * Optional. Paste a Formspree form URL here (https://formspree.io/f/...) to have
 * messages sent straight from the site. While it is empty, the form opens a
 * pre-filled draft in the visitor's email app.
 */
export const contactEndpoint: string = "";
