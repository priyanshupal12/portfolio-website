// ProfileTap architecture, as described in Priyanshu's resume. Simplified for the portfolio.
// Coordinates are in a 1360 x 640 canvas; nodes are 200 x 64.

export type NodeKind = "person" | "edge" | "app" | "api" | "db" | "storage" | "cms" | "analytics";

export type SysNode = {
  id: string;
  title: string;
  sub: string;
  kind: NodeKind;
  x: number;
  y: number;
  how: string; // "How I used it", shown when the node is selected
};

export type Side = "left" | "right" | "top" | "bottom";
export type SysEdge = {
  id: string;
  from: string;
  to: string;
  out: Side;
  in: Side;
  outOffset?: number;
  inOffset?: number;
  label: string;
};

export type Flow = { id: string; label: string; summary: string; edges: string[]; steps: { text: string; node: string }[] };

export const CANVAS = { w: 1360, h: 640, nodeW: 200, nodeH: 64 };

export const nodes: SysNode[] = [
  {
    id: "visitor",
    title: "Visitor",
    sub: "taps NFC card / scans QR",
    kind: "person",
    x: 20,
    y: 80,
    how: "People reach a ProfileTap page by tapping an NFC business card, scanning a QR code or opening a link-in-bio URL. The platform serves 100+ active profiles.",
  },
  {
    id: "mw",
    title: "Middleware",
    sub: "Next.js · tenant routing · EN / HI",
    kind: "edge",
    x: 300,
    y: 80,
    how: "I implemented middleware-based routing that works out which tenant each request belongs to, and i18n that serves English or Hindi. It also generates preview links automatically, which speeds up onboarding.",
  },
  {
    id: "app",
    title: "Next.js + React",
    sub: "typed component library",
    kind: "app",
    x: 580,
    y: 80,
    how: "The tenant-facing app runs on Next.js (App and Pages Router) with TypeScript and Tailwind CSS. I built the reusable, strictly typed component library it shares across every surface, all inside one Turborepo monorepo.",
  },
  {
    id: "lambda",
    title: "AWS Lambda",
    sub: "serverless REST APIs",
    kind: "api",
    x: 860,
    y: 80,
    how: "I wrote the serverless REST APIs on AWS Lambda that serve multi-tenant profile, tenant-configuration and media data, and back the lead pipeline.",
  },
  {
    id: "mongo",
    title: "MongoDB",
    sub: "profiles · tenant config · media",
    kind: "db",
    x: 1140,
    y: 20,
    how: "Document data for each tenant lives in MongoDB: profiles, tenant configuration and media records.",
  },
  {
    id: "mysql",
    title: "MySQL",
    sub: "sales · leads · payments",
    kind: "db",
    x: 1140,
    y: 150,
    how: "I designed the MySQL schemas (tables, relationships, foreign keys) for operational modules: sales, leads, payments and inventory.",
  },
  {
    id: "s3",
    title: "AWS S3",
    sub: "media, SHA-256 checked",
    kind: "storage",
    x: 860,
    y: 260,
    how: "I built a concurrent uploader on S3 presigned URLs with signed SHA-256 checksum headers. Files go straight from the browser to S3, S3 rejects anything tampered with, and heavy media never passes through our servers.",
  },
  {
    id: "mkt",
    title: "Marketing team",
    sub: "launches landing pages",
    kind: "person",
    x: 20,
    y: 300,
    how: "With the CMS in place, marketing launches dynamic landing pages on their own, without waiting on a developer.",
  },
  {
    id: "sanity",
    title: "Sanity CMS",
    sub: "Studio v3 · GROQ",
    kind: "cms",
    x: 300,
    y: 300,
    how: "I integrated Sanity as the headless CMS, built custom Sanity Studio v3 components and optimised the GROQ queries the Next.js app uses.",
  },
  {
    id: "consent",
    title: "Consent banner",
    sub: "analytics · marketing · personalisation",
    kind: "edge",
    x: 300,
    y: 470,
    how: "The cookie banner records consent separately for analytics, marketing and personalisation. That choice travels with the events, and RudderStack checks it before sending anything to a destination.",
  },
  {
    id: "gtm",
    title: "Tag Manager",
    sub: "GTM · dataLayer · event_id",
    kind: "analytics",
    x: 580,
    y: 470,
    how: "The app pushes each event once into the dataLayer with a unique event_id, and GTM fans it out to Meta Pixel, GA4 and RudderStack. UTM tags and ad click IDs are kept for 90 days, so a later purchase is still credited to the campaign that brought the visitor.",
  },
  {
    id: "server",
    title: "Server events",
    sub: "payments · login · checkout",
    kind: "api",
    x: 580,
    y: 560,
    how: "Events that matter most are sent from the server, not the browser: confirmed payments, checkouts and enquiries. Ad blockers can't drop them, and a payment is only counted once the gateway says it's paid. On login, the anonymous visitor is linked to their account, so the whole journey joins up.",
  },
  {
    id: "pixel",
    title: "Meta Pixel",
    sub: "browser copy of each event",
    kind: "analytics",
    x: 860,
    y: 380,
    how: "Meta Pixel sends the browser copy of each event for ad optimisation and remarketing audiences.",
  },
  {
    id: "ga4",
    title: "GA4",
    sub: "funnels · conversions",
    kind: "analytics",
    x: 860,
    y: 470,
    how: "GA4 gets page views from the Google tag in GTM and ecommerce events (view item, purchase) through RudderStack, for funnel and conversion reports.",
  },
  {
    id: "rudder",
    title: "RudderStack",
    sub: "consent check · transforms",
    kind: "analytics",
    x: 860,
    y: 560,
    how: "One pipe for browser and server events. RudderStack checks consent for each destination, then reshapes events into the format each tool expects before sending them on.",
  },
  {
    id: "capi",
    title: "Meta CAPI",
    sub: "server copy · deduplicated",
    kind: "analytics",
    x: 1140,
    y: 470,
    how: "The Conversions API sends Meta the server copy of key events (view content, lead, purchase). Pixel and CAPI share the same event_id, so Meta counts each conversion once.",
  },
  {
    id: "bq",
    title: "BigQuery",
    sub: "every event, kept",
    kind: "analytics",
    x: 1140,
    y: 560,
    how: "Every event lands in BigQuery and stays there, so attribution and funnel questions can be answered with SQL long after the ad tools have moved on.",
  },
];

