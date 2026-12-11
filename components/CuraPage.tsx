// /products/cura. Aivate's own wording, so the page ranks in its own right: do not paste the product owner's text back.
// Claim only what the product is described as doing, and no figures.
// The roster filter is native radios + CSS :has(), no JS.

import Image from "next/image";
import MoreProducts from "@/components/MoreProducts";
import ProductAnswer from "@/components/ProductAnswer";
import ProductGuide from "@/components/ProductGuide";
import ProductIcon from "@/components/ProductIcon";
import ProductTiles from "@/components/ProductTiles";
import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { CURA_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, productSchema } from "@/lib/seo";

const path = "/products/cura";
const description =
  "CURA is an AI knowledge assistant that answers from your own documents and runs AI agents on web chat, WhatsApp and phone. Demos from London, Ontario.";

export const metadata = pageMetadata({
  title: "AI Knowledge Assistant & AI Agents: CURA",
  description,
  path,
  keywords: ["AI knowledge assistant", "AI agents for business", "AI knowledge base", "AI chatbot for business", "WhatsApp AI agent", "AI voice agent", "AI agents Canada"],
});

const img = (name: string) => `/images/products/aivate/cura-${name}.webp`;

const PILLS = ["Answers with sources", "Chat, WhatsApp and phone", "A person approves", "Works with your systems"];

const CHANNELS = [
  { icon: "chat" as const, title: "Website and app chat", text: "Add a chat assistant to your website, customer portal or staff intranet." },
  { icon: "message" as const, title: "WhatsApp AI agent", text: "Reply to customer questions in WhatsApp, where many of them already message you." },
  { icon: "phone" as const, title: "AI voice agent", text: "Take incoming calls and make outgoing ones in a natural speaking voice." },
  { icon: "team" as const, title: "Microsoft Teams", text: "Staff ask questions in the same chats and channels they use all day." },
];

const STEPS = [
  { title: "Describe the job", text: "Pick a ready-made agent, or write in everyday words what it should do and what it must not do." },
  { title: "Choose its model and skills", text: "Match the AI model to the task and your budget, then switch on the skills it needs." },
  { title: "Give it your knowledge", text: "Connect the documents and business systems it should answer from, such as your CRM or ERP." },
  { title: "Put it to work", text: "Launch it on chat, WhatsApp, phone or Teams, with your people stepping in where you decide." },
];

/** [id, label]. The CSS in aivate.css (.av-pp-roster) matches these ids to each card's data-group. */
const FILTERS = [
  ["all", "All agents"],
  ["customer", "For customers"],
  ["internal", "For your team"],
  ["sense", "Camera and voice"],
];

const AGENTS = [
  { group: "internal", type: "People", icon: "user" as const, name: "HR agent", text: "Sorts job applications, answers staff questions about policy and helps new starters settle in.", tags: ["CV screening", "Policy questions", "Leave requests"] },
  { group: "internal", type: "Sales", icon: "chart" as const, name: "Sales agent", text: "Works out which leads are worth a call, follows them up and keeps your CRM current.", tags: ["Lead scoring", "Follow-up", "Meeting booking"] },
  { group: "internal", type: "Sales", icon: "doc" as const, name: "Proposal agent", text: "Writes first drafts of proposals and tender answers using material you already have.", tags: ["Tender answers", "Proposal drafts", "Solution briefs"] },
  { group: "customer", type: "Service", icon: "support" as const, name: "Customer support agent", text: "Answers customers at any hour and passes difficult cases to a person with the history attached.", tags: ["Ticket sorting", "Help articles", "Handover"] },
  { group: "customer", type: "Service", icon: "team" as const, name: "Reception agent", text: "Welcomes enquiries, books appointments and sends each call to the right person.", tags: ["Appointments", "Call routing", "Enquiries"] },
  { group: "sense", type: "Camera", icon: "eye" as const, name: "Video analytics agent", text: "Reads your CCTV feeds and raises an alert for safety, visitor and compliance events.", tags: ["Safety gear checks", "Visitor counts", "Alerts"] },
  { group: "sense", type: "Voice", icon: "globe" as const, name: "Translation agent", text: "Translates speech and text as people talk, and makes accents easier to follow.", tags: ["Live translation", "Accent clarity", "Many languages"] },
  { group: "internal", type: "Leadership", icon: "star" as const, name: "Chief of staff agent", text: "Prepares daily briefings, chases what teams promised and coordinates the other agents.", tags: ["Daily briefing", "Action tracking", "Coordination"] },
];

const WORKFLOW = [
  { label: "On the phone", title: "A customer calls to change a booking", text: "The support agent picks up, confirms who is calling and finds the booking." },
  { label: "Translation", title: "The customer prefers French", text: "The translation agent joins, so the conversation carries on without a transfer." },
  { label: "Your approval", title: "A fee needs to be waived", text: "A manager gets a short summary in Teams and approves or declines it." },
  { label: "On WhatsApp", title: "The customer gets confirmation", text: "The new time is sent by WhatsApp and the ticket is closed in your helpdesk." },
];

