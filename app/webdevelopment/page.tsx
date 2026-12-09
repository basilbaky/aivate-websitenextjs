import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "Website Design & Development Company",
  description:
    "Custom website design and development by Aivate Technologies: fast, SEO-ready business websites and e-commerce stores on WordPress, Shopify, Webflow and Next.js.",
  path: "/webdevelopment",
  keywords: ["website design company","web development services","e-commerce website development","Shopify developer","WordPress development"],
});

export default function WebdevelopmentPage() {
  return (
    <SiteShell styles={["/assets/css/webdevelopment.css?v=connectedbgonly1"]} scriptsAfter={["/assets/js/pages/webdevelopment.js"]}>
      <main className="wd">
        <section className="wd-hero">
          <div className="wd-hero-dark wd-hero-shot">
            <figure className="wd-banner wd-banner-art">
              <img src="/assets/images/hero/wd-section-banner.jpg?v=4" alt="" />
            </figure>
            <div className="wd-banner-copy">
              <p className="wd-pill">
                <i className="fa-solid fa-code"></i>
                {" "}Web Development
              </p>
              <h1>
                Your website should do more.{" "}
                <span>Make it work for your business.</span>
              </h1>
              <p>
                Aivate designs and builds websites that explain the offer, work on every screen, and stay easy to run after launch.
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
                  <i className="fa-solid fa-display"></i>
                  <div>
                    <strong>Every screen</strong>
                    {" "}
                    <span>Laid out for desktop, tablet, and phone.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-pen-nib"></i>
                  <div>
                    <strong>Your brand</strong>
                    {" "}
                    <span>Design that matches how the business speaks.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-bolt"></i>
                  <div>
                    <strong>Ready to use</strong>
                    {" "}
                    <span>A site the team can update after launch.</span>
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
                <i className="fa-solid fa-palette"></i>
                {" "}
                <strong>Designed for your brand</strong>
                {" "}
                <span>Look and structure that fit the business, not a generic template.</span>
              </article>
              <article>
                <span className="wd-pledge-no">02</span>
                {" "}
                <i className="fa-solid fa-mobile-screen"></i>
                {" "}
                <strong>Built for every screen</strong>
                {" "}
                <span>Pages that stay clear on a phone and on a desk.</span>
              </article>
              <article>
                <span className="wd-pledge-no">03</span>
                {" "}
                <i className="fa-solid fa-magnifying-glass"></i>
                {" "}
                <strong>Ready for discovery</strong>
                {" "}
                <span>Structure and speed that give search a clean page to read.</span>
              </article>
              <article>
                <span className="wd-pledge-no">04</span>
                {" "}
                <i className="fa-solid fa-sliders"></i>
                {" "}
                <strong>Easy to manage</strong>
                {" "}
                <span>Content the team can change without a rebuild.</span>
              </article>
            </div>
            <ul className="wd-pledge-topics">
              <li>Business websites</li>
              {" "}
              <li>E-commerce</li>
              {" "}
              <li>WordPress</li>
              {" "}
              <li>Custom development</li>
            </ul>
          </div>
        </section>
        <section className="wd-section wd-section-tight wd-matters">
          <div className="container">
            <div className="wd-matters-layout">
              <figure className="wd-matters-photo">
                <img src="/assets/images/hm1-img02.webp" alt="Planning a website with the team" />
                <figcaption>
                  <i className="fa-solid fa-display"></i>
                  <p>Design, content, and the system behind the page, planned together.</p>
                </figcaption>
              </figure>
              <div className="wd-matters-copy">
                <span className="wd-kicker">Why it matters</span>
                <h2>A better experience for your customers. A stronger foundation for your business.</h2>
                <p>
                  The site is often the first conversation. We build it so that conversation is clear, fast, and easy to keep current.
                </p>
                <ul className="wd-matters-points">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A clear first impression
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A path from the page to an enquiry or a purchase
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Content the team can manage
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A base that can grow with the business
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
        <section className="wd-section wd-build">
          <div className="container">
            <div className="wd-offer">
              <div className="wd-offer-intro">
                <span className="wd-kicker on-dark">What we build</span>
                <h2>Everything your website needs. Built around your goals.</h2>
                <p>
                  From a business site to a store or a custom platform, shaped around how you actually work.
                </p>
              </div>
              <ol className="wd-offer-list">
                <li>
                  <span className="wd-offer-no">01</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-pen-ruler"></i>
                  </span>
                  <div>
                    <h3>Custom website design</h3>
                    <p>Layout, type, and pages designed around the offer.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">02</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-mobile-screen"></i>
                  </span>
                  <div>
                    <h3>Responsive UI</h3>
                    <p>Interfaces that stay readable and usable on every screen.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">03</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-table-columns"></i>
                  </span>
                  <div>
                    <h3>CMS websites</h3>
                    <p>A site the team can update without calling a developer for every line.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">04</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-cart-shopping"></i>
                  </span>
                  <div>
                    <h3>E-commerce</h3>
                    <p>Product pages, checkout, and the path from browse to order.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">05</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-code"></i>
                  </span>
                  <div>
                    <h3>Custom web development</h3>
                    <p>Features the business needs when a template is not enough.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">06</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-life-ring"></i>
                  </span>
                  <div>
                    <h3>Care after launch</h3>
                    <p>Updates, fixes, and a site that stays current.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="wd-section">
          <div className="container">
            <div className="wd-head">
              <div>
                <span className="wd-kicker">Who it is for</span>
                <h2>Different businesses. Thoughtfully designed experiences.</h2>
              </div>
              <p>The same craft, shaped to the way each business meets its customers.</p>
            </div>
            <div className="wd-trades">
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery2.webp" alt="Hospitality team planning service" />
                  <div>
                    <i className="fa-solid fa-utensils"></i>
                    {" "}
                    <strong>Hospitality</strong>
                  </div>
                </div>
                <ul className="wd-points">
                  <li>Menus, rooms, and bookings</li>
                  {" "}
                  <li>A clear path to reserve</li>
                  {" "}
                  <li>Pages that work on a phone</li>
                </ul>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/hm1-img02.webp" alt="Retail and commerce planning" />
                  <div>
                    <i className="fa-solid fa-bag-shopping"></i>
                    {" "}
                    <strong>Retail and commerce</strong>
                  </div>
                </div>
                <ul className="wd-points">
                  <li>Product stories and catalogues</li>
                  {" "}
                  <li>Checkout that is easy to follow</li>
                  {" "}
                  <li>Content the shop can update</li>
                </ul>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery1.webp" alt="Professional services meeting" />
                  <div>
                    <i className="fa-solid fa-briefcase"></i>
                    {" "}
                    <strong>Professional services</strong>
                  </div>
                </div>
                <ul className="wd-points">
                  <li>Services explained plainly</li>
                  {" "}
                  <li>Proof and case stories</li>
                  {" "}
                  <li>A simple way to enquire</li>
                </ul>
              </article>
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
                  A Proven Process to Turn Ideas into{" "}
                  <span>AI Products</span>
                </h2>
                <p>
                  A clear, structured journey from concept to launch, powered by modern AI and human expertise.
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
                  <p>Understand the audience, opportunity, and what the product needs.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-layer-group"></i>
                    </span>
                    {" "}
                    <span className="wd-no">02</span>
                  </div>
                  <h3>Plan</h3>
                  <p>Structure the content, features, and build order.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-paintbrush"></i>
                    </span>
                    {" "}
                    <span className="wd-no">03</span>
                  </div>
                  <h3>Design</h3>
                  <p>Create a modern, user-focused look and smooth experience.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-code"></i>
                    </span>
                    {" "}
                    <span className="wd-no">04</span>
                  </div>
                  <h3>Develop</h3>
                  <p>Build the pages, system, and key features you need.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-shield-halved"></i>
                    </span>
                    {" "}
                    <span className="wd-no">05</span>
                  </div>
                  <h3>Test</h3>
                  <p>Check performance, usability, and end-to-end flows.</p>
                </li>
                {" "}
                <li className="is-active">
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-rocket"></i>
                    </span>
                    {" "}
                    <span className="wd-no">06</span>
                  </div>
                  <h3>{"Launch & Support"}</h3>
                  <p>Go live, hand over, and keep it running smoothly.</p>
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
        <section className="wd-section wd-platforms">
          <div className="container">
            <div className="wd-platform">
              <div className="wd-platform-copy">
                <span className="wd-kicker">
                  <i className="fa-solid fa-layer-group"></i>
                  {" "}Platforms
                </span>
                <h2>
                  The right platform for your{" "}
                  <span>next step.</span>
                </h2>
                <p>Chosen for how the team will run the site, not for the name on the logo.</p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Match your workflow
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Support your business goals
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Scale as you grow
                  </li>
                </ul>
                <div className="wd-platform-actions">
                  <a className="wd-btn" href="/contact">
                    Compare Platforms{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="wd-btn wd-btn-line" href="/contact">
                    <i className="fa-solid fa-play"></i>
                    {" "}How to Choose
                  </a>
                </div>
              </div>
              <div className="wd-platform-grid">
                <article className="is-featured">
                  <span className="wd-platform-badge">Popular</span>
                  {" "}
                  <span className="wd-platform-mark wd-mark-wp">
                    <i className="fa-brands fa-wordpress"></i>
                  </span>
                  <div>
                    <strong>WordPress</strong>
                    {" "}
                    <span>A familiar base for business sites the team can edit.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="WordPress">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <span className="wd-platform-mark wd-mark-woo">Woo</span>
                  <div>
                    <strong>WooCommerce</strong>
                    {" "}
                    <span>A store on WordPress when the catalogue and the site should live together.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="WooCommerce">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <span className="wd-platform-mark wd-mark-shop">
                    <i className="fa-brands fa-shopify"></i>
                  </span>
                  <div>
                    <strong>Shopify</strong>
                    {" "}
                    <span>Commerce when the shop is the centre of the business.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Shopify">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <span className="wd-platform-mark wd-mark-code">
                    <i className="fa-solid fa-code"></i>
                  </span>
                  <div>
                    <strong>Custom</strong>
                    {" "}
                    <span>A build when the workflow does not fit a standard platform.</span>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Custom">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-linkup wd-linkup-orbit" data-orbit-section="">
          <div className="wd-linkup-inner">
            <div className="wd-linkup-orbit-layout">
              <div className="wd-linkup-copy">
                <span className="wd-linkup-pill">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2z"></path>
                    <path d="M18.5 13.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1z"></path>
                  </svg>
                  {" "}Connected
                </span>
                <h2>
                  Connect your
                  <br />
                  website to
                  <br />
                  <span>what comes next.</span>
                </h2>
                <p>
                  The site is stronger when search, content, and the rest of the marketing sit on the same pages.
                </p>
                <div className="wd-linkup-actions">
                  <a className="wd-btn" href="/contact">
                    Get Started{" "}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14"></path>
                      <path d="m13 6 6 6-6 6"></path>
                    </svg>
                  </a>
                  {" "}
                  <a className="wd-btn wd-btn-line" href="/contact">
                    <span className="wd-play">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M9 7.5v9l8-4.5-8-4.5z"></path>
                      </svg>
                    </span>
                    {" "}See how it works
                  </a>
                </div>
              </div>
              <div className="wd-orbit-stage wd-orbit-stage-visual">
                <div className="wd-orbit-visual-wrap">
                  <img className="wd-orbit-visual" src="/assets/images/service/connected-orbit-base.png?v=nocards1" alt="" width="819" height="545" aria-hidden="true" />
                  <article className="wd-orbit-card wd-orbit-search is-active" data-orbit="0">
                    <span className="wd-orbit-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="6.5"></circle>
                        <path d="m16 16 4 4"></path>
                      </svg>
                    </span>
                    <div>
                      <h3>Search visibility</h3>
                      <p>Pages structured so the site can be found.</p>
                    </div>
                  </article>
                  <article className="wd-orbit-card wd-orbit-brand" data-orbit="1">
                    <span className="wd-orbit-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9"></path>
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
                      </svg>
                    </span>
                    <div>
                      <h3>Content and brand</h3>
                      <p>Words and design that sound like the business.</p>
                    </div>
                  </article>
                  <article className="wd-orbit-card wd-orbit-market" data-orbit="2">
                    <span className="wd-orbit-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="18" cy="5" r="2.5"></circle>
                        <circle cx="6" cy="12" r="2.5"></circle>
                        <circle cx="18" cy="19" r="2.5"></circle>
                        <path d="m8.2 10.7 7.6-4.4"></path>
                        <path d="m8.2 13.3 7.6 4.4"></path>
                      </svg>
                    </span>
                    <div>
                      <h3>Digital marketing</h3>
                      <p>A site that can carry campaigns after it launches.</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
            <div className="wd-orbit-bar wd-orbit-bar-chevron" data-active="0" role="tablist" aria-label="Connected services">
              <div className="wd-orbit-chevron-track">
                <button type="button" className="wd-orbit-step is-active" role="tab" aria-selected="true" data-orbit="0">
                  <span className="wd-orbit-step-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <circle cx="11" cy="11" r="6.5"></circle>
                      <path d="m16 16 4 4"></path>
                    </svg>
                  </span>
                  {" "}
                  <span className="wd-orbit-step-label">Search visibility</span>
                  {" "}
                  <span className="wd-orbit-node is-current" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5L20 7"></path>
                    </svg>
                  </span>
                </button>
                {" "}
                <button type="button" className="wd-orbit-step" role="tab" aria-selected="false" data-orbit="1">
                  <span className="wd-orbit-step-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9"></path>
                      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
                    </svg>
                  </span>
                  {" "}
                  <span className="wd-orbit-step-label">Content and brand</span>
                  {" "}
                  <span className="wd-orbit-node" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5L20 7"></path>
                    </svg>
                  </span>
                </button>
                {" "}
                <button type="button" className="wd-orbit-step" role="tab" aria-selected="false" data-orbit="2">
                  <span className="wd-orbit-step-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="2.5"></circle>
                      <circle cx="6" cy="12" r="2.5"></circle>
                      <circle cx="18" cy="19" r="2.5"></circle>
                      <path d="m8.2 10.7 7.6-4.4"></path>
                      <path d="m8.2 13.3 7.6 4.4"></path>
                    </svg>
                  </span>
                  {" "}
                  <span className="wd-orbit-step-label">Digital marketing</span>
                  {" "}
                  <span className="wd-orbit-node" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5L20 7"></path>
                    </svg>
                  </span>
                </button>
              </div>
              <div className="wd-orbit-slider" aria-hidden="true">
                <span className="wd-orbit-slider-track">
                  <span className="wd-orbit-slider-fill"></span>
                  {" "}
                  <span className="wd-orbit-slider-thumb"></span>
                </span>
              </div>
              <span className="wd-orbit-seg" data-seg="0" hidden>
                <span className="wd-orbit-seg-fill"></span>
              </span>
              {" "}
              <span className="wd-orbit-seg" data-seg="1" hidden>
                <span className="wd-orbit-seg-fill"></span>
              </span>
            </div>
          </div>
        </section>
        <section className="wd-section wd-faq">
          <div className="container">
            <div className="wd-faq-layout">
              <div className="wd-faq-copy">
                <span className="wd-kicker">Questions</span>
                <h2>
                  Your web development questions,{" "}
                  <span>answered.</span>
                </h2>
                <p>
                  Find clear answers to the most common questions about our web development process.
                </p>
                <a className="wd-faq-btn" href="/contact">
                  Contact Us{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="wd-faq-list">
                <details className="is-open">
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-layer-group"></i>
                    </span>
                    {" "}
                    <span>How much does a website cost?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        It depends on the number of pages, whether you sell online, and how custom the features are. We scope that before the build starts.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-calendar"></i>
                    </span>
                    {" "}
                    <span>How long will the project take?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        A focused business site is shorter than a store or a custom platform. You get a plan with stages before development begins.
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
                    <span>Can you redesign a site we already have?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Yes. Most projects start from the current site, keep what still works, and rebuild what does not.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-arrows-rotate"></i>
                    </span>
                    {" "}
                    <span>Will we be able to update it ourselves?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Yes, when the site is on a system built for that. We hand over how to change pages, not only the finished design.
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