export const edges: SysEdge[] = [
  { id: "e-visit", from: "visitor", to: "mw", out: "right", in: "left", label: "request" },
  { id: "e-route", from: "mw", to: "app", out: "right", in: "left", label: "routed" },
  { id: "e-api", from: "app", to: "lambda", out: "right", in: "left", label: "REST" },
  { id: "e-mongo", from: "lambda", to: "mongo", out: "right", in: "left", label: "profiles" },
  { id: "e-mysql", from: "lambda", to: "mysql", out: "right", in: "left", label: "leads" },
  { id: "e-upload", from: "app", to: "s3", out: "bottom", in: "left", outOffset: 45, label: "direct upload" },
  { id: "e-edit", from: "mkt", to: "sanity", out: "right", in: "left", label: "edits" },
  { id: "e-groq", from: "sanity", to: "app", out: "top", in: "bottom", outOffset: 40, inOffset: -50, label: "GROQ" },
  { id: "e-events", from: "app", to: "gtm", out: "bottom", in: "top", label: "events" },
  { id: "e-consent", from: "consent", to: "gtm", out: "right", in: "left", label: "consent" },
  { id: "e-pixel", from: "gtm", to: "pixel", out: "right", in: "left", outOffset: -16, label: "" },
  { id: "e-ga4", from: "gtm", to: "ga4", out: "right", in: "left", label: "" },
  { id: "e-rudder", from: "gtm", to: "rudder", out: "right", in: "left", outOffset: 16, inOffset: -14, label: "" },
  { id: "e-server", from: "server", to: "rudder", out: "right", in: "left", inOffset: 14, label: "server" },
  { id: "e-rs-ga4", from: "rudder", to: "ga4", out: "top", in: "bottom", label: "" },
  { id: "e-capi", from: "rudder", to: "capi", out: "right", in: "left", outOffset: -14, inOffset: 16, label: "" },
  { id: "e-bq", from: "rudder", to: "bq", out: "right", in: "left", outOffset: 14, label: "stream" },
  { id: "e-dedupe", from: "pixel", to: "capi", out: "right", in: "left", inOffset: -16, label: "event_id" },
];