/** [team, a question someone might ask, what happens] */
const USES = [
  ["Human resources", "How many holiday days do I have left?", "Answers from your leave policy and starts the request."],
  ["Customer service", "Where is my order?", "Checks the order and replies, or hands the case to a person."],
  ["Sales", "Can you send me a proposal?", "Drafts it from your past material for your team to review."],
  ["Front desk", "Can I book for Thursday?", "Finds a free time, books it and confirms."],
  ["Operations", "What is our site safety procedure?", "Quotes the procedure and shows the document it came from."],
];

const MODELS = [
  ["Strong reasoning models", "for difficult questions"],
  ["Smaller, cheaper models", "for large volumes"],
  ["Speech and image models", "for calls and cameras"],
  ["Your own private model", "when data must stay in-house"],
];

const SYSTEMS = ["CRM", "ERP", "HR software", "Helpdesk", "Documents", "Calendars", "CCTV recorders", "REST APIs", "Other AI agents"];

const INDUSTRIES = [
  { icon: "bag" as const, title: "Retail and online stores", text: "Order questions, product advice and sales follow-up." },
  { icon: "health" as const, title: "Clinics and healthcare", text: "Appointment booking and front-desk enquiries." },
  { icon: "bed" as const, title: "Hotels and hospitality", text: "Guest requests in the language the guest speaks." },
  { icon: "building" as const, title: "Construction and property", text: "Site safety monitoring and tenant or buyer enquiries." },
  { icon: "factory" as const, title: "Manufacturing and logistics", text: "Safety gear checks and shift coordination." },
  { icon: "coin" as const, title: "Financial services", text: "Account opening help and service desk questions." },
  { icon: "school" as const, title: "Schools and colleges", text: "Admission questions and student support." },
  { icon: "globe" as const, title: "Government and public bodies", text: "Resident enquiries and service information." },
];

const GOVERNANCE = [
  { icon: "shield" as const, title: "Limits for every agent", text: "Decide what each one may say, do and see, on each channel." },
  { icon: "check" as const, title: "Sign-off before action", text: "Refunds, offers and other sensitive steps wait for a person to approve them." },
  { icon: "clock" as const, title: "A record you can review", text: "Conversations, decisions and handovers are logged." },
  { icon: "cloud" as const, title: "You choose where it runs", text: "Pick the cloud provider and region that hold your data." },
];

