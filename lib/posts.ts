// Published blog articles, in the order the blog shows them: the first two are featured, the
// next three are "Trending". The blog page, sitemap and llms.txt read this list; each article's
// body lives in app/blog/<slug>/page.tsx. Cover photos: public/images/blog/<slug>-photo.webp.

export type Post = {
  slug: string;
  href: string;
  /** The headline is `title` + `accent`; the article page sets `accent` in italic serif. */
  title: string;
  accent: string;
  summary: string;
  category: string;
  /** Alt text for the cover photo. */
  alt: string;
  /** ISO dates (YYYY-MM-DD). Change `updated` only when the article's text changes. */
  published: string;
  updated: string;
  readMinutes: number;
};

type Entry = Omit<Post, "href" | "published" | "updated"> & { published?: string; updated?: string };

const post = ({ published = "2026-12-11", updated = "2026-12-11", ...p }: Entry): Post => ({
  ...p,
  href: `/blog/${p.slug}`,
  published,
  updated,
});

/** The blog's "Category" filter; the values are each post's `category` (the "Sub-category" filter). */
export const CATEGORY_GROUPS: Record<string, string[]> = {
  Marketing: ["AI search", "Local SEO", "SEO", "Paid ads"],
  "Running a business": ["Customers", "Hiring help"],
  Websites: ["Web design"],
  "AI & technology": ["AI automation", "Cloud", "ERP"],
};

