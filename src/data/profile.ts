// All portfolio content lives here. Edit this file to update the site.
// Everything comes from Priyanshu's resume, except entries marked `placeholder: true`.

export const profile = {
  name: "Priyanshu Pal",
  firstName: "Priyanshu",
  initials: "PP",
  role: "Full Stack Software Engineer",
  tagline: "I build multi-tenant web products end to end, from the database and AWS up to the React components people click.",
  location: "Andheri, Mumbai",
  timeZone: "Asia/Kolkata",
  currently: { label: "ProfileTap", href: "https://profiletap.io" },
  email: "priyanshupal11352@gmail.com",
  linkedin: "https://www.linkedin.com/in/priyanshu-pal-7aa348318",
  github: "https://github.com/priyanshupal12",
  resume: "/Priyanshu_Pal_resume.pdf",
  resumeFileName: "Priyanshu_Pal_Resume.pdf",
  status: "Open to full stack roles",
};

// Ways for a recruiter to reach Priyanshu. Anything left as null is simply not shown.
export const connect = {
  // WhatsApp number with country code, digits only, e.g. "919876543210". Shows a WhatsApp button.
  // Off by default because it puts the phone number on a public page.
  whatsapp: null as string | null,
  // Phone number added to the "Save contact" card, e.g. "+91 98765 43210". Off by default.
  phone: null as string | null,
  // A Cal.com or Calendly link, e.g. "https://cal.com/priyanshu/intro". Shows a "Book a call" button.
  bookingUrl: null as string | null,
  // Web app URL of the Google Apps Script in scripts/google-sheet-form.gs, e.g.
  // "https://script.google.com/macros/s/AKfy.../exec". Messages from the contact form then become rows
  // in your Google Sheet (and an email to you). Setup steps: README, "Contact form → Google Sheet".
  googleSheetUrl: "https://script.google.com/macros/s/AKfycbwbK7VuU1V8qDPIB6ga1YesYD0SBinlE1R9TMF_759bljw44PTBp1g5zFrc9QQBK8k/exec" as string | null,
  // Free key from https://web3forms.com: messages from the contact form then land in your inbox
  // directly. Without it, the form opens the visitor's email app with the message filled in.
  web3formsKey: null as string | null,
};

// Where ProfileTap profiles are. Continents confirmed by Priyanshu; no per-country numbers are shown.
// Keys must match GLOBE_PLACES in src/data/globePlaces.ts.
export const reach = {
  title: "Profiles on six continents",
  intro:
    "ProfileTap is built from Mumbai, and people on every inhabited continent have made a profile with it. The features I ship reach all of them.",
  continents: ["asia", "europe", "northAmerica", "southAmerica", "africa", "oceania"],
  stats: [
    { value: "100+", label: "active profiles" },
    { value: "6", label: "continents" },
    { value: "EN + HI", label: "languages served" },
  ],
};

// First-person intro. Short paragraphs read better than one long block.
export const about = [
  "I'm a full stack engineer based in Mumbai. Since September 2025 I've been building ProfileTap at VedantaCore, the platform behind NFC business cards, link-in-bio pages and safety tags for 100+ active profiles.",
  "I own features end to end there, so one feature can mean a MongoDB schema, a Lambda API, a Next.js middleware rule and the React component that ties it together.",
  "Before that I was a frontend developer at Mentation Solutions, turning designs into responsive React apps and wiring them to Node.js and MySQL APIs.",
  "Lately I've been reading about distributed systems and scalable backends, and practicing data structures and algorithms on LeetCode.",
];

export type Job = {
  when: string;
  title: string;
  org: string;
  href?: string;
  place: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    when: "Sep 2025 — Present",
    title: "Full Stack Software Engineer",
    org: "VedantaCore · ProfileTap",
    href: "https://profiletap.io",
    place: "Palghar",
    summary: "Building ProfileTap, a multi-tenant digital identity platform run from one Turborepo monorepo.",
    points: [
      "Built a concurrent uploader on S3 presigned URLs with signed SHA-256 checksums, so S3 rejects tampered files and heavy media skips our servers.",
      "Created a strictly typed React and TypeScript component library shared across every tenant-facing surface.",
      "Wrote serverless REST APIs on AWS Lambda with MongoDB, and MySQL schemas for sales, leads, payments and inventory.",
      "Added Next.js middleware routing and i18n to serve English and Hindi across tenants.",
      "Connected GTM, GA4, RudderStack, BigQuery and Meta Pixel into one lead and attribution pipeline.",
      "Set up Sanity Studio v3 and GROQ so marketing can launch landing pages on their own.",
    ],
    tags: ["Next.js", "React.js", "TypeScript", "AWS Lambda", "S3", "MongoDB", "MySQL", "Sanity"],
  },
  {
    when: "Dec 2024 — Aug 2025",
    title: "Frontend Developer",
    org: "Mentation Solutions",
    place: "Vasai Virar",
    summary: "Shipped responsive, cross-device web apps from UI/UX designs.",
    points: [
      "Built full-stack modules connecting Node.js, Express.js and MySQL APIs to React with Axios, validation and proper loading and error states.",
      "Worked in Agile sprints with GitHub pull requests and peer code review.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MySQL"],
  },
];

export const education = {
  when: "2021 — 2024",
  title: "B.Sc. Computer Science",
  org: "Mumbai University",
};

export type Project = {
  title: string;
  body: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  placeholder?: boolean;
};

// The Projects section is switched off for now. Its content below is kept: set this to true
// to show the section and its "Projects" link in the header again.
export const showProjects = false;

export const projects: Project[] = [
  {
    title: "ProfileTap",
    body: "Digital identity for NFC/QR business cards, link-in-bio pages and safety tags. I work across the whole stack: uploads, APIs, i18n, CMS and analytics.",
    tags: ["Next.js", "TypeScript", "AWS", "MongoDB"],
    href: "https://profiletap.io",
    linkLabel: "profiletap.io",
  },
  {
    title: "Side project (to be added)",
    body: "Placeholder: one project from GitHub, with what it does and the hardest part of building it.",
    tags: ["Next.js", "TypeScript"],
    href: "https://github.com/priyanshupal12",
    linkLabel: "GitHub",
    placeholder: true,
  },
  {
    title: "Side project (to be added)",
    body: "Placeholder: ideally a backend-heavy project with Node.js, Express.js and MySQL or MongoDB.",
    tags: ["Node.js", "Express.js"],
    href: "https://github.com/priyanshupal12",
    linkLabel: "GitHub",
    placeholder: true,
  },
];

// Skills live in src/data/system.ts (`layers`), grouped by where each tool sits in the stack.
