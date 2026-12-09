import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "ERP Implementation: Odoo & NetSuite",
  description:
    "ERP selection, implementation, data migration and support with Odoo and NetSuite from Aivate Technologies, for finance, inventory, sales and operations in one system.",
  path: "/erp",
  keywords: ["ERP implementation","Odoo implementation partner","NetSuite implementation","ERP consulting"],
});

export default function ErpPage() {
  return (
    <SiteShell styles={["/assets/css/webdevelopment.css?v=erpherobanner2"]}>
      <main className="wd">
        <section className="wd-hero">
          <div className="wd-hero-dark wd-hero-erp">
            <figure className="wd-banner wd-banner-art">
              <img src="/assets/images/hero/erp-hero-banner.jpg?v=1" alt="ERP dashboard on a laptop" />
            </figure>
            <div className="wd-banner-copy">
              <p className="wd-pill">
                <i className="fa-solid fa-database"></i>
                {" "}ERP
              </p>
              <h1>
                Your ERP runs the present. We make it{" "}
                <span className="wd-erp-line">
                  ready for{" "}
                  <span>what's next.</span>
                </span>
              </h1>
              <p>
                Aivate selects, implements, and runs ERP so finance, operations, and the teams around them work from one system.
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
                  <i className="fa-solid fa-gears"></i>
                  <div>
                    <strong>Fit the work</strong>
                    {" "}
                    <span>Processes shaped to how you operate.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-database"></i>
                  <div>
                    <strong>One set of data</strong>
                    {" "}
                    <span>Finance and operations on the same record.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-headset"></i>
                  <div>
                    <strong>Support after go-live</strong>
                    {" "}
                    <span>A team that stays once the system is live.</span>
                  </div>
                </article>
              </div>
            </div>
          </div>
          <div className="container wd-hero-foot">
            <div className="wd-promises">
              <article>
                <i className="fa-solid fa-compass"></i>
                {" "}
                <strong>Select with a reason</strong>
                {" "}
                <span>The platform chosen for the work, not the logo.</span>
              </article>
              <article>
                <i className="fa-solid fa-sitemap"></i>
                {" "}
                <strong>Built around your process</strong>
                {" "}
                <span>Configuration that matches how orders, stock, and finance move.</span>
              </article>
              <article>
                <i className="fa-solid fa-plug"></i>
                {" "}
                <strong>Connected to the rest</strong>
                {" "}
                <span>Data and applications that meet the ERP instead of sitting beside it.</span>
              </article>
              <article>
                <i className="fa-solid fa-shield-halved"></i>
                {" "}
                <strong>Run with control</strong>
                {" "}
                <span>Access, reporting, and support after the project ends.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="wd-logo-slider wd-erp-logos" aria-label="Platforms we work with">
          <div className="wd-logo-viewport">
            <div className="wd-logo-track">
              <div className="wd-logo-set">
                <img className="is-odoo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="Odoo" />
                {" "}
                <img className="is-netsuite" src="/assets/images/NetSuite-logo-half-light.jpg" alt="NetSuite" />
                {" "}
                <img className="is-aws" src="/assets/images/amazon-web-services-logo-d111.png" alt="Amazon Web Services" />
                {" "}
                <img className="is-azure" src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="Microsoft Azure" />
                {" "}
                <img className="is-google" src="/assets/images/Google-Cloud-Symbol.png" alt="Google Cloud" />
                {" "}
                <img className="is-hubspot" src="/assets/images/HubSpot.webp" alt="HubSpot" />
              </div>
              <div className="wd-logo-set" aria-hidden="true">
                <img className="is-odoo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="" />
                {" "}
                <img className="is-netsuite" src="/assets/images/NetSuite-logo-half-light.jpg" alt="" />
                {" "}
                <img className="is-aws" src="/assets/images/amazon-web-services-logo-d111.png" alt="" />
                {" "}
                <img className="is-azure" src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="" />
                {" "}
                <img className="is-google" src="/assets/images/Google-Cloud-Symbol.png" alt="" />
                {" "}
                <img className="is-hubspot" src="/assets/images/HubSpot.webp" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section">
          <div className="container">
            <div className="wd-why-grid">
              <figure className="wd-figure">
                <img src="/assets/images/hm1-img01.webp" alt="ERP planning session with the Aivate team" />
                <figcaption>
                  <i className="fa-solid fa-chart-column"></i>
                  <p>One operating picture for the teams who run the business every day.</p>
                </figcaption>
              </figure>
              <div className="wd-why-copy">
                <span className="wd-kicker">How we partner</span>
                <h2>An ERP partner for real business outcomes.</h2>
                <p>
                  We stay with the implementation from the first process map through the month the system has to carry the business.
                </p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A scope tied to the outcome, not a feature list
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Finance, inventory, and operations designed together
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Data moved with a cutover plan
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Training and support that continue after go-live
                  </li>
                </ul>
                <ul className="wd-metrics">
                  <li>
                    <strong>6</strong>
                    <span>Offices</span>
                  </li>
                  {" "}
                  <li>
                    <strong>24/7</strong>
                    <span>Support</span>
                  </li>
                  {" "}
                  <li>
                    <strong>1</strong>
                    <span>System of record</span>
                  </li>
                  {" "}
                  <li>
                    <strong>2</strong>
                    <span>ERP platforms we implement</span>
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
        <section className="wd-section wd-build is-flip">
          <div className="container">
            <div className="wd-offer">
              <div className="wd-offer-intro">
                <span className="wd-kicker on-dark">The lifecycle</span>
                <h2>A complete approach across the ERP lifecycle.</h2>
                <p>
                  From the decision to run a system, through the build, to the team that keeps it healthy.
                </p>
              </div>
              <ol className="wd-offer-list">
                <li>
                  <span className="wd-offer-no">01</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-compass"></i>
                  </span>
                  <div>
                    <h3>Strategy and selection</h3>
                    <p>The fit, the scope, and the result the ERP has to deliver.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">02</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-screwdriver-wrench"></i>
                  </span>
                  <div>
                    <h3>Implementation</h3>
                    <p>Configuration, data, and a go-live the business can absorb.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">03</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-plug"></i>
                  </span>
                  <div>
                    <h3>Integration and data</h3>
                    <p>The other systems and the records that have to meet the ERP.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">04</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-arrows-spin"></i>
                  </span>
                  <div>
                    <h3>Process optimization</h3>
                    <p>The way orders, stock, and finance should move once the system is live.</p>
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
                    <h3>Training and adoption</h3>
                    <p>The handover so the people who use it can run it without the project team.</p>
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
                    <h3>Managed support</h3>
                    <p>Monitoring, fixes, and improvement after the implementation closes.</p>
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
                <h2>Built for your industry. Designed for your reality.</h2>
              </div>
              <p>The same discipline, shaped to the way each operation actually runs.</p>
            </div>
            <div className="wd-trades">
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery2.webp" alt="Manufacturing operations" />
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
                  <img src="/assets/images/hero/service-healthcare-portrait.jpg" alt="Healthcare and regulated services" />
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
                  A disciplined path from where you are to where you need to{" "}
                  <span>be.</span>
                </h2>
                <p>
                  Each step has an owner and a result. The same people stay from assessment through the run.
                </p>
              </div>
              <ol className="wd-steps">
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-clipboard-list"></i>
                    </span>
                    {" "}
                    <span className="wd-no">01</span>
                  </div>
                  <h3>Assess</h3>
                  <p>Map the processes, the data, and the gaps the current system cannot close.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-sitemap"></i>
                    </span>
                    {" "}
                    <span className="wd-no">02</span>
                  </div>
                  <h3>Design</h3>
                  <p>Set the operating model, the configuration, and the sequence of the build.</p>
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
                  <p>Configure, migrate, and go live in a window the business can hold.</p>
                </li>
                {" "}
                <li className="is-active">
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-sliders"></i>
                    </span>
                    {" "}
                    <span className="wd-no">04</span>
                  </div>
                  <h3>Optimize</h3>
                  <p>Tune reporting, cost, and the way teams use the system after launch.</p>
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
                  We work with the{" "}
                  <span>ERP platforms</span>
                  {" "}the business can run.
                </h2>
                <p>
                  Odoo and NetSuite, implemented and supported by the same team that designs the process around them.
                </p>
              </div>
              <div className="wd-platform-grid">
                <article>
                  <img className="wd-logo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="Odoo" />
                  <div>
                    <h3>Odoo</h3>
                    <p>One suite for operations, finance, and the apps around them.</p>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Odoo">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <img className="wd-logo" src="/assets/images/NetSuite-logo-half-light.jpg" alt="NetSuite" />
                  <div>
                    <h3>NetSuite</h3>
                    <p>Finance and operations for teams that need one cloud system of record.</p>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="NetSuite">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
