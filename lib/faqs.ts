import { WEBSITES } from "./catalog";
import type { Faq } from "./seo";

// Questions people (and AI assistants) actually ask before hiring an agency.
// Answers lead with the direct answer in the first sentence so they can be
// quoted as-is in search snippets and AI overviews. They are also emitted as
// FAQPage JSON-LD, so keep the visible text and the schema identical by only
// ever editing them here.

export const GENERAL_FAQS: Faq[] = [
  {
    q: "What does Aivate Technologies do?",
    a: "Aivate Technologies is an AI-driven growth agency: a team of specialists who use AI to get businesses more customers. We design websites and e-commerce stores; run SEO, AEO and GEO so you are found on Google and in AI answers; manage paid ads on Google, Meta, LinkedIn and TikTok; build AI automation and chatbots, offer AI products such as CURA, VOCO and SNIP in partnership with CloudNate; and deliver cloud and ERP projects. Businesses use us as one partner for the technology and marketing they need to grow.",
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
    a: "We plan, migrate and manage workloads on Amazon Web Services (AWS), Microsoft Azure and Google Cloud. SNIP, a product we offer in partnership with CloudNate, also scans these accounts to find idle or oversized resources and reduce monthly cloud spend.",
  },
  {
    q: "Which ERP systems does Aivate implement?",
    a: "We implement and support Odoo and Oracle NetSuite. We help you choose the right ERP, migrate your data, configure finance, inventory, sales and operations, train your team and provide ongoing support after go-live.",
  },
  {
    q: "Can you build a custom AI solution for my business?",
    a: "Yes. We build AI assistants, document and knowledge search, speech-to-text, workflow automation and computer-vision monitoring. Many projects start from an AI product by our partner CloudNate (such as CURA, VOCO, NOHO or RIVA) and are tailored to your data, systems and security requirements.",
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

/** Shown on /portfolio. */
export const WORK_FAQS: Faq[] = [
  {
    q: "What industries has Aivate Technologies worked with?",
    a: "Aivate Technologies has worked with restaurants, fashion and retail stores, car detailing and automotive businesses, home renovation and cleaning companies, financial, education and property firms, and manufacturers.",
  },
  {
    q: "What websites has Aivate Technologies built?",
    a: `Aivate Technologies has built websites for ${WEBSITES.map((w) => w.name).join(", ").replace(/, ([^,]*)$/, " and $1")}. Each one is live and linked on this page.`,
  },
  {
    q: "Does Aivate build websites for small businesses in Ontario?",
    a: "Yes. Aivate Technologies is based in London, Ontario, and its website work includes BK Auto Spa in London, Bethel Cleaning in Kingston, and La Pizza & Pasta and Mattress Matters in Oshawa.",
  },
  {
    q: "Can Aivate build an online store?",
    a: "Yes. Aivate builds e-commerce websites as well as business websites. Weave World, which sells medical scrubs online across Canada, and Neeraavi, a craft spirits brand, are two examples.",
  },
];

/** Shown on /services/seo. The two shared answers are reused from GENERAL_FAQS so they never drift apart. */
const general = (q: string) => GENERAL_FAQS.find((f) => f.q === q)!;

export const SEO_FAQS: Faq[] = [
  general("How long does SEO take to show results?"),
  general("What is the difference between SEO, AEO and GEO?"),
  {
    q: "Do you offer SEO services in London, Ontario?",
    a: "Yes. Aivate Technologies is based at 1017 Western Rd in London, Ontario, and provides SEO to businesses in London, Toronto and across Ontario and Canada. That includes local SEO, so nearby customers find you on Google and Google Maps.",
  },
  {
    q: "Can you guarantee a first-page ranking on Google?",
    a: "No. Nobody can guarantee a ranking, because Google decides the results and they cannot be bought. What we commit to is the work, a monthly report on rankings, traffic and leads, and a clear next step.",
  },
  {
    q: "Can you improve the website we already have?",
    a: "Yes. Most SEO work starts with your current website and Google listing. We fix what is holding them back, then improve the pages that should be bringing in enquiries. A rebuild is only worth discussing if the site itself is the problem.",
  },
  {
    q: "What do you need from us to start SEO?",
    a: "We need access to your website, your Google Business Profile and any analytics you have, plus someone who can tell us which services and areas you most want to be found for.",
  },
];

/** Shown on /services/web-development. */
export const WEB_FAQS: Faq[] = [
  general("How much does a website cost with Aivate?"),
  general("How long does it take to build a website?"),
  {
    q: "Do you offer web design in London, Ontario?",
    a: "Yes. Aivate Technologies is a web design agency based at 1017 Western Rd in London, Ontario. Our local work includes BK Auto Spa and Red Rabbit Learning Services, and we build websites for businesses across Ontario and Canada.",
  },
  {
    q: "Which website platforms do you build on?",
    a: "We build on WordPress, WooCommerce, Shopify, Webflow, Framer and custom Next.js. We recommend one based on what you sell and who will update the site, not on what is easiest for us.",
  },
  {
    q: "Can you redesign our existing website?",
    a: "Yes. We keep what still works, rebuild what does not, and redirect old page addresses to the new ones so you do not lose the Google traffic you already have.",
  },
  {
    q: "Will we be able to update the website ourselves?",
    a: "Yes. We build on a system that lets you change text, photos and products without a developer, and we show you how before we hand it over.",
  },
];

/** Shown on /services/paid-ads-social-media. */
export const ADS_FAQS: Faq[] = [
  general("Do you manage paid ads like Google Ads and Meta ads?"),
  general("How much should I spend on paid ads?"),
  {
    q: "Should I use Google Ads or Facebook ads?",
    a: "Use Google Ads when people are already searching for what you sell, such as an emergency repair. Use Facebook and Instagram ads when you want to introduce your business to people who are not searching yet. Many businesses use both, and we shift budget to whichever brings leads at the lower cost.",
  },
  {
    q: "Do you offer advertising services in London, Ontario?",
    a: "Yes. Aivate Technologies is based at 1017 Western Rd in London, Ontario, and runs paid ads and social media for businesses in London, Toronto and across Ontario and Canada.",
  },
  {
    q: "Can you manage our social media as well as our ads?",
    a: "Yes. We plan and design social media posts and produce video reels, alongside running your paid ads, so one team handles both.",
  },
  {
    q: "How do we know if the ads are working?",
    a: "We set up conversion tracking before the ads start, so calls, form enquiries and sales can be traced to the ad that brought them. Each month you get a report showing cost per lead and return on ad spend.",
  },
];

/** Shown on /services/ai-automation. The data and chatbot answers must match /responsible-ai. */
export const AI_FAQS: Faq[] = [
  {
    q: "What can AI automate in a small business?",
    a: "AI can automate repetitive jobs such as answering common questions, booking appointments, following up on enquiries, entering data and finding information in your documents. Decisions that need judgment stay with your team.",
  },
  general("Can you build a custom AI solution for my business?"),
  {
    q: "Do you offer AI automation in London, Ontario?",
    a: "Yes. Aivate Technologies is based at 1017 Western Rd in London, Ontario, and builds chatbots and automation for businesses in London, Toronto and across Ontario and Canada.",
  },
  {
    q: "Will customers know they are talking to a chatbot?",
    a: "Yes. The chatbots we build say they are AI, not people, and offer a way to reach a person on your team.",
  },
  {
    q: "Is our business data safe with AI?",
    a: "We only use business-grade AI tools whose terms do not allow your information to train public models, and we give each tool only the data its task needs. Our Responsible AI policy sets out these rules in full.",
  },
  general("How does Aivate combine AI automation with search marketing?"),
];

/** Shown on /services/cloud-solutions. */
export const CLOUD_FAQS: Faq[] = [
  general("Which cloud platforms do you work with?"),
  {
    q: "Should we choose AWS, Azure or Google Cloud?",
    a: "It depends on what you already use. Azure usually suits businesses built around Microsoft tools, Google Cloud suits those using Google Workspace or heavy data analysis, and AWS offers the widest range of services. We recommend one after looking at your systems and budget.",
  },
  {
    q: "Will a cloud migration interrupt our business?",
    a: "We plan the move to keep disruption as small as possible. We move one piece at a time, test it before switching, and schedule the switch for a quiet time.",
  },
  {
    q: "How can we lower our cloud bill?",
    a: "Start by switching off what you do not use, shrinking oversized servers and databases, moving old files to cheaper storage and setting budget alerts. We review these for you, and SNIP, a product we offer with CloudNate, scans your accounts to find the waste.",
  },
  {
    q: "Do you offer cloud services in London, Ontario?",
    a: "Yes. Aivate Technologies is based at 1017 Western Rd in London, Ontario, and provides cloud migration and managed services to businesses across Ontario and Canada.",
  },
];

/** Shown on /services/erp-implementation. */
export const ERP_FAQS: Faq[] = [
  general("Which ERP systems does Aivate implement?"),
  {
    q: "What does an ERP system do?",
    a: "An ERP (enterprise resource planning) system keeps your finance, inventory, sales and operations in one place. An order entered once updates stock, creates the invoice and shows up in your reports.",
  },
  {
    q: "Should we choose Odoo or NetSuite?",
    a: "Odoo usually suits small and growing businesses that want to start with a few modules and add more later. NetSuite usually suits larger businesses with several companies, currencies or locations. We compare both against how you work before recommending one.",
  },
  {
    q: "Can you move our data from spreadsheets or our old software?",
    a: "Yes. We move your customers, products, stock and balances into the new system, then check them with your team before you switch over.",
  },
  {
    q: "Do you offer ERP implementation in London, Ontario?",
    a: "Yes. Aivate Technologies is based at 1017 Western Rd in London, Ontario, and implements Odoo and NetSuite for businesses across Ontario and Canada.",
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
