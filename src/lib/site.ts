/**
 * Source of truth for personal content. Every fact here comes from the build brief (Section 2)
 * or the files in /_source. Anything unconfirmed is marked {{TODO: …}} — never invent.
 */

export const site = {
  name: "Ashika Banu U",
  firstName: "Ashika",
  initials: "AB",
  title: "Product Designer",
  titleLong: "Product Designer (UI/UX)",
  url: "https://ashikabanu.com", // {{TODO: confirm production domain}}
  location: {
    city: "Chennai",
    country: "India",
    coordinates: "13°04′N, 80°16′E",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
  },
  email: "ashikaofficial22@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/ashikabanu/",
  },
  resume: "/Ashika_Banu_U_Resume.pdf",
  since: 2024,
  copyrightYear: 2026,
  status: "Currently open to — select roles & collaborations", // {{TODO: confirm}}
  sectors: ["Enterprise", "FinTech", "HR Tech"],

  positioning: "I turn complex, data-heavy workflows into interfaces people actually enjoy using.",
  principle: {
    statement: "If it isn't clear to the person using it, it isn't finished.",
    tagline: "Clarity over decoration.",
  },
  bio: "Product Designer who partners with engineers, product managers and subject-matter experts to translate operational requirements into intuitive, role-based enterprise interfaces. I run user research, heuristic evaluations and usability tests to validate what I design, and I build interactive prototypes that make complex data easy to read.",
} as const;

export type ExperienceRole = {
  role: string;
  company: string;
  start: string;
  end: string;
  points: readonly string[];
};

export const experience: readonly ExperienceRole[] = [
  {
    role: "Product Designer",
    company: "RemitBee India Pvt. Ltd.",
    start: "Apr 2025",
    end: "Present",
    points: [
      "Aligned complex requirements with user needs through daily stand-ups and reviews with clients, stakeholders and engineering.",
      "Delivered wireframes, interactive prototypes, product documentation and visual assets across live product and internal R&D.",
      "80% user adoption of newly designed features and workflows.",
      "Recognised for a user-centric approach and fast, reliable turnaround.",
    ],
  },
  {
    role: "UX/UI Designer",
    company: "Doodleblue Innovation Pvt. Ltd.",
    start: "Aug 2024",
    end: "Jan 2025",
    points: [
      "Converted business and technical requirements from multiple client web projects into user-centred designs, shipped to clients.",
      "Ran a heuristic evaluation of Doodleblue's corporate website and led its UX redesign (usability, accessibility, visual consistency).",
      "Built promotional visuals and early concept designs for internal initiatives.",
    ],
  },
];

export const education = [
  { degree: "MSc Computer Science", school: "St. Joseph's College (Autonomous), Trichy", years: "2021–2023" },
  { degree: "BSc Computer Science", school: "Jamal Mohamed College, Trichy", years: "2018–2021" },
  { degree: "UI/UX Designer programme", school: "ICAT Media & Design, Chennai", years: "2024–2025" },
] as const;

export const speaking = [
  {
    title: "UI/UX Design Workshop",
    detail: "Organised and led a UI/UX design workshop for B.Voc students",
    venue: "St. Joseph's College, Trichy",
    date: "Nov 2023",
  },
] as const;

export type Tool = { name: string; use: string };

/** Tooltip copy describes what each tool is used for. {{TODO: confirm tooltip wording}} */
export const toolkit: readonly Tool[] = [
  { name: "Figma", use: "Interface design, components & prototypes" },
  { name: "Framer", use: "Interactive, published prototypes" },
  { name: "Protopie", use: "High-fidelity interaction prototypes" },
  { name: "Spline", use: "3D scenes & visual exploration" },
  { name: "Adobe XD", use: "Wireframes & quick flows" },
  { name: "Photoshop", use: "Image editing & visual assets" },
  { name: "Illustrator", use: "Icons, vectors & promotional visuals" },
  { name: "Miro", use: "Workshops, journey maps & affinity mapping" },
  { name: "Claude", use: "Research synthesis & writing support" },
  { name: "Lovable", use: "AI-assisted prototype builds" },
  { name: "Stitch", use: "AI-assisted UI exploration" },
  { name: "HTML/CSS", use: "Front-end handoff & prototypes in code" },
];

export const process = [
  "Double Diamond",
  "User Research",
  "Personas",
  "Journey Mapping",
  "Wireframing",
  "Prototyping",
  "Atomic Design",
  "Component Libraries",
  "Heuristic Evaluation",
  "A/B Testing",
] as const;

/** Double Diamond — methods are drawn from the process keywords in the brief. */
export const processPhases = [
  {
    name: "Discover",
    line: "Understand the people, the workflow and the data before drawing anything.",
    methods: ["User Research", "Stakeholder reviews", "Heuristic Evaluation"],
  },
  {
    name: "Define",
    line: "Turn what I heard into a clear problem, a model of the content and the roles involved.",
    methods: ["Personas", "Journey Mapping", "Information architecture"],
  },
  {
    name: "Design",
    line: "Sketch fast, then build from a shared system so every screen speaks the same language.",
    methods: ["Wireframing", "Atomic Design", "Component Libraries"],
  },
  {
    name: "Validate",
    line: "Put interactive prototypes in front of real users and let the results decide.",
    methods: ["Prototyping", "Usability testing", "A/B Testing"],
  },
  {
    name: "Deliver",
    line: "Hand off states, names and usage notes so engineering builds what was designed.",
    methods: ["Product documentation", "Visual assets", "Component Libraries"],
  },
] as const;

export type Stat = { value: number; suffix?: string; label: string };

export const stats: readonly Stat[] = [
  { value: 80, suffix: "%", label: "User adoption of newly designed features" },
  { value: 2, label: "Product companies" },
  { value: 33, label: "Design-system pages · BeeHub" },
  // {{TODO: n projects shipped}} — add { value: n, label: "Projects shipped" } when confirmed.
];

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
] as const;
