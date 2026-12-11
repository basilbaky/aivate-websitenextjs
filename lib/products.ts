// Page content for /products/<slug>, rendered by components/ProductPage.tsx. CURA and RIVA are not here: they have
// their own pages (components/CuraPage.tsx, RivaPage.tsx). Name, category and summary come
// from PRODUCTS in lib/catalog.ts. Each `answer` is the supplied product
// description (also `summary` in catalog.ts). Claim nothing the product has not been confirmed to do.

import type { Faq } from "./seo";

type Card = { title: string; text: string };

export type ProductContent = {
  /** Under 51 characters; the layout appends " | Aivate". */
  title: string;
  /** 140-160 characters. */
  description: string;
  keywords: string[];
  headline: string;
  intro: string;
  /** The quotable definition under "What is <NAME>?": first sentence is bold. */
  answer: [string, string];
  pickerTitle: string;
  /** Exactly three. `rows` is the preview: a short illustrative sequence, no invented results. */
  picks: { kind: string; name: string; text: string; rows: string[] }[];
  includedTitle: string;
  includedIntro: string;
  included: Card[];
  steps: Card[];
  faqs: Faq[];
};

export const PRODUCT_CONTENT: Record<string, ProductContent> = {
  voco: {
    title: "VOCO: AI Speech-to-Text & Translation",
    description:
      "VOCO turns speech into searchable, translated text, live or from an audio file. Built for meetings and interviews, offered by Aivate.",
    keywords: ["AI transcription", "speech to text", "real-time translation", "speech intelligence"],
    headline: "Never lose what was said",
    intro: "VOCO turns meetings, calls and recordings into text you can search, share and translate.",
    answer: [
      "VOCO transforms spoken words into structured, searchable, and translatable intelligence — in real time or from any audio file.",
      "Built for teams where accuracy, speed, and clarity are non-negotiable. VOCO is available through Aivate Technologies.",
    ],
    pickerTitle: "What do you need to capture?",
    picks: [
      { kind: "Meetings", name: "Team meetings", text: "Keep decisions out of one person's notebook.", rows: ["Meeting recorded", "Speakers separated", "Decisions pulled out", "Summary shared with the team"] },
      { kind: "Clients", name: "Client calls", text: "Find exactly what was promised, later.", rows: ["Call transcribed", "Searchable by topic", "Next steps named", "Follow-up ready to send"] },
      { kind: "Languages", name: "Another language", text: "Let the rest of the team follow along.", rows: ["Audio file uploaded", "Speech turned into text", "Text translated", "Team reads it in their language"] },
    ],
    includedTitle: "More than a transcript",
    includedIntro: "Who said it, what was decided and what happens next.",
    included: [
      { title: "Live or from a file", text: "Transcribe as people talk, or upload audio you already have." },
      { title: "Searchable", text: "Find the moment you need without replaying the whole hour." },
      { title: "Translation", text: "Spoken words translated as well as written down." },
    ],
    steps: [
      { title: "Capture", text: "Record live or add an audio file." },
      { title: "Transcribe", text: "VOCO writes it out in a clear structure." },
      { title: "Summarise", text: "Decisions and next steps are pulled out." },
      { title: "Share", text: "People who missed it can read it." },
    ],
    faqs: [
      { q: "Does VOCO work live and from recordings?", a: "Yes. VOCO transcribes speech in real time or from an audio file you already have." },
      { q: "Can VOCO translate speech?", a: "Yes. VOCO can translate spoken words as well as transcribe them." },
      { q: "Can we search what was said?", a: "Yes. VOCO structures the transcript so you can search it later." },
    ],
  },
  volt: {
    title: "VOLT: AI Load Measurement",
    description:
      "VOLT uses AI to measure loads in real time, so your warehouse and office work from one reliable volume figure. Offered by Aivate.",
    keywords: ["AI load measurement", "volume measurement AI", "logistics AI"],
    headline: "Measure every load without a tape",
    intro: "VOLT reads the volume of a load as it moves through your operation, so everyone works from the same number.",
    answer: [
      "Manual measurement slows you down.",
      "Inconsistent data costs you money. VOLT replaces both with real-time, AI-powered precision — giving you complete control over every load that moves through your operations. VOLT is available through Aivate Technologies.",
    ],
    pickerTitle: "Where do you measure loads?",
    picks: [
      { kind: "Inbound", name: "Receiving", text: "Know what arrived before it is put away.", rows: ["Delivery arrives", "Load captured", "Volume measured", "Record kept with the delivery"] },
      { kind: "Outbound", name: "Shipping", text: "See what still fits before the doors close.", rows: ["Load prepared", "Volume measured", "Space left checked", "Team decides how to load"] },
      { kind: "Disputes", name: "Checking figures", text: "Settle questions with a recorded reading.", rows: ["A figure is questioned", "Reading looked up", "Same number for both sides", "No second guess with a tape"] },
    ],
    includedTitle: "One number for everyone",
    includedIntro: "VOLT gives the measurement. Your team decides how to load.",
    included: [
      { title: "Real-time reading", text: "Measured while the load is in front of you." },
      { title: "Consistent results", text: "The figure does not change with who is measuring." },
      { title: "Shared record", text: "The reading stays with the load, ready to check." },
    ],
    steps: [
      { title: "Capture", text: "The load is captured as it sits." },
      { title: "Measure", text: "VOLT works out its volume and footprint." },
      { title: "Share", text: "The warehouse and office see the same result." },
      { title: "Use it", text: "Load, receive or check against that number." },
    ],
    faqs: [
      { q: "What does VOLT replace?", a: "VOLT replaces manual measuring and the inconsistent figures that come with it." },
      { q: "When is a load measured?", a: "In real time, while the load is moving through your operation." },
      { q: "Does VOLT change how we ship by itself?", a: "No. VOLT gives you the measurement, and your team decides how to load." },
    ],
  },
  noho: {
    title: "NOHO: Turn Screen Recordings into Documentation",
    description:
      "NOHO turns a screen recording into step-by-step user guides, onboarding manuals and help articles you can edit. Offered by Aivate.",
    keywords: ["documentation automation", "screen recording to guide", "AI user guides", "knowledge base generator"],
    headline: "Record it once, get the guide",
    intro: "Show a task on screen and NOHO writes the step-by-step guide for you.",
    answer: [
      "Turn a simple screen recording into polished user guides, searchable knowledge bases, onboarding manuals, and enterprise-ready documentation automatically.",
      "NOHO is available through Aivate Technologies.",
    ],
    pickerTitle: "What do you need to write?",
    picks: [
      { kind: "New staff", name: "Onboarding guide", text: "Give new people a path they can follow alone.", rows: ["Record how the task is done", "Steps written for you", "Edit anything that needs it", "New starter follows the guide"] },
      { kind: "Customers", name: "Help article", text: "Answer with a page instead of a long video.", rows: ["Record the answer on screen", "Article drafted", "Wording checked", "Published to your help centre"] },
      { kind: "Operations", name: "Process manual", text: "Get a procedure out of one person's head.", rows: ["Expert records the process", "Each click becomes a step", "Team reviews it", "Manual saved and searchable"] },
    ],
    includedTitle: "From video to a page",
    includedIntro: "The person who knows the process records it once. Everyone else gets something they can search.",
    included: [
      { title: "Steps written for you", text: "No more replaying a video to type it out." },
      { title: "Easy to edit", text: "Correct any line before publishing, or when the screen changes." },
      { title: "Searchable", text: "A page people can look things up in, not a video they scrub through." },
    ],
    steps: [
      { title: "Record", text: "Do the task on screen as you normally would." },
      { title: "Generate", text: "NOHO turns what you showed into steps." },
      { title: "Edit", text: "Fix anything that needs a better word." },
      { title: "Publish", text: "Share it as a guide, manual or article." },
    ],
    faqs: [
      { q: "What do we need to start with NOHO?", a: "A screen recording of the task. NOHO turns it into written documentation." },
      { q: "What kinds of documents can NOHO make?", a: "User guides, onboarding manuals, knowledge-base articles and similar step-by-step documents." },
      { q: "Can we edit what NOHO writes?", a: "Yes. The draft is yours to correct before it is published." },
    ],
  },
  snip: {
    title: "SNIP: Cloud Cost Optimisation for AWS, Azure & GCP",
    description:
      "SNIP scans AWS, Azure and Google Cloud and lists what to remove, resize or cut to lower your bill. Offered by Aivate in Canada.",
    keywords: ["cloud cost optimisation", "AWS cost reduction", "FinOps tool", "Azure cost savings"],
    headline: "Find the waste in your cloud bill",
    intro: "SNIP scans your cloud account and shows what you can remove or shrink, with the reason beside each item.",
    answer: [
      "Scans your AWS, Azure, or GCP account and tells you what you can cut, resize, or remove — and how much money you’ll save.",
      "SNIP is available through Aivate Technologies.",
    ],
    pickerTitle: "Where is money going?",
    picks: [
      { kind: "Idle", name: "Servers doing nothing", text: "Machines that are on, billed and unused.", rows: ["Account scanned", "Idle server found", "Reason shown", "You decide whether to switch it off"] },
      { kind: "Oversized", name: "More than you need", text: "Servers and databases bigger than the work.", rows: ["Account scanned", "Large database found", "Smaller size suggested", "You decide whether to resize"] },
      { kind: "Forgotten", name: "Leftover storage", text: "Disks and copies left after a project ended.", rows: ["Account scanned", "Unattached disk found", "Removal suggested", "You decide whether to delete it"] },
    ],
    includedTitle: "A list you can act on",
    includedIntro: "SNIP never changes your account by itself. It shows the action, and you decide.",
    included: [
      { title: "Three clouds", text: "Works with AWS, Microsoft Azure and Google Cloud." },
      { title: "A reason for each item", text: "See why something is costing money before you touch it." },
      { title: "Clear actions", text: "Each line says whether to remove, resize or cut." },
    ],
    steps: [
      { title: "Connect", text: "Link the cloud account you want checked." },
      { title: "Scan", text: "SNIP looks for idle, oversized and unused resources." },
      { title: "Review", text: "Go through the list and the reasons." },
      { title: "Act", text: "Make the changes you agree with." },
    ],
    faqs: [
      { q: "Which clouds does SNIP work with?", a: "SNIP works with AWS, Microsoft Azure and Google Cloud." },
      { q: "Will SNIP change our cloud account by itself?", a: "No. SNIP shows what could be changed, and someone on your team decides." },
      { q: "How do we start with SNIP?", a: "We connect your account, run the scan and go through the results with you." },
    ],
  },
  chmp: {
    title: "CHMP: Penetration Testing Notes & Reporting",
    description:
      "CHMP keeps penetration testing notes, evidence and the final report in one workspace, with less copying and pasting. Offered by Aivate.",
    keywords: ["pentest reporting tool", "security testing workspace", "penetration testing notes"],
    headline: "Pentest reports without the scramble",
    intro: "CHMP keeps your scope, findings, screenshots and report together while you test.",
    answer: [
      "CHMP brings scanning, notes, screenshots, and report writing into one security workbench, instead of separate tools and endless copy-paste.",
      "CHMP is available through Aivate Technologies.",
    ],
    pickerTitle: "Which part slows you down?",
    picks: [
      { kind: "Notes", name: "Writing up findings", text: "Note each finding while the test is still open.", rows: ["Finding discovered", "Noted in the workspace", "Linked to the scope", "Ready for the report"] },
      { kind: "Evidence", name: "Keeping screenshots", text: "Proof stays attached to the finding it supports.", rows: ["Screenshot taken", "Attached to the finding", "No separate folder", "Shows up in the report"] },
      { kind: "Reporting", name: "The final report", text: "Build it from your record, not from memory.", rows: ["Testing complete", "Findings already written", "Report assembled", "Handed to the client"] },
    ],
    includedTitle: "One engagement, one place",
    includedIntro: "CHMP holds the work so the tester is not retyping it later.",
    included: [
      { title: "Scope and findings", text: "Write the scope once and record findings against it." },
      { title: "Evidence attached", text: "Screenshots sit with the note they belong to." },
      { title: "Team access", text: "More than one person can follow the same record." },
    ],
    steps: [
      { title: "Plan", text: "Set the scope and who is doing what." },
      { title: "Test", text: "Take notes in the same workspace as you go." },
      { title: "Capture", text: "Attach evidence to each finding." },
      { title: "Report", text: "Produce the write-up from what you recorded." },
    ],
    faqs: [
      { q: "What problem does CHMP solve?", a: "It stops notes, screenshots and the report living in separate tools, which makes reporting slow." },
      { q: "Does CHMP replace the tester?", a: "No. It organises the work so the person testing spends less time retyping it." },
      { q: "Where is the evidence kept?", a: "With the finding it belongs to, so you do not have to hunt for files when writing the report." },
    ],
  },
};
