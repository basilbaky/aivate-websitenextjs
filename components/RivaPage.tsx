// /products/riva. Aivate's own wording, so the page ranks in its own right: do not paste the product owner's text back.
// Claim only what the product is described as doing, and no figures (savings, ROI, accuracy) until proven.

import Image from "next/image";
import MoreProducts from "@/components/MoreProducts";
import ProductAnswer from "@/components/ProductAnswer";
import ProductGuide from "@/components/ProductGuide";
import ProductIcon from "@/components/ProductIcon";
import ProductTiles from "@/components/ProductTiles";
import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, SectionHead, SplitHead } from "@/components/ui";
import { RIVA_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, productSchema } from "@/lib/seo";

const path = "/products/riva";
const description =
  "RIVA is AI video analytics for your existing CCTV: PPE detection, intrusion, queue and vehicle alerts in real time. Demos from London, Ontario, Canada.";

export const metadata = pageMetadata({
  title: "AI Video Analytics for CCTV Cameras: RIVA",
  description,
  path,
  keywords: ["AI video analytics", "AI CCTV monitoring", "AI security cameras", "PPE detection", "license plate recognition", "intrusion detection", "AI video analytics Canada"],
});

const img = (name: string) => `/images/products/aivate/riva-${name}.webp`;

const POINTS = ["Uses your current cameras", "Alerts as things happen", "A clip with every alert", "Runs in the cloud, on site or both"];

/** [file, name] */
const CAMERAS = [
  ["milestone", "Milestone"],
  ["dallmeier", "Dallmeier"],
  ["axis", "Axis"],
  ["bosch", "Bosch"],
  ["hikvision", "Hikvision"],
  ["avigilon", "Avigilon"],
  ["hanwha", "Hanwha Vision"],
  ["azure", "Microsoft Azure"],
  ["gcp", "Google Cloud"],
];

const PROBLEMS = [
  { icon: "video" as const, title: "Nobody watches it all", text: "A few cameras record more footage in a day than anyone can sit through." },
  { icon: "clock" as const, title: "You find out late", text: "The incident is discovered when someone goes looking, often the next day." },
  { icon: "eye" as const, title: "Attention fades", text: "A guard facing a wall of screens cannot follow every one for a full shift." },
  { icon: "doc" as const, title: "Proof takes digging", text: "Someone has to scrub through hours of video to find the moment." },
];

const ALERTS = [
  ["Worker without a helmet at the loading bay", "Safety · just now"],
  ["Checkout queue is getting long", "Service · 2 min ago"],
  ["Someone entered a restricted area", "Security · 6 min ago"],
  ["Movement at the fence after closing", "Security · 14 min ago"],
  ["Warehouse aisle left unattended", "Operations · 18 min ago"],
];

const STAGES = [
  { file: "see", height: 400, alt: "AI video analytics outlining workers and a forklift in a warehouse", name: "1. Watch", title: "All your cameras at once", text: "RIVA reads every connected feed continuously, in the cloud or on a device at your site." },
  { file: "understand", height: 400, alt: "PPE detection confirming a worker is wearing a helmet, vest and gloves", name: "2. Recognise", title: "It knows what it is looking at", text: "People, vehicles and safety gear are identified, and anything you have set a rule for becomes an event." },
  { file: "act", height: 360, alt: "AI camera alert reporting a missing helmet", name: "3. Alert", title: "The right person is told", text: "A site manager, team lead or security desk receives the alert with the video clip." },
];

const SOLUTIONS = [
  { icon: "bag" as const, name: "Shops and retail", line: "Fewer losses, shorter queues.", items: ["Possible shoplifting", "Long checkout queues", "Empty shelves", "How long shoppers stay"] },
  { icon: "factory" as const, name: "Warehouses and factories", line: "Safer shifts.", items: ["Missing helmets or vests", "Forklifts close to people", "Entry into restricted areas", "Fire, smoke and falls"] },
  { icon: "school" as const, name: "Schools and campuses", line: "Know who is on site.", items: ["Unauthorised entry", "Fights and bullying", "People present after hours", "Fence and gate breaches"] },
  { icon: "building" as const, name: "Yards and public spaces", line: "Vehicles and crowds.", items: ["Licence plate recognition", "Vehicle gate access", "Incidents on roads and lots", "Crowding"] },
];

const COMPARE = [
  { name: "Watching screens by hand", items: ["Attention drops as the shift goes on", "One person can follow only a few feeds", "Most footage is never viewed", "The clip has to be searched for", "More sites usually means more staff"] },
  { name: "Watching with RIVA", items: ["Every connected feed is checked all the time", "One operator can look after several sites", "Events are picked out for you", "The clip comes with the alert", "New cameras join the same system"] },
];

const COST = [
  { icon: "video" as const, title: "How many cameras", text: "Pricing is per camera, so you can start with the few that matter most." },
  { icon: "cloud" as const, title: "Where it runs", text: "In the cloud, on equipment at your site, or a mix of the two." },
  { icon: "eye" as const, title: "What it looks for", text: "A short list of detections is enough for most sites to begin with." },
];

