import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { ERP_SIGNS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("signs-you-need-an-erp");

export const metadata = articleMetadata(POST, {
  title: "6 Signs Your Business Needs an ERP System",
  description:
    "Six signs it is time for an ERP system, from double data entry to unreliable stock counts, plus how to prepare and when you do not need one yet.",
  keywords: ["signs you need an ERP", "ERP for small business", "ERP implementation", "when to get ERP software"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "what",
    title: "What is an ERP system?",
    body: (
      <>
        <p>
          ERP stands for enterprise resource planning. It is one system for the main parts of running a business, such as
          sales, purchasing, stock, accounting and staff, all sharing the same data.
        </p>
      </>
    ),
  },
  {
    id: "signs",
    title: "The six signs",
    body: (
      <>
        <h3>1. The same details are typed twice</h3>
        <p>An order is entered in one place, then copied into accounting.</p>
        <h3>2. Nobody trusts the stock count</h3>
        <p>You walk to the shelf to check before promising anything to a customer.</p>
        <h3>3. Reports take days</h3>
        <p>Month end means combining spreadsheets by hand.</p>
        <h3>4. One person holds it all together</h3>
        <p>When they are away, things stall.</p>
        <h3>5. Mistakes reach customers</h3>
        <p>Wrong invoices, late deliveries or items sold that you do not have.</p>
        <h3>6. Growth makes everything harder</h3>
        <p>Each new location or product adds another spreadsheet.</p>
      </>
    ),
  },
  {
    id: "not-yet",
    title: "When you do not need one yet",
    body: (
      <>
        <p>
          If you are a very small team with few products and your accounting software covers it, an ERP may be more than
          you need. Connecting two tools with <a href="/services/ai-automation">automation</a> can be enough for now.
        </p>
      </>
    ),
  },
  {
    id: "prepare",
    title: "How to prepare",
    body: (
      <>
        <ol>
          <li>Write down how an order moves through your business today.</li>
          <li>List the problems you most want solved.</li>
          <li>Clean up your customer and product lists.</li>
          <li>Start with the most important area, then add others.</li>
        </ol>
      </>
    ),
  },
];

export default function ErpSignsArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="You probably need an ERP system when sales, stock and accounts live in separate tools and your team spends real time keeping them in step. An ERP puts them in one system, so each piece of information is entered once."
      sections={SECTIONS}
      faqs={ERP_SIGNS_FAQS}
      service={{ href: "/services/erp-implementation", title: "Outgrown spreadsheets?", text: "We set up ERP around the way your business works.", button: "See ERP services" }}
    />
  );
}