export default function CuraPage() {
  const crumbs = [
    { name: "AI Products", path: "/products" },
    { name: "CURA", path },
  ];

  return (
    <PageShell
      schema={[
        productSchema({ name: "CURA", path, category: "AI knowledge assistant", description, image: img("chat"), features: [...CHANNELS.map((c) => c.title), ...AGENTS.map((a) => a.name)] }),
        breadcrumbSchema(crumbs),
        faqSchema(CURA_FAQS),
      ]}
    >
      <section className="av-page-hero split av-dark av-pp-top">
        <div className="av-container">
          <nav aria-label="Breadcrumb" className="av-crumbs">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/products">AI Products</a>
              </li>
              <li>
                <span aria-current="page">CURA</span>
              </li>
            </ol>
          </nav>
          <div className="av-pp-hero">
            <div>
              <div className="av-pp-brand">
                <Image src={img("logo")} alt="CURA logo" width={48} height={48} />
                <p>
                  <strong>CURA</strong>
                  <span>Offered by Aivate Technologies</span>
                </p>
              </div>
              <h1 className="av-hero-title">
                AI knowledge assistant <span className="av-accent">that answers from your own documents</span>
              </h1>
              <p className="av-lead">CURA gives your team and your customers answers they can check, on your website, WhatsApp, phone and Microsoft Teams.</p>
              <div className="av-actions">
                <Button href="/contact">Book a demo</Button>
              </div>
              <ul className="av-pp-chips">
                {PILLS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="av-pp-stage">
              <Image className="chat" src={img("chat")} alt="CURA AI knowledge assistant answering a staff question and listing its sources" width={900} height={925} sizes="(max-width: 900px) 70vw, 400px" preload fetchPriority="high" />
              <Image className="tile docs" src={img("documents")} alt="Company documents connected to CURA" width={360} height={296} sizes="150px" />
              <Image className="tile notes" src={img("notes")} alt="Team notes" width={360} height={329} sizes="150px" />
              <Image className="tile res" src={img("resources")} alt="Team resources" width={360} height={298} sizes="150px" />
            </div>
          </div>
        </div>
      </section>

      <ProductAnswer name="CURA" />

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Channels" title="AI agents where people already talk to you" />
          <div className="av-pp-body">
            <ProductTiles items={CHANNELS} />
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SplitHead
            eyebrow="Setup"
            title="How to set up an AI agent in four steps"
            intro="You can start without writing code. Developers can add custom skills, tools and models later."
          />
          <div className="av-pp-body">
            <ProductTiles items={STEPS} numbered />
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SplitHead eyebrow="Knowledge search" title="One place to ask about anything your company knows" intro="Stop hunting through folders and old messages. Ask CURA in plain words and open the source if you want to check it." />
          <div className="av-pp-body av-pp-bento">
            <article className="wide">
              <div>
                <h3>Every answer shows its source</h3>
                <p>CURA searches your material, writes a short reply and names the documents it used.</p>
                <ul>
                  <li>Ask the way you would ask a colleague</li>
                  <li>Open the page the answer came from</li>
                  <li>Search several tools at once</li>
                </ul>
              </div>
              <Image src={img("summary")} alt="CURA summarising a product strategy with key points and source documents" width={900} height={948} sizes="(max-width: 760px) 90vw, 420px" />
            </article>
            <article>
              <h3>Your files, joined up</h3>
              <p>PDFs, documents, team chats and business systems feed one assistant.</p>
              <Image src={img("connected")} alt="PDF, document and chat sources connected to CURA" width={900} height={600} sizes="(max-width: 760px) 90vw, 380px" />
            </article>
            <article>
              <h3>Useful to every department</h3>
              <p>New starters, sales, support and managers all ask in the same place.</p>
              <Image src={img("team")} alt="Staff from different teams using CURA" width={900} height={300} sizes="(max-width: 760px) 90vw, 380px" />
            </article>
            <article>
              <h3>Permissions by team</h3>
              <p>Choose who can view and who can edit, so private material stays private.</p>
              <Image src={img("permissions")} alt="CURA access settings for product, marketing, support and executive teams" width={900} height={600} sizes="(max-width: 760px) 90vw, 380px" />
            </article>
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container av-pp-roster">
          <SectionHead eyebrow="Ready-made agents" title="AI agents for business, ready to adapt" />
          <fieldset className="av-pp-filters">
            <legend className="av-sr-only">Show agents</legend>
            {FILTERS.map(([id, label]) => (
              <label key={id}>
                <input type="radio" name="av-roster" id={`roster-${id}`} className="av-sr-only" defaultChecked={id === "all"} />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
          <ul className="av-pp-cards">
            {AGENTS.map((a) => (
              <li key={a.name} data-group={a.group}>
                <ProductIcon name={a.icon} />
                <span className="av-index">{a.type}</span>
                <h3>{a.name}</h3>
                <p>{a.text}</p>
                <ul className="av-pp-chips">
                  {a.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <TextLink href="/contact">
                  Ask about this agent<span className="av-sr-only">: {a.name}</span>
                </TextLink>
              </li>
            ))}
          </ul>
          <p className="av-pp-note">
            Your task is not listed? A custom agent can be built for it. <TextLink href="/contact">Tell us the task</TextLink>
          </p>
        </div>
      </section>

      <section className="av-section av-dark av-deep">
        <div className="av-container">
          <SplitHead
            eyebrow="An example"
            title="How AI agents and your staff share one job"
            intro="Agents handle the routine steps and pass work between themselves. When judgement is needed, a person is asked, and the agent continues once they answer."
          />
          <div className="av-pp-body">
            <ProductTiles items={WORKFLOW} numbered />
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SectionHead eyebrow="Use cases" title="What can you use CURA for?" />
          <table className="av-pp-body av-pp-table">
            <thead>
              <tr>
                <th scope="col">Team</th>
                <th scope="col">Someone asks</th>
                <th scope="col">CURA</th>
              </tr>
            </thead>
            <tbody>
              {USES.map(([team, question, action]) => (
                <tr key={team}>
                  <th scope="row">{team}</th>
                  <td data-label="Someone asks">“{question}”</td>
                  <td data-label="CURA">{action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-pp-two av-pp-models">
          <div>
            <SectionHead
              eyebrow="AI models"
              title="Use the model that fits the task"
              intro="Each agent, or each skill, can run on a different model. You weigh quality, speed, languages, cost and where data is held."
            />
            <ul className="av-pp-pairs">
              {MODELS.map(([model, use]) => (
                <li key={model}>
                  <strong>{model}</strong>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead
              eyebrow="Integrations"
              title="Works with the systems you run"
              intro="Connect your business software, and bring AI agents from other suppliers into the same workflows."
            />
            <ul className="av-pp-chips big">
              {SYSTEMS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Industries" title="Who uses AI agents like these?" intro="The platform stays the same. The knowledge and skills change with your sector." />
          <div className="av-pp-body">
            <ProductTiles items={INDUSTRIES} />
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SectionHead eyebrow="Control and privacy" title="You stay in charge of what the AI does" />
          <div className="av-pp-body">
            <ProductTiles items={GOVERNANCE} />
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="AI knowledge assistant questions, answered" />
          <FaqList faqs={CURA_FAQS} />
        </div>
      </section>

      <ProductGuide slug="what-is-an-ai-knowledge-assistant" />

      <MoreProducts path={path} />

      <CtaBand title="See CURA answer your questions" text="Bring one task your team repeats every week. We’ll show you how CURA would handle it." action="Book a demo" />
    </PageShell>
  );
}
