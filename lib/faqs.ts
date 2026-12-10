import type { Faq } from "./seo";

// Questions people (and AI assistants) actually ask before hiring an agency.
// Answers lead with the direct answer in the first sentence so they can be
// quoted as-is in search snippets and AI overviews. They are also emitted as
// FAQPage JSON-LD, so keep the visible text and the schema identical by only
// ever editing them here.

export const GENERAL_FAQS: Faq[] = [
  {
    q: "What does Aivate Technologies do?",
    a: "Aivate Technologies is an AI-driven growth agency: a team of specialists who use AI to get businesses more customers. We design websites and e-commerce stores; run SEO, AEO and GEO so you are found on Google and in AI answers; manage paid ads on Google, Meta, LinkedIn and TikTok; build AI automation and chatbots, plus our own AI products such as CURA, VOCO and SNIP; and deliver cloud and ERP projects. Businesses use us as one partner for the technology and marketing they need to grow.",
  },
  {
    q: "Where is Aivate Technologies located?",
    a: "Our headquarters is at 1017 Western Rd, London, Ontario, Canada, and our delivery centre is in Kochi, Kerala, India. We work with clients across Canada, India and the Middle East, including Toronto, Dubai, Doha and Bengaluru, and we run projects remotely anywhere.",
  },
  {
    q: "What does an AI-driven SEO agency do?",
    a: "An AI-driven SEO agency uses AI tools to speed up keyword research, technical audits, content planning and reporting, while specialists make the decisions. At Aivate that covers technical and local SEO for Google, answer engine optimization (AEO) so your answers appear in featured snippets and AI overviews, and generative engine optimization (GEO) so assistants like ChatGPT and Gemini can understand and cite your business.",
  },
  {
    q: "How does Aivate help businesses in London, Ontario get more leads?",
    a: "Aivate helps London, Ontario businesses get more leads by combining four things: a fast website built to convert, local and technical SEO (including your Google Business Profile), paid ads on Google and Meta with conversion tracking, and AI automation that answers enquiries and follows up quickly. We serve London, Toronto and the rest of Ontario and Canada from our London office, and clients in Kochi, Bengaluru, Dubai and Doha through our team in Kochi, India.",
  },
  {
    q: "How much does a website cost with Aivate?",
    a: "Website pricing depends on the number of pages, features and integrations. A focused business website costs less than a custom e-commerce or web application build. After a free 30-minute discovery call we send a fixed-price proposal with scope, timeline and deliverables, so there are no surprises.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Most business websites go live in 3 to 6 weeks: about one week for strategy and content, one to two weeks for design, and one to three weeks for development and testing. E-commerce stores and custom web applications usually take 6 to 12 weeks.",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO (search engine optimisation) helps your pages rank in Google and Bing results. AEO (answer engine optimisation) structures your content so it is chosen for featured snippets, voice answers and 'People also ask'. GEO (generative engine optimisation) makes your brand easy for AI assistants like ChatGPT, Gemini and Perplexity to understand, trust and cite. Aivate covers all three in one search programme.",
  },
  {
    q: "How does Aivate combine AI automation with search marketing?",
    a: "Aivate connects the two so that the leads search marketing brings in are handled by AI automation. SEO, AEO and paid ads bring people to your website; AI chatbots and workflows then answer their questions, qualify enquiries, book calls and send follow-ups, day or night. The same data flows back into one monthly report, so you can see which searches and campaigns turned into customers and where to spend next.",
  },
  {
    q: "How long does SEO take to show results?",
    a: "Technical fixes and local SEO improvements often show movement within 4 to 8 weeks. Competitive keywords and content-led growth typically take 4 to 6 months to build steady organic traffic. We report rankings, traffic and leads every month so you can see progress.",
  },
  {
    q: "Do you manage paid ads like Google Ads and Meta ads?",
    a: "Yes. Aivate is a full-service paid ads (PPC) agency. We plan, launch and optimise Google Ads (Search, Performance Max, Display and YouTube), Meta ads on Facebook and Instagram, and LinkedIn and TikTok ads. Every campaign includes conversion tracking, landing-page advice and a monthly report on cost per lead and return on ad spend (ROAS).",
  },
  {
    q: "How much should I spend on paid ads?",
    a: "Most small and mid-sized businesses start with a monthly ad budget they can sustain for at least three months, so the platforms have enough data to optimise. We recommend a starting budget after reviewing your market, goals and cost per click, then shift spend to the campaigns with the lowest cost per lead and highest ROAS.",
  },
  {
    q: "Which cloud platforms do you work with?",
    a: "We plan, migrate and manage workloads on Amazon Web Services (AWS), Microsoft Azure and Google Cloud. Our SNIP product also scans these accounts to find idle or oversized resources and reduce monthly cloud spend.",
  },
  {
    q: "Which ERP systems does Aivate implement?",
    a: "We implement and support Odoo and Oracle NetSuite. We help you choose the right ERP, migrate your data, configure finance, inventory, sales and operations, train your team and provide ongoing support after go-live.",
  },
  {
    q: "Can you build a custom AI solution for my business?",
    a: "Yes. We build AI assistants, document and knowledge search, speech-to-text, workflow automation and computer-vision monitoring. Many projects start from one of our products (CURA, VOCO, NOHO, RIVA) and are tailored to your data, systems and security requirements.",
  },
  {
    q: "Do you work with small businesses and startups?",
    a: "Yes. Many of our clients are small and growing businesses, such as restaurants, retailers, education providers and service companies, as well as startups that need a technical partner. We scope projects in phases so you can start with what matters most and grow from there.",
  },
  {
    q: "How do I start a project with Aivate?",
    a: "Book a free strategy call through our contact page, email info@aivatetech.com or call +1 (226) 980-7754. We reply within one business day, learn about your goals, and send a clear proposal with scope, timeline and price.",
  },
];

/** The short list shown on the home page. */
export const HOME_FAQS = GENERAL_FAQS.filter((f) =>
  [
    "What does Aivate Technologies do?",
    "How does Aivate help businesses in London, Ontario get more leads?",
    "What does an AI-driven SEO agency do?",
    "Where is Aivate Technologies located?",
    "What is the difference between SEO, AEO and GEO?",
    "Do you manage paid ads like Google Ads and Meta ads?",
    "How long does it take to build a website?",
    "How do I start a project with Aivate?",
  ].includes(f.q),
);
