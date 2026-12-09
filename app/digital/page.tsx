import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "AI Solutions & Automation Services",
  description:
    "Aivate Technologies builds custom AI agents, chatbots and business process automation, with the data and systems integration that make AI work across your business.",
  path: "/digital",
  keywords: ["AI automation agency","AI solutions company","AI chatbot development","AI agents for business","business process automation","digital transformation services","AI adoption","systems integration"],
});

export default function DigitalPage() {
  return (
    <SiteShell styles={["/assets/css/webdevelopment.css?v=dxheroalign1"]}>
      <main className="wd">
        <section className="wd-hero">
          <div className="wd-hero-dark wd-hero-dx">
            <figure className="wd-banner wd-banner-art">
              <img src="/assets/images/hero/dx-hero-banner-new.jpg?v=1" alt="Analyst reviewing a digital transformation dashboard" />
            </figure>
            <div className="wd-banner-copy">
              <p className="wd-pill">
                <i className="fa-solid fa-circle"></i>
                {" "}Digital Transformation
              </p>
              <h1>
                Turn today's challenges into{" "}
                <span className="wd-dx-line">
                  tomorrow's{" "}
                  <span>growth.</span>
                </span>
              </h1>
              <p>
                Aivate helps teams replace slow processes and disconnected systems with platforms that ship, stay secure, and show a result.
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
                  <i className="fa-solid fa-users"></i>
                  <div>
                    <strong>People</strong>
                    {" "}
                    <span>Teams ready to use what we build.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-diagram-project"></i>
                  <div>
                    <strong>Process</strong>
                    {" "}
                    <span>Work redesigned, not just digitized.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-layer-group"></i>
                  <div>
                    <strong>Platforms</strong>
                    {" "}
                    <span>Cloud, data, and applications together.</span>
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
                <i className="fa-solid fa-share-nodes"></i>
                {" "}
                <strong>Strategy to execution</strong>
                {" "}
                <span>From the first workshop to a system in daily use.</span>
              </article>
              <article>
                <span className="wd-pledge-no">02</span>
                {" "}
                <i className="fa-solid fa-layer-group"></i>
                {" "}
                <strong>Platforms that fit</strong>
                {" "}
                <span>Cloud, data, and applications that work as one.</span>
              </article>
              <article>
                <span className="wd-pledge-no">03</span>
                {" "}
                <i className="fa-solid fa-chart-line"></i>
                {" "}
                <strong>Outcomes you can see</strong>
                {" "}
                <span>Speed, cost, and reliability you can measure.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="wd-logo-slider wd-dx-logos" aria-label="Platforms we work with">
          <div className="wd-logo-viewport">
            <div className="wd-logo-track">
              <div className="wd-logo-set">
                <img className="is-aws" src="/assets/images/amazon-web-services-logo-d111.png" alt="Amazon Web Services" />
                {" "}
                <img className="is-azure" src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="Microsoft Azure" />
                {" "}
                <img className="is-google" src="/assets/images/Google-Cloud-Symbol.png" alt="Google Cloud" />
                {" "}
                <img className="is-hubspot" src="/assets/images/HubSpot.webp" alt="HubSpot" />
                {" "}
                <img className="is-netsuite" src="/assets/images/NetSuite-logo-half-light.jpg" alt="NetSuite" />
                {" "}
                <img className="is-odoo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="Odoo" />
              </div>
              <div className="wd-logo-set" aria-hidden="true">
                <img className="is-aws" src="/assets/images/amazon-web-services-logo-d111.png" alt="" />
                {" "}
                <img className="is-azure" src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="" />
                {" "}
                <img className="is-google" src="/assets/images/Google-Cloud-Symbol.png" alt="" />
                {" "}
                <img className="is-hubspot" src="/assets/images/HubSpot.webp" alt="" />
                {" "}
                <img className="is-netsuite" src="/assets/images/NetSuite-logo-half-light.jpg" alt="" />
                {" "}
                <img className="is-odoo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-dx-start">
          <div className="container">
            <div className="wd-dx-start-layout">
              <figure className="wd-dx-start-photo">
                <img src="/assets/images/hero/service-healthcare-portrait.jpg" alt="Aivate team ready to start the next platform change" />
                <figcaption>
                  <i className="fa-solid fa-gears"></i>
                  <p>Platforms, data, and the way the team works, changed together.</p>
                </figcaption>
              </figure>
              <div className="wd-dx-start-copy">
                <span className="wd-kicker">Where to start</span>
                <h2>What's next for your business?</h2>
                <p>
                  Markets move faster than most operating models. We help you decide what to change, then build the platform that makes the change stick.
                </p>
                <ul className="wd-dx-start-points">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}See where work slows down
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Design the operating model around the outcome
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Build on cloud, data, and applications
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Keep a team on it after launch
                  </li>
                </ul>
                <ul className="wd-dx-start-stats">
                  <li>
                    <strong>6</strong>
                    <span>Offices</span>
                  </li>
                  {" "}
                  <li>
                    <strong>3</strong>
                    <span>Cloud platforms</span>
                  </li>
                  {" "}
                  <li>
                    <strong>24/7</strong>
                    <span>Support</span>
                  </li>
                  {" "}
                  <li>
                    <strong>1</strong>
                    <span>Team, end to end</span>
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
                  A proven path from vision to{" "}
                  <span>value.</span>
                </h2>
                <p>
                  Each step has an owner, a result, and a handoff. The same team stays from the first assessment through the run.
                </p>
              </div>
              <ol className="wd-steps">
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-clipboard-check"></i>
                    </span>
                    {" "}
                    <span className="wd-no">01</span>
                  </div>
                  <h3>Assess</h3>
                  <p>Find the friction, the risk, and the outcome worth building toward.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-pen-ruler"></i>
                    </span>
                    {" "}
                    <span className="wd-no">02</span>
                  </div>
                  <h3>Design</h3>
                  <p>Shape the operating model, the architecture, and the sequence.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-gears"></i>
                    </span>
                    {" "}
                    <span className="wd-no">03</span>
                  </div>
                  <h3>Implement</h3>
                  <p>Build and launch in releases the business can absorb.</p>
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
                  <h3>Optimize</h3>
                  <p>Measure what changed, then improve cost, speed, and reliability.</p>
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
        <section className="wd-section wd-build">
          <div className="container">
            <div className="wd-offer">
              <div className="wd-offer-intro">
                <span className="wd-kicker on-dark">What we deliver</span>
                <h2>End-to-end transformation. Engineered for outcomes.</h2>
                <p>
                  We connect the operating model, the platforms, and the team that has to live with the result.
                </p>
              </div>
              <ol className="wd-offer-list">
                <li>
                  <span className="wd-offer-no">01</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-sitemap"></i>
                  </span>
                  <div>
                    <h3>Business and operating model</h3>
                    <p>How decisions, roles, and work should run once the new platform is live.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">02</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-arrows-spin"></i>
                  </span>
                  <div>
                    <h3>Process transformation</h3>
                    <p>The steps people actually take, redesigned so the system can carry them.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">03</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-database"></i>
                  </span>
                  <div>
                    <h3>Data and AI</h3>
                    <p>Information that is usable, governed, and ready for the next product.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">04</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-window-restore"></i>
                  </span>
                  <div>
                    <h3>Applications and platforms</h3>
                    <p>The systems of record and the experiences teams and customers use.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">05</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-people-group"></i>
                  </span>
                  <div>
                    <h3>Change and adoption</h3>
                    <p>The handover, the training, and the habits that make the change last.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">06</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-headset"></i>
                  </span>
                  <div>
                    <h3>Managed run</h3>
                    <p>
                      Support, monitoring, and improvement after the program is no longer a project.
                    </p>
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
                <span className="wd-kicker">Industries</span>
                <h2>Real solutions for real industries.</h2>
              </div>
              <p>The same path, shaped to the way each business actually operates.</p>
            </div>
            <div className="wd-trades">
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery2.webp" alt="Manufacturing teams" />
                  <div>
                    <i className="fa-solid fa-gears"></i>
                    <strong>Manufacturing</strong>
                  </div>
                </div>
                <a className="wd-more" href="/project">
                  View projects{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/hm1-img02.webp" alt="Retail and commerce teams" />
                  <div>
                    <i className="fa-solid fa-bag-shopping"></i>
                    <strong>Retail and commerce</strong>
                  </div>
                </div>
                <a className="wd-more" href="/project">
                  View projects{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery1.webp" alt="Healthcare and regulated services" />
                  <div>
                    <i className="fa-solid fa-heart-pulse"></i>
                    <strong>Healthcare</strong>
                  </div>
                </div>
                <a className="wd-more" href="/project">
                  View projects{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