export const POSTS: Post[] = [
  post({
    slug: "why-do-customers-ghost-you",
    title: "Why do customers ghost you",
    accent: "after asking the price?",
    summary:
      "It is rarely personal. The usual reasons people go quiet, three messages you can copy and when to let it go.",
    category: "Customers",
    alt: "Hands holding a phone beside a takeaway coffee",
    published: "2026-12-28",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "why-is-my-business-not-showing-up-on-google",
    title: "Why is my business",
    accent: "not showing up on Google?",
    summary:
      "New, verified but invisible, or suddenly gone? How to find out which it is, and what to do about each one.",
    category: "Local SEO",
    alt: "A small shopfront on a quiet street with nobody outside",
    published: "2026-12-28",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "website-traffic-but-no-leads",
    title: "Why your website gets traffic",
    accent: "but no leads",
    summary:
      "People visit, but nobody calls. Simple checks you can do in one evening to find where they give up.",
    category: "Web design",
    alt: "An empty café with tables set and nobody sitting at them",
    published: "2026-12-28",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "how-to-know-if-a-marketing-agency-is-legit",
    title: "How to know if",
    accent: "a marketing agency is legit",
    summary:
      "For anyone who has paid for marketing and got nothing. The red flags, the questions to ask and what you must own.",
    category: "Hiring help",
    alt: "Two people shaking hands across a coffee shop table",
    published: "2026-12-28",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "aeo-vs-seo-vs-geo",
    title: "AEO vs SEO vs GEO:",
    accent: "what is the difference?",
    summary:
      "SEO gets you ranked, AEO gets you quoted as the answer and GEO gets you mentioned by AI assistants. What to do first.",
    category: "AI search",
    alt: "A tablet showing the Google search page",
    published: "2026-12-23",
    updated: "2026-12-23",
    readMinutes: 3,
  }),
  post({
    slug: "ai-chatbot-for-small-business",
    title: "Does your small business",
    accent: "need an AI chatbot?",
    summary:
      "It helps if people keep asking the same questions, often after hours. What a chatbot can handle, what to keep human and how to start.",
    category: "AI automation",
    alt: "Four people standing together using their phones",
    published: "2026-12-23",
    updated: "2026-12-23",
    readMinutes: 3,
  }),
  post({
    slug: "cost-per-lead-and-roas",
    title: "Cost per lead and ROAS:",
    accent: "are your ads working?",
    summary:
      "Two simple sums show whether your ads pay for themselves. How to work out each one, with examples.",
    category: "Paid ads",
    alt: "A calculator and pen on a printed financial worksheet",
    published: "2026-12-23",
    updated: "2026-12-23",
    readMinutes: 3,
  }),
  post({
    slug: "what-is-an-ai-knowledge-assistant",
    title: "What is an AI",
    accent: "knowledge assistant?",
    summary:
      "It answers questions from your own documents and shows the source. How it works, how it differs from a chatbot and how to choose one.",
    category: "AI automation",
    alt: "Two people working through documents beside a laptop",
    readMinutes: 4,
  }),
  post({
    slug: "what-is-ai-video-analytics",
    title: "What is AI",
    accent: "video analytics?",
    summary:
      "Software that watches your CCTV and alerts you when something needs attention. How it works, what it cannot do and the privacy basics.",
    category: "AI automation",
    alt: "A security camera mounted on the outside wall of a building",
    readMinutes: 4,
  }),
  post({
    slug: "get-recommended-by-chatgpt",
    title: "How to get your business",
    accent: "recommended by ChatGPT",
    summary:
      "Let AI search crawlers read your site, answer real questions clearly and keep your business details the same everywhere. Here is how.",
    category: "AI search",
    alt: "Someone typing on a laptop at a desk by a window",
    readMinutes: 4,
  }),
  post({
    slug: "rank-on-google-maps",
    title: "How to rank on Google Maps",
    accent: "in London, Ontario",
    summary:
      "Google ranks local businesses on relevance, distance and prominence. These are the steps that improve the ones you can control.",
    category: "Local SEO",
    alt: "A busy city street lined with shops and offices",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "google-ads-vs-meta-ads",
    title: "Google Ads or Meta ads:",
    accent: "which should you start with?",
    summary:
      "Start with Google Ads if people already search for what you sell. Start with Meta ads if they need to see it first.",
    category: "Paid ads",
    alt: "A hand holding a phone with an Instagram profile open",
    readMinutes: 3,
  }),
  post({
    slug: "how-long-does-seo-take",
    title: "How long does SEO",
    accent: "take to work?",
    summary: "Expect meaningful results in about 4 to 6 months. Here is what happens in each stage, and what slows it down.",
    category: "SEO",
    alt: "A laptop screen showing website analytics charts",
    updated: "2026-12-28",
    readMinutes: 3,
  }),
  post({
    slug: "tasks-to-automate-with-ai",
    title: "7 tasks a small business",
    accent: "can automate with AI",
    summary:
      "Enquiries, follow-ups, bookings and paperwork are good places to start. Seven practical tasks, and what to keep human.",
    category: "AI automation",
    alt: "Hands typing on a laptop with a phone beside it",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "landing-page-vs-website",
    title: "Landing page vs website:",
    accent: "which gets more leads?",
    summary:
      "A landing page is built to get one action from an ad or offer. A website builds trust and gets you found on Google. Here is how to choose.",
    category: "Web design",
    alt: "A hand-drawn website wireframe in a notebook",
    published: "2026-03-10",
    updated: "2026-12-28",
    readMinutes: 4,
  }),
  post({
    slug: "cloud-migration-checklist",
    title: "Moving to the cloud:",
    accent: "a small business checklist",
    summary:
      "List what you run, back it up, move the low-risk things first and test before you switch off the old system.",
    category: "Cloud",
    alt: "A corridor of server cabinets in a data centre",
    readMinutes: 3,
  }),
  post({
    slug: "signs-you-need-an-erp",
    title: "6 signs your business",
    accent: "needs an ERP system",
    summary:
      "If your team types the same data twice or nobody trusts the stock count, it may be time for one connected system.",
    category: "ERP",
    alt: "Warehouse shelves stacked with boxes, with a rolling ladder",
    readMinutes: 3,
  }),
];

export const getPost = (slug: string): Post => {
  const found = POSTS.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown post: ${slug}`);
  return found;
};

export const coverImage = (p: { slug: string }) => `/images/blog/${p.slug}-photo.webp`;

/** Long-form date for people, e.g. "March 10, 2026". */
export const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
