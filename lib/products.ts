// Page content for /products/<slug>, rendered by components/ProductPage.tsx. Name, category and summary come
// from PRODUCTS in lib/catalog.ts. The products are CloudNate's: write original copy (never paste from
// cloudnate.com) and claim nothing the product has not been confirmed to do.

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
  cura: {
    title: "CURA: AI Knowledge Assistant with Cited Answers",
    description:
      "CURA is an AI knowledge assistant that answers questions from your own documents and shows the source. A CloudNate product, offered by Aivate in Canada.",
    keywords: ["AI knowledge assistant", "enterprise AI search", "RAG chatbot", "document AI"],
    headline: "Ask your documents anything",
    intro: "CURA answers your team's questions from your own files, and shows where each answer came from.",
    answer: [
      "CURA is an AI knowledge assistant that answers questions using your own documents.",
      "Your team asks in plain language and gets a reply with the source beside it, so anyone can check it. It is a CloudNate product, offered by Aivate Technologies.",
    ],
    pickerTitle: "What would your team ask?",
    picks: [
      { kind: "Policies", name: "What's the rule?", text: "Find a policy without digging through folders.", rows: ["“What is our refund rule?”", "CURA searches your documents", "Answer given in plain language", "Source: policy handbook"] },
      { kind: "Onboarding", name: "How do I do this?", text: "New people get answers without waiting for a colleague.", rows: ["“How do I request time off?”", "CURA finds the staff guide", "Steps listed in order", "Source: staff guide"] },
      { kind: "Projects", name: "What did we decide?", text: "Pull decisions out of notes and project files.", rows: ["“Which supplier did we choose?”", "CURA reads the project notes", "Decision and reason shown", "Source: meeting notes"] },
    ],
    includedTitle: "Answers you can check",
    includedIntro: "CURA does the searching. The decision stays with your team.",
    included: [
      { title: "Your own sources", text: "Answers come from the documents and tools you connect, not from guesswork." },
      { title: "A citation every time", text: "Each reply points to the document it came from." },
      { title: "Plain-language questions", text: "People ask the way they would ask a colleague." },
    ],
    steps: [
      { title: "Connect", text: "Add the documents and knowledge your business already uses." },
      { title: "Ask", text: "Type a question in everyday words." },
      { title: "Check", text: "Read the answer with its source beside it." },
      { title: "Keep current", text: "Update a document and later answers can follow it." },
    ],
    faqs: [
      { q: "What can CURA read?", a: "CURA reads the documents, tools and knowledge sources you connect to it, and answers from those." },
      { q: "Does CURA show where an answer came from?", a: "Yes. CURA shows the relevant source beside each answer so your team can check it." },
      { q: "Will CURA make decisions for us?", a: "No. CURA helps you find and organise information. People remain responsible for decisions." },
    ],
  },
  voco: {
    title: "VOCO: AI Speech-to-Text & Translation",
    description:
      "VOCO turns speech into searchable, translated text, live or from an audio file. A CloudNate product for meetings and interviews, offered by Aivate.",
    keywords: ["AI transcription", "speech to text", "real-time translation", "speech intelligence"],
    headline: "Never lose what was said",
    intro: "VOCO turns meetings, calls and recordings into text you can search, share and translate.",
    answer: [
      "VOCO is an AI speech-to-text tool that transcribes, organises and translates spoken words.",
      "It works in real time or from an audio file, so decisions and next steps are written down. It is a CloudNate product, offered by Aivate Technologies.",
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
      "VOLT uses AI to measure loads in real time, so your warehouse and office work from one reliable volume figure. A CloudNate product, offered by Aivate.",
    keywords: ["AI load measurement", "volume measurement AI", "logistics AI"],
    headline: "Measure every load without a tape",
    intro: "VOLT reads the volume of a load as it moves through your operation, so everyone works from the same number.",
    answer: [
      "VOLT is an AI load measurement tool that reads the volume of a load in real time.",
      "It replaces manual estimates with one figure that the warehouse and the office can both see. It is a CloudNate product, offered by Aivate Technologies.",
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
      "NOHO turns a screen recording into step-by-step user guides, onboarding manuals and help articles you can edit. A CloudNate product, offered by Aivate.",
    keywords: ["documentation automation", "screen recording to guide", "AI user guides", "knowledge base generator"],
    headline: "Record it once, get the guide",
    intro: "Show a task on screen and NOHO writes the step-by-step guide for you.",
    answer: [
      "NOHO is an AI documentation tool that turns a screen recording into a written guide.",
      "Your team can edit it and publish it as a user guide, manual or help article. It is a CloudNate product, offered by Aivate Technologies.",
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
      "SNIP scans AWS, Azure and Google Cloud and lists what to remove, resize or cut to lower your bill. A CloudNate product, offered by Aivate in Canada.",
    keywords: ["cloud cost optimisation", "AWS cost reduction", "FinOps tool", "Azure cost savings"],
    headline: "Find the waste in your cloud bill",
    intro: "SNIP scans your cloud account and shows what you can remove or shrink, with the reason beside each item.",
    answer: [
      "SNIP is a cloud cost optimisation tool for AWS, Microsoft Azure and Google Cloud.",
      "It scans your account for idle, oversized and forgotten resources and tells you what to do about each. It is a CloudNate product, offered by Aivate Technologies.",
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
      "CHMP keeps penetration testing notes, evidence and the final report in one workspace, with less copying and pasting. A CloudNate product from Aivate.",
    keywords: ["pentest reporting tool", "security testing workspace", "penetration testing notes"],
    headline: "Pentest reports without the scramble",
    intro: "CHMP keeps your scope, findings, screenshots and report together while you test.",
    answer: [
      "CHMP is a workspace for penetration testers that keeps notes, evidence and the report in one place.",
      "The report is built from the work as you go, instead of being retyped at the end. It is a CloudNate product, offered by Aivate Technologies.",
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
  riva: {
    title: "RIVA: AI Video Monitoring for Existing Cameras",
    description:
      "RIVA uses AI to watch the cameras you already have and alerts the right people when something needs attention. A CloudNate product, offered by Aivate.",
    keywords: ["AI video monitoring", "AI CCTV analytics", "computer vision alerts"],
    headline: "Cameras that tell you when it matters",
    intro: "RIVA watches your existing camera feeds and alerts the people you choose when something needs them.",
    answer: [
      "RIVA is an AI video monitoring tool that works with the cameras you already have.",
      "It watches for the events you choose and sends an alert with the clip to a named person. It is a CloudNate product, offered by Aivate Technologies.",
    ],
    pickerTitle: "What should it watch for?",
    picks: [
      { kind: "Security", name: "After-hours movement", text: "Know when someone is there and shouldn't be.", rows: ["Movement after closing", "RIVA spots it", "Alert sent to your contact", "Clip saved to review"] },
      { kind: "Safety", name: "Blocked walkways", text: "Catch obstructions before someone trips.", rows: ["Item left in an aisle", "RIVA spots it", "Floor manager alerted", "Walkway cleared"] },
      { kind: "Access", name: "Doors left open", text: "Hear about a door or gate that should be shut.", rows: ["Door stays open", "RIVA spots it", "Alert sent with the clip", "Someone closes it"] },
    ],
    includedTitle: "Watching, so you don't have to",
    includedIntro: "RIVA points to the moment. A person decides what to do.",
    included: [
      { title: "Your existing cameras", text: "No need to replace the cameras that are already recording." },
      { title: "Your rules", text: "Choose the areas and events that matter for your site." },
      { title: "Alerts with clips", text: "The right person gets told, with the footage kept for review." },
    ],
    steps: [
      { title: "Connect", text: "Link the cameras you already run." },
      { title: "Choose", text: "Mark the areas and events to watch." },
      { title: "Get alerts", text: "The people you name are told when it happens." },
      { title: "Review", text: "Look back at the saved clip whenever you need." },
    ],
    faqs: [
      { q: "Do we need new cameras for RIVA?", a: "No. RIVA works with the cameras you already have." },
      { q: "Who receives RIVA's alerts?", a: "The people you name for that site and that kind of event." },
      { q: "Does RIVA take action by itself?", a: "No. RIVA alerts your team, and a person decides what to do." },
    ],
  },
};
