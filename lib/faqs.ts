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
    a: "Aivate Technologies is an AI-driven growth agency: a team of specialists who use AI to get businesses more customers. We design websites and e-commerce stores; run SEO, AEO and GEO so you are found on Google and in AI answers; manage paid ads on Google, Meta, LinkedIn and TikTok; build AI automation and chatbots, offer AI products such as CURA, VOCO and SNIP; and deliver cloud and ERP projects. Businesses use us as one partner for the technology and marketing they need to grow.",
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
    a: "We plan, migrate and manage workloads on Amazon Web Services (AWS), Microsoft Azure and Google Cloud. SNIP, one of our AI products, also scans these accounts to find idle or oversized resources and reduce monthly cloud spend.",
  },
  {
    q: "Which ERP systems does Aivate implement?",
    a: "We implement and support Odoo and Oracle NetSuite. We help you choose the right ERP, migrate your data, configure finance, inventory, sales and operations, train your team and provide ongoing support after go-live.",
  },
  {
    q: "Can you build a custom AI solution for my business?",
    a: "Yes. We build AI assistants, document and knowledge search, speech-to-text, workflow automation and computer-vision monitoring. Many projects start from one of our AI products (such as CURA, VOCO, NOHO or RIVA) and are tailored to your data, systems and security requirements.",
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
    q: "Does Aivate do logo design, graphic design and social media reels?",
    a: "Yes. Besides websites, Aivate Technologies designs logos and brand identities, packaging, print, signage and vehicle graphics, and makes social media reels for clients.",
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
    a: "Start by switching off what you do not use, shrinking oversized servers and databases, moving old files to cheaper storage and setting budget alerts. We review these for you, and SNIP, one of our AI products, scans your accounts to find the waste.",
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

/** /blog/landing-page-vs-website */
export const LANDING_PAGE_FAQS: Faq[] = [
  {
    q: "Is a landing page better than a website for getting leads?",
    a: "For paid ads, usually yes, because a landing page asks the visitor to do one thing. For people searching on Google, a website is usually better, because it has a page for each question and service and builds more trust.",
  },
  {
    q: "Can a landing page replace a website?",
    a: "It can for a short campaign or a brand-new offer. It is rarely enough for an established business, because one page gives search engines and customers very little to go on.",
  },
  {
    q: "Can a landing page rank on Google?",
    a: "It can, but it is harder. A single page can only answer a few searches well. A website with a separate page for each service has many more chances to be found.",
  },
  {
    q: "Should Google Ads go to a landing page or my home page?",
    a: "Send them to a landing page that matches the ad. A home page offers many choices, so visitors can lose track of the offer they clicked on.",
  },
];

export const CHATGPT_FAQS: Faq[] = [
  {
    q: "Can I pay to be recommended by ChatGPT?",
    a: "You cannot buy a place in its answers. What you can do is make your website easy to read, answer questions clearly and earn mentions on other trusted sites.",
  },
  {
    q: "Is AI search optimisation different from SEO?",
    a: "It builds on SEO. Fast, crawlable pages and useful content help with both. AI search puts extra weight on clear, direct answers and consistent facts about your business.",
  },
  {
    q: "Do I need an llms.txt file?",
    a: "It is optional. It is a proposed summary file for AI tools, and the major AI companies have not confirmed that they rely on it. Clear web pages matter much more.",
  },
  {
    q: "Does this help with Google's AI Overviews too?",
    a: "Yes. Google says no special markup is needed for AI Overviews: a page needs to be indexed and eligible to show a snippet, and normal SEO practice applies.",
  },
];

export const MAPS_FAQS: Faq[] = [
  {
    q: "Can I pay to rank higher on Google Maps?",
    a: "No. Google says you cannot pay for a better local ranking. You can run ads that appear in Maps, but they are labelled as ads and are separate from the normal results.",
  },
  {
    q: "How long does it take to rank on Google Maps?",
    a: "Profile fixes can show within weeks, while building reviews and local authority usually takes a few months. Competition in your category makes a big difference.",
  },
  {
    q: "Do I need a website to appear on Google Maps?",
    a: "No, but it helps. A website gives Google more evidence of what you do and gives customers somewhere to check you out before they call.",
  },
  {
    q: "Can I rank in a city where I have no office?",
    a: "It is difficult, because distance is a ranking factor. A service-area profile and useful pages about your work in that city can help, but do not list a fake address.",
  },
];

export const ADS_VS_FAQS: Faq[] = [
  {
    q: "Is Google Ads or Facebook Ads cheaper?",
    a: "Meta clicks are often cheaper, but a cheaper click is not always a cheaper customer. Compare what each enquiry costs you, because people searching on Google are usually closer to buying.",
  },
  {
    q: "Can I run both at the same time?",
    a: "Yes, if your budget lets each one collect enough results to judge. With a small budget, start with one, get it working, then add the other.",
  },
  {
    q: "How much should a small business spend on ads?",
    a: "Enough to get a meaningful number of clicks over a few weeks. Work backwards from what one customer is worth to you and how many enquiries usually become customers.",
  },
  {
    q: "How quickly will I see results?",
    a: "Ads can bring clicks the same day they start. Allow a few weeks of testing before judging which ads and audiences work.",
  },
];

export const SEO_TIME_FAQS: Faq[] = [
  {
    q: "Can SEO work in one month?",
    a: "You may see small gains from fixing technical problems, but meaningful growth in enquiries rarely happens that fast. Be careful of anyone who guarantees it.",
  },
  {
    q: "Do I need to keep doing SEO after I rank?",
    a: "Yes. Competitors keep improving and search results keep changing, so pages need updating to hold their position.",
  },
  {
    q: "Can anyone guarantee a number one ranking?",
    a: "No. Google states that no one can guarantee a number one ranking. A good agency can show you the work and the progress.",
  },
  {
    q: "Is local SEO faster than national SEO?",
    a: "Usually, because fewer businesses compete for searches in one area than across a whole country.",
  },
];

export const AI_TASKS_FAQS: Faq[] = [
  {
    q: "What is the easiest thing to automate first?",
    a: "Usually the reply to a new enquiry. It is simple to set up, easy to check and stops leads waiting.",
  },
  {
    q: "Will AI automation replace my staff?",
    a: "For most small businesses it removes repetitive work so people can spend more time with customers. People are still needed to handle exceptions and make decisions.",
  },
  {
    q: "Do I need new software?",
    a: "Often not. Automation can usually connect the tools you already use, such as your website forms, email, calendar and CRM.",
  },
  {
    q: "What if the AI gets an answer wrong?",
    a: "Limit it to information you have approved, let it hand over to a person when unsure, and review conversations regularly.",
  },
];

export const CLOUD_MOVE_FAQS: Faq[] = [
  {
    q: "How long does a cloud migration take?",
    a: "It depends on how much you run. Email and files can move quickly, while business software with a database needs more planning and testing.",
  },
  {
    q: "Will my business have downtime?",
    a: "Usually very little if you move in stages and switch over at a quiet time. Keeping the old system available gives you a way back.",
  },
  {
    q: "Is the cloud cheaper than my own server?",
    a: "Often, but not automatically. You avoid buying hardware, but unused resources still cost money, so review the bill regularly.",
  },
  {
    q: "Is my data safe in the cloud?",
    a: "Major providers have strong security, but you are still responsible for passwords, access and backups.",
  },
];

export const ERP_SIGNS_FAQS: Faq[] = [
  {
    q: "Is ERP only for large companies?",
    a: "No. Many ERP systems are built for small and mid-sized businesses, and you can start with a few modules and add more later.",
  },
  {
    q: "What is the difference between ERP and accounting software?",
    a: "Accounting software records money. An ERP also runs the work around it, such as sales, purchasing and stock, using the same data.",
  },
  {
    q: "How long does ERP implementation take?",
    a: "It depends on how many areas you include and how tidy your data is. Starting with one or two areas is quicker and less risky.",
  },
  {
    q: "Will we have to change how we work?",
    a: "Some processes usually change, mostly removing duplicate steps. Involving the people who do the work early makes this much easier.",
  },
];

/** Blog: /blog/what-is-an-ai-knowledge-assistant */
export const KNOWLEDGE_ASSISTANT_FAQS: Faq[] = [
  { q: "Is an AI knowledge assistant the same as ChatGPT?", a: "No. ChatGPT is a general assistant. An AI knowledge assistant is set up to answer from your own documents and systems, with permissions and sources." },
  { q: "Can an AI knowledge assistant give wrong answers?", a: "Yes, it can, especially if documents are out of date or contradict each other. Showing the source with each answer lets people check it." },
  { q: "What documents can it use?", a: "Typically PDFs, text documents, help articles and records from business systems such as a CRM or ERP. Ask the supplier which formats and systems they support." },
  { q: "Is it suitable for a small business?", a: "It suits a small business that gets many repeat questions or keeps information in several places. If everything fits on one page, you probably do not need it." },
];

/** Blog: /blog/what-is-ai-video-analytics */
export const VIDEO_ANALYTICS_FAQS: Faq[] = [
  { q: "Does AI video analytics work with old CCTV cameras?", a: "Often, yes, if the camera gives a clear enough picture and its feed can be shared with the software. A supplier can confirm this by testing your feed." },
  { q: "Is AI video analytics the same as facial recognition?", a: "No. Most uses, such as spotting a person, a vehicle or a missing helmet, do not need to know who someone is. Facial recognition identifies individuals and raises much stricter privacy questions." },
  { q: "Does it replace security guards?", a: "No. It watches the feeds and points out events, so guards and managers can spend their time responding." },
  { q: "How much does AI video analytics cost?", a: "It is usually priced by the number of cameras and by whether it runs in the cloud or on site. Ask for a quote based on your own setup." },
];

/** Blog: /blog/aeo-vs-seo-vs-geo */
export const AEO_FAQS: Faq[] = [
  {
    q: "Does AEO replace SEO?",
    a: "No. Answer engines and AI assistants still rely on pages they can find and read, so SEO remains the base. AEO and GEO add to it.",
  },
  {
    q: "Do I need separate pages for AEO and GEO?",
    a: "Usually not. One clear page that answers a question directly can rank, be quoted and be cited by an AI tool.",
  },
  {
    q: "How do I measure AEO and GEO?",
    a: "Ask the questions your customers would ask in Google and in AI assistants, note whether you appear, and check your analytics for visits from those tools. Answers vary between people and over time, so look at the trend.",
  },
  {
    q: "Does schema markup get me into AI answers?",
    a: "Not by itself. Schema helps search engines understand a page, but Google says no special markup is needed to appear in its AI features.",
  },
];

/** Blog: /blog/ai-chatbot-for-small-business */
export const CHATBOT_FAQS: Faq[] = [
  {
    q: "What is the difference between a chatbot and live chat?",
    a: "Live chat connects a visitor to a person on your team. A chatbot replies automatically, and a good one passes the conversation to a person when it cannot help.",
  },
  {
    q: "Can a chatbot give wrong answers?",
    a: "Yes, it can. Limit it to information you have checked, test it with real questions and review its conversations.",
  },
  {
    q: "Do I have to tell people it is a chatbot?",
    a: "We recommend it always. Rules differ between countries, and people trust a tool more when it is honest about what it is.",
  },
  {
    q: "Will a chatbot replace my staff?",
    a: "No. It takes the repeat questions so your team has more time for quotes, complaints and customers who need judgment.",
  },
];

/** Blog: /blog/cost-per-lead-and-roas */
export const AD_NUMBERS_FAQS: Faq[] = [
  {
    q: "What is a good cost per lead?",
    a: "One that leaves a profit after you count how many leads become customers and what a customer is worth. It differs widely between industries and areas.",
  },
  {
    q: "What is a good ROAS?",
    a: "Anything above your break-even point, which depends on your profit margin. A business with slim margins needs a much higher ROAS than one with wide margins.",
  },
  {
    q: "Is ROAS the same as ROI?",
    a: "No. ROAS compares sales with ad spend only. ROI compares profit with all the costs, including products, fees and time.",
  },
  {
    q: "How long before the numbers mean something?",
    a: "Wait until you have a reasonable number of enquiries or sales, not just a few days of clicks. With a small budget that can take several weeks.",
  },
];

/** /products/cura. Aivate's own wording; claim only what the product is described as doing. */
export const CURA_FAQS: Faq[] = [
  { q: "What is an AI knowledge assistant?", a: "An AI knowledge assistant is software that answers questions using your organisation's own documents and systems, and shows where each answer came from. CURA is one, and it can also run AI agents that carry out routine tasks." },
  { q: "How is CURA different from an ordinary chatbot?", a: "An ordinary chatbot mostly follows prepared replies. CURA answers from your own material, shows its sources, connects to your business systems and asks a person to approve sensitive actions." },
  { q: "Can an AI agent answer customers on WhatsApp and by phone?", a: "Yes. CURA agents can work on WhatsApp, on phone calls, in website or app chat and in Microsoft Teams." },
  { q: "Which AI agents come with CURA?", a: "CURA has agents for HR, sales, proposals, customer support, reception, video analytics and translation, plus a chief of staff agent. A custom agent can be built for other tasks." },
  { q: "Do we need developers to set up CURA?", a: "No. You can start without writing code. Developers can add custom skills, tools and your own AI models later." },
  { q: "Which business systems does CURA connect to?", a: "CURA connects to documents, CRM, ERP, HR software, helpdesks, calendars, CCTV recorders and REST APIs, and it can work with AI agents from other suppliers." },
  { q: "Where is our data kept?", a: "You choose the cloud provider and region CURA runs in. You also set what each agent can see, and conversations and decisions are logged for review." },
  { q: "Can I get a CURA demo in Canada?", a: "Yes. Aivate Technologies offers CURA demos from London, Ontario, to businesses across Canada, India and the Middle East." },
];

/** /products/riva. Aivate's own wording; no figures until the client can prove them. */
export const RIVA_FAQS: Faq[] = [
  { q: "What is AI video analytics?", a: "AI video analytics is software that watches camera footage for you and raises an alert when it sees something you care about, such as a person in a restricted area or a worker without a helmet." },
  { q: "Do I need new cameras to use RIVA?", a: "No. RIVA works with the cameras and video management system you already run, and your recorder stays where it is." },
  { q: "What can RIVA detect?", a: "RIVA can detect missing safety gear, intrusions, licence plates, crowding, long queues, fire and smoke, and slips and falls, among other events." },
  { q: "Can one camera run more than one detection?", a: "Yes. A single camera can check for safety gear, intrusion and vehicles at the same time." },
  { q: "How long does it take to set up?", a: "Most sites have a first camera feed running within days. The full timing depends on how many cameras and locations you have." },
  { q: "Where is our video processed?", a: "RIVA can run in the cloud, on equipment at your site or both. Processing can stay on your own network, with the storage and access rules you set. Check your privacy obligations before filming staff or the public." },
  { q: "How much does RIVA cost?", a: "RIVA is priced by the number of cameras and by whether it runs in the cloud, on site or both. Book a demo for a quote for your site." },
  { q: "Can I get a RIVA demo in Canada?", a: "Yes. Aivate Technologies offers RIVA demos from London, Ontario, to businesses across Canada, India and the Middle East." },
];

/** Blog: /blog/why-do-customers-ghost-you */
export const GHOSTING_FAQS: Faq[] = [
  {
    q: "How long should I wait before following up on a quote?",
    a: "Two or three days is reasonable for most small jobs. For a large or complicated quote, agree a date when you send it, so your follow-up is expected.",
  },
  {
    q: "How many times should I follow up with a client who is not responding?",
    a: "About three times, spaced further apart each time. After that, close it politely and leave the door open.",
  },
  {
    q: "Should I lower my price if a customer goes quiet?",
    a: "Not straight away. You do not know that price is the reason, and an unasked discount can make the first price look unfair. Offer a smaller first step instead.",
  },
  {
    q: "What do I say when a customer says it is too expensive?",
    a: "Thank them for being honest and ask what they had in mind. Then change what is included to fit the budget, instead of charging less for the same work.",
  },
];

/** Blog: /blog/website-traffic-but-no-leads */
export const NO_LEADS_FAQS: Faq[] = [
  {
    q: "How much traffic do I need before I should expect leads?",
    a: "There is no fixed number. A few dozen visits from local people ready to buy can beat thousands from people who only want information. Look at who visits before you judge the total.",
  },
  {
    q: "Why am I getting traffic but no sales?",
    a: "In an online shop, look at where people stop. If they leave product pages, check the photos, price and details. If they leave at checkout, look for surprise delivery costs, forced sign-ups or missing payment options.",
  },
  {
    q: "Do I need a whole new website?",
    a: "Often not. A clearer first line, a working form and one obvious button can be changed on the site you have. Consider a rebuild if it is slow, hard to use on a phone or impossible to edit.",
  },
  {
    q: "Should I put prices on my website?",
    a: "A starting price or a range helps people decide whether to contact you. If every job is different, explain what changes the cost.",
  },
];

/** Blog: /blog/why-is-my-business-not-showing-up-on-google */
export const NOT_ON_GOOGLE_FAQS: Faq[] = [
  {
    q: "How long does it take for my business to show up on Google?",
    a: "Google says new businesses can take up to a month to appear in search results, and edits to a profile can take up to three days. Ranking well for your service usually takes longer.",
  },
  {
    q: "Why can I see my business on Google but other people cannot?",
    a: "You may be signed in to the account that manages it, or searching from close by. Check in a private window and ask someone in another part of town to search. Also check that the profile is verified.",
  },
  {
    q: "Do I have to pay to show up on Google?",
    a: "No. A Business Profile is free, and Google says you cannot pay for a better local ranking. Ads are separate and are labelled as ads.",
  },
  {
    q: "Why does my competitor show up and I do not?",
    a: "They may be closer to the person searching, match the search better or be better known, for example through more reviews. Compare your category, details and reviews with theirs.",
  },
];

/** Blog: /blog/how-to-know-if-a-marketing-agency-is-legit */
export const AGENCY_FAQS: Faq[] = [
  {
    q: "Is a marketing agency worth it for a small business?",
    a: "It can be, if a new customer is worth clearly more than it costs to win one and you have time to answer the enquiries. If money is very tight, start with free basics such as your Google Business Profile and reviews.",
  },
  {
    q: "Is SEO a scam?",
    a: "No, but it is easy to sell badly, because results take time and the work is hard to see. Real SEO can be explained page by page. Be careful with anyone who guarantees rankings.",
  },
  {
    q: "Should I sign a long contract with a marketing agency?",
    a: "Be careful until you have worked together. Some work, such as SEO, does need several months, but you should still have a clear way to leave and keep everything that is yours.",
  },
  {
    q: "How do I check that an agency's clients are real?",
    a: "Open the client websites, look for the businesses on Google and ask to speak to one of them. A real client can tell you what working together is like.",
  },
];