/** [file, name, height]. The name is also drawn into the picture. */
const LIBRARY: [string, string, number][] = [
  ["ppe", "PPE detection: safety gear checks on camera", 450],
  ["anpr", "Licence plate recognition for vehicles", 408],
  ["intrusion", "Intrusion detection at a fence line", 450],
  ["crowd", "Crowd monitoring in a busy hall", 450],
  ["fire", "Fire and smoke detection at an industrial site", 431],
  ["fall", "Slip and fall detection on a warehouse floor", 450],
];

export default function RivaPage() {
  const crumbs = [
    { name: "AI Products", path: "/products" },
    { name: "RIVA", path },
  ];

  return (
    <PageShell
      schema={[
        productSchema({ name: "RIVA", path, category: "Computer vision", description, image: img("hero"), features: [...LIBRARY.map(([, name]) => name), ...SOLUTIONS.flatMap((s) => s.items)] }),
        breadcrumbSchema(crumbs),
        faqSchema(RIVA_FAQS),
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
                <span aria-current="page">RIVA</span>
              </li>
            </ol>
          </nav>
          <div className="av-pp-hero">
            <div>
              <p className="av-eyebrow">RIVA · Offered by Aivate Technologies</p>
              <h1 className="av-hero-title">
                AI video analytics <span className="av-accent">for the cameras you already have</span>
              </h1>
              <p className="av-lead">RIVA watches your CCTV and tells you when something needs attention: a missing helmet, someone where they shouldn’t be, a queue building up.</p>
              <div className="av-actions">
                <Button href="/contact">Book a demo</Button>
              </div>
              <ul className="av-pp-chips">
                {POINTS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <Image className="av-pp-shot" src={img("hero")} alt="RIVA AI video analytics detecting a worker and a forklift and raising a helmet alert" width={1280} height={867} sizes="(max-width: 900px) 100vw, 600px" preload fetchPriority="high" />
          </div>
        </div>
      </section>

      <ProductAnswer name="RIVA" />

      <section className="av-section tight">
        <div className="av-container">
          <h2 className="av-eyebrow av-pp-center">Fits cameras and platforms you may already use</h2>
          <ul className="av-pp-logos">
            {CAMERAS.map(([file, name]) => (
              <li key={file}>
                <img src={`/images/products/cameras/${file}.svg`} alt={name} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-pp-two">
          <div>
            <SectionHead
              eyebrow="The problem"
              title="Recording is not the same as watching"
              intro="Most CCTV systems are only checked after something has gone wrong. By then the chance to stop it has passed."
            />
            <div className="av-pp-body">
              <ProductTiles items={PROBLEMS} />
            </div>
          </div>
          <div className="av-pp-feed">
            <p>
              <strong>Example alert feed</strong>
              <span>One site, today</span>
            </p>
            <ul>
              {ALERTS.map(([title, meta], i) => (
                <li key={title}>
                  <Image src={img(`alert-${i + 1}`)} alt="" width={405} height={220} sizes="84px" />
                  <div>
                    <strong>{title}</strong>
                    <span>{meta}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SplitHead eyebrow="How it works" title="How AI CCTV monitoring works" intro="RIVA adds a layer on top of your cameras. Your recorder keeps recording as it does today." />
          <ul className="av-pp-body av-pp-stages">
            {STAGES.map((s) => (
              <li key={s.name}>
                <div>
                  <Image src={img(s.file)} alt={s.alt} width={960} height={s.height} sizes="(max-width: 900px) 92vw, 390px" />
                </div>
                <span className="av-index">{s.name}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="av-section av-dark av-deep">
        <div className="av-container">
          <SplitHead eyebrow="By industry" title="What can AI security cameras detect?" intro="A shop and a warehouse worry about different things. You switch on only the detections your site needs." />
          <div className="av-pp-body av-pp-lists">
            {SOLUTIONS.map((s) => (
              <div key={s.name}>
                <ProductIcon name={s.icon} />
                <h3>{s.name}</h3>
                <p>{s.line}</p>
                <ul>
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SplitHead eyebrow="Compare" title="AI video analytics vs watching screens by hand" intro="Your people still decide what to do. RIVA takes over the part nobody can do well: staring at every feed." />
          <div className="av-pp-body av-pp-compare">
            {COMPARE.map((c) => (
              <div key={c.name}>
                <h3>{c.name}</h3>
                <ul>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="av-section av-dark">
        <div className="av-container">
          <SplitHead eyebrow="Pricing" title="What decides the cost of AI video analytics?" intro="There is no single price, because no two sites are alike. Three things set yours, and a demo is where we work them out." />
          <div className="av-pp-body av-pp-three">
            <ProductTiles items={COST} />
          </div>
          <div className="av-actions">
            <Button href="/contact">Ask for a quote</Button>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead
            eyebrow="Detections"
            title="Six detections sites often start with"
            intro="Add more later as your needs change. One camera can run several of them at the same time."
          />
          <ul className="av-pp-body av-pp-library">
            {LIBRARY.map(([file, name, height]) => (
              <li key={file}>
                <Image src={img(file)} alt={name} width={800} height={height} sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 390px" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="AI video analytics questions, answered" />
          <FaqList faqs={RIVA_FAQS} />
        </div>
      </section>

      <ProductGuide slug="what-is-ai-video-analytics" />

      <MoreProducts path={path} />

      <CtaBand
        title="Try RIVA on your own cameras"
        text="In about half an hour we look at your camera setup and show RIVA working on a feed from one of your sites."
        action="Book a demo"
      />
    </PageShell>
  );
}
