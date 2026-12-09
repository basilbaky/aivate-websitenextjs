import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "SEO Services: Search, Local, AEO & GEO",
  description:
    "SEO services from Aivate Technologies: technical SEO, local SEO, content strategy and AI search optimisation (AEO and GEO) to get found on Google, Maps and ChatGPT.",
  path: "/seo",
  keywords: ["SEO services","local SEO","technical SEO audit","generative engine optimisation","answer engine optimisation"],
});

export default function SeoPage() {
  return (
    <SiteShell styles={["/assets/css/webdevelopment.css?v=faqsmooth5"]} scriptsAfter={["/assets/js/pages/seo.js"]}>
      <main className="wd">
        <section className="wd-hero">
          <div className="wd-hero-dark wd-hero-seo">
            <figure className="wd-banner wd-banner-art">
              <img src="/assets/images/hero/seo-banner-hq.jpg?v=1" alt="" />
            </figure>
            <div className="wd-banner-copy">
              <p className="wd-pill">
                <i className="fa-solid fa-circle-check"></i>
                {" "}SEO
              </p>
              <h1>
                Your customers are searching.{" "}
                <span>Let's help them find you.</span>
              </h1>
              <p>
                Aivate improves the pages, the local presence, and the content that earn the visit, then shows what changed.
              </p>
              <div className="wd-actions">
                <a className="wd-btn" href="/contact">
                  Get Started{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
                {" "}
                <a className="wd-btn wd-btn-ghost" href="/contact">Talk with us</a>
              </div>
            </div>
            <div className="container wd-banner-merge">
              <div className="wd-specs">
                <article>
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <div>
                    <strong>Search</strong>
                    {" "}
                    <span>Pages built for the queries that matter.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-location-dot"></i>
                  <div>
                    <strong>Local</strong>
                    {" "}
                    <span>A presence people can find nearby.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-chart-line"></i>
                  <div>
                    <strong>Measure</strong>
                    {" "}
                    <span>A report with the next step, not just a chart.</span>
                  </div>
                </article>
              </div>
            </div>
          </div>
          <div className="container wd-hero-foot wd-pledge">
            <div className="wd-pledge-grid">
              <article>
                <span className="wd-pledge-no">01</span>
                {" "}
                <i className="fa-solid fa-arrow-trend-up"></i>
                {" "}
                <strong>Relevant traffic</strong>
                {" "}
                <span>Visits from people who are already looking for what you offer.</span>
              </article>
              <article>
                <span className="wd-pledge-no">02</span>
                {" "}
                <i className="fa-solid fa-map-location-dot"></i>
                {" "}
                <strong>Local visibility</strong>
                {" "}
                <span>Maps and local results that match where you actually work.</span>
              </article>
              <article>
                <span className="wd-pledge-no">03</span>
                {" "}
                <i className="fa-solid fa-file-lines"></i>
                {" "}
                <strong>Stronger pages</strong>
                {" "}
                <span>Content that answers the search and holds up on the page.</span>
              </article>
              <article>
                <span className="wd-pledge-no">04</span>
                {" "}
                <i className="fa-solid fa-square-poll-vertical"></i>
                {" "}
                <strong>Clear measurement</strong>
                {" "}
                <span>Rankings, visits, and the action to take next.</span>
              </article>
            </div>
            <ul className="wd-pledge-topics">
              <li>SEO</li>
              {" "}
              <li>Local search</li>
              {" "}
              <li>Content</li>
              {" "}
              <li>AI answers</li>
            </ul>
          </div>
        </section>
        <section className="wd-section wd-section-tight">
          <div className="container">
            <div className="wd-why-grid">
              <figure className="wd-figure">
                <img src="/assets/images/hero/hm5-img02.webp" alt="Reviewing search performance with a client" />
                <figcaption>
                  <i className="fa-solid fa-chart-column"></i>
                  <p>A clearer search presence, tied to the pages and places you already have.</p>
                </figcaption>
              </figure>
              <div className="wd-why-copy">
                <span className="wd-kicker">Why it matters</span>
                <h2>Search visibility that supports real business growth.</h2>
                <p>
                  People look before they call. We make the site, the local listing, and the pages clear enough to be chosen.
                </p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Reach customers who are already searching
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Repair the technical base the pages sit on
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Support local and national visibility together
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Track what moved, and what to do next
                  </li>
                </ul>
                <a className="wd-btn" href="/contact">
                  Get Started{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-build" id="what-we-do">
          <div className="container">
            <div className="wd-offer">
              <div className="wd-offer-intro">
                <span className="wd-kicker on-dark">The work</span>
                <h2>A complete approach to being found.</h2>
                <p>
                  Technical fixes, local presence, content, and the reporting that shows whether it worked.
                </p>
              </div>
              <ol className="wd-offer-list">
                <li>
                  <span className="wd-offer-no">01</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-code"></i>
                  </span>
                  <div>
                    <h3>Technical and on-page</h3>
                    <p>
                      Structure, speed, and the on-page signals search engines use to read the site.
                    </p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">02</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-location-dot"></i>
                  </span>
                  <div>
                    <h3>Local visibility</h3>
                    <p>Listings, maps, and the local pages that match where the business operates.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">03</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-pen-nib"></i>
                  </span>
                  <div>
                    <h3>Content and keywords</h3>
                    <p>Pages written for the searches customers actually type.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">04</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-link"></i>
                  </span>
                  <div>
                    <h3>Authority and links</h3>
                    <p>References that help the right pages earn trust over time.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">05</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-chart-simple"></i>
                  </span>
                  <div>
                    <h3>Analytics and insight</h3>
                    <p>What was seen, what was clicked, and which page should change next.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">06</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-robot"></i>
                  </span>
                  <div>
                    <h3>Answers beyond the blue links</h3>
                    <p>
                      Content structured so it can be understood when search shows an answer, not only a list.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="wd-section wd-changing">
          <div className="container">
            <div className="wd-changing-layout">
              <figure className="wd-changing-card">
                <img src="/assets/images/hero/hm9-chart-01.webp" alt="Search and content performance on screen" />
                <figcaption>
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <p>Classic results, maps, and answer-style results now sit in the same journey.</p>
                </figcaption>
              </figure>
              <div className="wd-changing-copy">
                <span className="wd-kicker">What is changing</span>
                <h2>Search is evolving. Stay ready for what's next.</h2>
                <p>
                  Classic results, maps, and answer-style results now sit in the same journey. The work has to cover all three.
                </p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    {" "}Search engines. The pages and technical base behind a normal result.
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-map"></i>
                    {" "}Local maps. The listing and local pages people check before they visit.
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-comment-dots"></i>
                    {" "}AI answers. Clear pages that can be quoted when a search summarizes.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-platforms">
          <div className="container">
            <div className="wd-platform">
              <div className="wd-platform-copy">
                <span className="wd-kicker">
                  <i className="fa-solid fa-layer-group"></i>
                  {" "}Where we start
                </span>
                <h2>
                  The right starting point for{" "}
                  <span>your website.</span>
                </h2>
                <h2 className="wd-platform-aside">Know exactly what's included</h2>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Technical and on-page review
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Keyword and competitor look
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Local listing check
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Content plan for the priority pages
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Monthly reporting
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The next actions, written in plain language
                  </li>
                </ul>
              </div>
              <div className="wd-platform-grid">
                <article>
                  <span className="wd-platform-mark">
                    <i className="fa-solid fa-clipboard-check"></i>
                  </span>
                  <div>
                    <strong>Audit</strong>
                    {" "}
                    <span>What is blocking the pages you already have.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Audit">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <span className="wd-platform-mark">
                    <i className="fa-solid fa-route"></i>
                  </span>
                  <div>
                    <strong>Strategy</strong>
                    {" "}
                    <span>The searches and pages worth the next quarter.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Strategy">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <span className="wd-platform-mark">
                    <i className="fa-solid fa-wrench"></i>
                  </span>
                  <div>
                    <strong>First fixes</strong>
                    {" "}
                    <span>Technical and on-page work that can ship now.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="First fixes">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <span className="wd-platform-mark">
                    <i className="fa-solid fa-rotate"></i>
                  </span>
                  <div>
                    <strong>Ongoing</strong>
                    {" "}
                    <span>Content, local updates, and a monthly read of the numbers.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Ongoing">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-approach wd-approach-bleed wd-approach-neo">
          <div className="wd-approach-neo-wave wd-approach-neo-wave-top" aria-hidden="true"></div>
          <div className="wd-approach-neo-wave wd-approach-neo-wave-bottom" aria-hidden="true"></div>
          <div className="container">
            <div className="wd-approach-panel">
              <div className="wd-approach-intro">
                <span className="wd-approach-badge">
                  <i className="fa-solid fa-bolt"></i>
                  {" "}Our Approach
                </span>
                <h2>
                  A clear path from discovery to{" "}
                  <span>improvement.</span>
                </h2>
                <p>
                  Each step ends with something the team can use: a finding, a plan, a change, or a measure.
                </p>
              </div>
              <ol className="wd-steps">
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </span>
                    {" "}
                    <span className="wd-no">01</span>
                  </div>
                  <h3>Discover</h3>
                  <p>Audit the site, the listings, and the searches that already send demand.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-map"></i>
                    </span>
                    {" "}
                    <span className="wd-no">02</span>
                  </div>
                  <h3>Plan</h3>
                  <p>Choose the pages, the local fixes, and the order of work.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-code"></i>
                    </span>
                    {" "}
                    <span className="wd-no">03</span>
                  </div>
                  <h3>Implement</h3>
                  <p>Ship the technical, content, and listing changes.</p>
                </li>
                {" "}
                <li className="is-active">
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-chart-line"></i>
                    </span>
                    {" "}
                    <span className="wd-no">04</span>
                  </div>
                  <h3>Measure</h3>
                  <p>Read what moved and decide the next set of pages.</p>
                </li>
              </ol>
              <div className="wd-approach-cta">
                <a className="wd-btn" href="/contact">
                  Get Started{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section">
          <div className="container">
            <div className="wd-why-grid">
              <div className="wd-why-copy">
                <span className="wd-kicker">Reporting</span>
                <h2>Clear reporting. Practical next steps.</h2>
                <p>
                  Each report says what changed, why it matters, and what we will do next. No chart without a decision attached.
                </p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Visibility and the queries that moved
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Pages that gained or lost attention
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Local listing health
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The next actions for the coming month
                  </li>
                </ul>
                <ul className="wd-topics" style={{ justifyContent: "flex-start", marginTop: "22px" }}>
                  <li>Search visibility</li>
                  {" "}
                  <li>Local profile</li>
                </ul>
              </div>
              <figure className="wd-figure">
                <img src="/assets/images/hero/hm9-chart-02.webp" alt="A monthly search performance view" />
                <figcaption>
                  <i className="fa-solid fa-chart-line"></i>
                  <p>Search performance, this month.</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="wd-section wd-faq">
          <div className="container">
            <div className="wd-faq-layout">
              <div className="wd-faq-copy">
                <span className="wd-kicker">Questions</span>
                <h2>
                  Your SEO questions,{" "}
                  <span>answered.</span>
                </h2>
                <p>Find clear answers to the most common questions about our SEO process.</p>
                <a className="wd-faq-btn" href="/contact">
                  Contact Us{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="wd-faq-list">
                <details className="is-open">
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-calendar"></i>
                    </span>
                    {" "}
                    <span>How long does SEO take?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Technical fixes can show sooner. Rankings and steady traffic take longer, and we report the movement each month rather than promise a date.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-desktop"></i>
                    </span>
                    {" "}
                    <span>Do you only work on new websites?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        No. Most of the work starts with the site and the listings you already have, then improves the pages that should be earning the search.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-chart-line"></i>
                    </span>
                    {" "}
                    <span>Will you guarantee a ranking?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        No. Search is not a placement you can buy. We commit to the work, the measurement, and a clear next step.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-clipboard-list"></i>
                    </span>
                    {" "}
                    <span>What do we need to provide?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Access to the site, the analytics, and someone who can confirm what the business should be found for.
                      </p>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