export const groups = [
  { label: "Turborepo monorepo", x: 282, y: 52, w: 516, h: 116 },
  { label: "AWS", x: 842, y: 52, w: 236, h: 290 },
  { label: "Analytics & attribution", x: 842, y: 352, w: 516, h: 284 },
];

export const flows: Flow[] = [
  {
    id: "page",
    label: "Page load",
    summary: "What happens when someone taps a ProfileTap card.",
    edges: ["e-visit", "e-route", "e-api", "e-mongo"],
    steps: [
      { node: "visitor", text: "A visitor taps an NFC card or scans a QR code." },
      { node: "mw", text: "Middleware works out the tenant and picks English or Hindi." },
      { node: "app", text: "Next.js renders the page from the shared typed components." },
      { node: "lambda", text: "A Lambda REST API returns the profile and tenant config." },
      { node: "mongo", text: "The data comes from MongoDB." },
    ],
  },
  {
    id: "upload",
    label: "Media upload",
    summary: "Secure, concurrent uploads that never touch our servers.",
    edges: ["e-api", "e-upload"],
    steps: [
      { node: "app", text: "The browser computes a SHA-256 checksum for each file." },
      { node: "lambda", text: "The API returns a presigned S3 URL signed with that checksum." },
      { node: "s3", text: "Files upload concurrently, straight to S3." },
      { node: "s3", text: "S3 rejects any file whose checksum doesn't match." },
    ],
  },
  {
    id: "leads",
    label: "Leads & analytics",
    summary: "Leads and events, tracked from both browser and server.",
    edges: ["e-visit", "e-route", "e-consent", "e-events", "e-pixel", "e-ga4", "e-rudder", "e-server", "e-rs-ga4", "e-capi", "e-dedupe", "e-bq", "e-api", "e-mysql"],
    steps: [
      { node: "consent", text: "The visitor picks what they consent to: analytics, marketing, personalisation." },
      { node: "gtm", text: "The app pushes each event once with a unique event_id, and GTM fans it out." },
      { node: "pixel", text: "Meta Pixel sends the browser copy." },
      { node: "server", text: "Payments, logins and checkouts are sent from the server, where ad blockers can't drop them." },
      { node: "rudder", text: "RudderStack checks consent per destination and reshapes each event." },
      { node: "capi", text: "Meta CAPI gets the server copy; the shared event_id stops double counting." },
      { node: "ga4", text: "GA4 reports funnels and conversions." },
      { node: "bq", text: "Every event is kept in BigQuery for attribution analysis." },
      { node: "mysql", text: "New leads are saved to MySQL through the API." },
    ],
  },
  {
    id: "cms",
    label: "Marketing pages",
    summary: "Landing pages that ship without a developer.",
    edges: ["e-edit", "e-groq", "e-visit", "e-route"],
    steps: [
      { node: "mkt", text: "Marketing builds a page in Sanity Studio." },
      { node: "sanity", text: "Custom Studio v3 components keep the content structured." },
      { node: "app", text: "Next.js pulls it with optimised GROQ queries." },
      { node: "visitor", text: "Visitors see the new landing page in their language." },
    ],
  },
];

// Where each tool sits in the stack, for the Skills diagram.
export const layers: { name: string; role: string; items: string[] }[] = [
  { name: "Client", role: "What users see", items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3"] },
  { name: "Edge", role: "Routing before render", items: ["Next.js middleware", "Multi-tenant routing", "i18n (EN / HI)"] },
  { name: "API", role: "Business logic", items: ["AWS Lambda", "Node.js", "Express.js", "REST API design"] },
  { name: "Data", role: "Where it's stored", items: ["MongoDB", "MySQL", "SQL", "Relational & document schemas"] },
  { name: "Storage & CMS", role: "Files and content", items: ["AWS S3 (presigned, SHA-256)", "Sanity CMS", "GROQ"] },
  { name: "Analytics", role: "Measuring it all", items: ["Google Tag Manager", "GA4", "RudderStack", "BigQuery", "Meta Pixel", "Meta Conversions API", "Server-side tracking", "Consent management"] },
  { name: "Tooling", role: "How it ships", items: ["Turborepo", "Git", "GitHub"] },
];
