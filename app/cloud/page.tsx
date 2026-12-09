import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "Cloud Solutions: AWS, Azure & Google Cloud",
  description:
    "Cloud strategy, migration and managed services on AWS, Microsoft Azure and Google Cloud from Aivate Technologies, with security, governance and cost control built in.",
  path: "/cloud",
  keywords: ["cloud migration services","AWS consulting","Azure services","Google Cloud partner","managed cloud services"],
});

export default function CloudPage() {
  return (
    <SiteShell styles={["/assets/css/webdevelopment.css?v=cloudglobalcolor1"]} scriptsAfter={["/assets/js/pages/cloud.js"]}>
      <main className="wd">
        <section className="wd-hero">
          <div className="wd-hero-dark wd-hero-cloud">
            <figure className="wd-banner wd-banner-art">
              <img src="/assets/images/hero/cloud-banner.jpg?v=2" alt="" />
            </figure>
            <div className="wd-banner-copy">
              <p className="wd-pill">
                <i className="fa-solid fa-cloud"></i>
                {" "}Cloud
              </p>
              <h1>
                Build what comes next.
                <br />
                Scale without friction.
                <br />
                Lead with{" "}
                <span>cloud.</span>
              </h1>
              <p>
                Aivate designs, migrates, and runs platforms on AWS, Azure, and Google Cloud, with security, cost control, and support across Dubai, Doha, London, Toronto, Kochi, and Bengaluru.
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
                    <strong>Flexible Infrastructure</strong>
                    {" "}
                    <span>Scale resources as you grow.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-shield-halved"></i>
                  <div>
                    <strong>Advanced Security</strong>
                    {" "}
                    <span>Keep your data safe and compliant.</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-diagram-project"></i>
                  <div>
                    <strong>Reliable Performance</strong>
                    {" "}
                    <span>Built for speed and stability.</span>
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
                <i className="fa-brands fa-aws"></i>
                {" "}
                <strong>AWS</strong>
                {" "}
                <span>Deploy, scale, and innovate on Amazon Web Services.</span>
              </article>
              <article>
                <span className="wd-pledge-no">02</span>
                {" "}
                <i className="fa-brands fa-microsoft"></i>
                {" "}
                <strong>Microsoft Azure</strong>
                {" "}
                <span>Build secure, flexible solutions with Azure.</span>
              </article>
              <article>
                <span className="wd-pledge-no">03</span>
                {" "}
                <i className="fa-brands fa-google"></i>
                {" "}
                <strong>Google Cloud</strong>
                {" "}
                <span>Run, analyze, and grow with Google Cloud.</span>
              </article>
              <article>
                <span className="wd-pledge-no">04</span>
                {" "}
                <i className="fa-solid fa-headset"></i>
                {" "}
                <strong>24/7 Support</strong>
                {" "}
                <span>Our team is here, anytime you need us.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="wd-logo-slider" aria-label="Platforms we work with">
          <div className="wd-logo-viewport">
            <div className="wd-logo-track">
              <div className="wd-logo-set">
                <img className="is-netsuite" src="/assets/images/NetSuite-logo-half-light.jpg" alt="NetSuite" />
                {" "}
                <img className="is-odoo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="Odoo" />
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
                <img className="is-netsuite" src="/assets/images/NetSuite-logo-half-light.jpg" alt="" />
                {" "}
                <img className="is-odoo" src="/assets/images/Odoo_logo_rgb.svg.png" alt="" />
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
        <section className="wd-section wd-cloud-why">
          <div className="container">
            <div className="wd-cloud-why-layout">
              <figure className="wd-cloud-why-photo">
                <img src="/assets/images/hero/hm7-img01.webp" alt="Aivate team planning a cloud program" />
                <figcaption>
                  <i className="fa-solid fa-cloud"></i>
                  <p>We start from the systems you already run and the outcome you need.</p>
                </figcaption>
              </figure>
              <div className="wd-cloud-why-copy">
                <span className="wd-kicker">Why Aivate</span>
                <h2>A cloud practice built around how you operate.</h2>
                <p>
                  We start from the systems you already run and the outcome you need, then shape the platform, the move, and the team that keeps it healthy.
                </p>
                <ul className="wd-cloud-why-points">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Strategy and architecture matched to the work.
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Migration with owners, a cutover, and a rollback.
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Security and compliance considered from day one.
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Cost you can see, assign, and reduce.
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Operations that continue after go-live.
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
                  {" "}How we work
                </span>
                <h2>
                  A structured path to a cloud you can{" "}
                  <span>run.</span>
                </h2>
                <p>
                  Three steps from the first workshop to a platform your team can own, with the same people throughout.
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
                  <p>Map systems, risk, and the result the move has to deliver.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-cloud-arrow-up"></i>
                    </span>
                    {" "}
                    <span className="wd-no">02</span>
                  </div>
                  <h3>Migrate</h3>
                  <p>Move and modernize with a controlled cutover your teams can follow.</p>
                </li>
                {" "}
                <li className="is-active">
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-gauge-high"></i>
                    </span>
                    {" "}
                    <span className="wd-no">03</span>
                  </div>
                  <h3>Optimize and run</h3>
                  <p>Secure the platform, tune the cost, and keep it healthy after launch.</p>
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
        <section className="wd-section wd-build is-flip">
          <div className="container">
            <div className="wd-offer">
              <div className="wd-offer-intro">
                <span className="wd-kicker on-dark">Capabilities</span>
                <h2>Everything required to build and run.</h2>
              </div>
              <ol className="wd-offer-list">
                <li>
                  <span className="wd-offer-no">01</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-sitemap"></i>
                  </span>
                  <div>
                    <h3>Cloud strategy and architecture</h3>
                    <p>Landing zones, network, and identity designed for the way the business works.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">02</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-cloud-arrow-up"></i>
                  </span>
                  <div>
                    <h3>Migration and modernization</h3>
                    <p>
                      Workloads moved with a sequence, a cutover plan, and room to improve what moves.
                    </p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">03</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-shield-halved"></i>
                  </span>
                  <div>
                    <h3>Managed cloud and security</h3>
                    <p>Monitoring, patching, and controls that stay in place after the project ends.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">04</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-chart-line"></i>
                  </span>
                  <div>
                    <h3>FinOps and cost governance</h3>
                    <p>Spend you can see, assign, and reduce without slowing delivery.</p>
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
                    <h3>DevOps and cloud native</h3>
                    <p>Pipelines, containers, and environments teams can ship from every week.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">06</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-brain"></i>
                  </span>
                  <div>
                    <h3>Data and AI on cloud</h3>
                    <p>Platforms that keep data usable, governed, and ready for the next product.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="wd-section wd-section-tight">
          <div className="container">
            <div className="wd-why-grid">
              <figure className="wd-figure">
                <img src="/assets/images/hm1-img01.webp" alt="Aivate team planning a cloud program" />
                <figcaption>
                  <i className="fa-solid fa-people-group"></i>
                  <p>The useful part of cloud work is what happens after the cutover.</p>
                </figcaption>
              </figure>
              <div className="wd-why-copy">
                <span className="wd-kicker">How we partner</span>
                <h2>More than a migration. A team that stays.</h2>
                <p>
                  The useful part of cloud work is what happens after the cutover. We stay close to the platform, the cost, and the people who run it.
                </p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Architecture that fits how you already work
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Security and compliance considered from day one
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A team that remains after go-live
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
        <section className="wd-section wd-platforms">
          <div className="container">
            <div className="wd-platform">
              <div className="wd-platform-copy">
                <span className="wd-kicker">
                  <i className="fa-solid fa-layer-group"></i>
                  {" "}Platforms
                </span>
                <h2>
                  Choose the cloud that{" "}
                  <span>fits the work.</span>
                </h2>
                <p>
                  We design on the platform the workload needs, and we can run more than one when that is the better fit.
                </p>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}One team across AWS, Azure, and Google Cloud
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A design based on the workload, not the logo
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Room to use more than one cloud
                  </li>
                </ul>
              </div>
              <div className="wd-platform-grid">
                <article>
                  <img className="wd-logo" src="/assets/images/amazon-web-services-logo-d111.png" alt="Amazon Web Services" />
                  <div>
                    <h3>Amazon Web Services</h3>
                    <p>Range, regions, and room to grow.</p>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Amazon Web Services">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <img className="wd-logo" src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="Microsoft Azure" />
                  <div>
                    <h3>Microsoft Azure</h3>
                    <p>Identity, Microsoft workloads, and hybrid estates.</p>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Microsoft Azure">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
                <article>
                  <img className="wd-logo" src="/assets/images/Google-Cloud-Symbol.png" alt="Google Cloud" />
                  <div>
                    <h3>Google Cloud</h3>
                    <p>Data, analytics, and a clean modern base.</p>
                  </div>
                  <a className="wd-platform-go" href="/contact" aria-label="Google Cloud">
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-global wd-global-reach" aria-label="Global presence">
          <div className="wd-global-glow" aria-hidden="true"></div>
          <div className="wd-global-waves" aria-hidden="true"></div>
          <div className="container">
            <div className="wd-global-panel">
              <div className="wd-global-top">
                <div className="wd-global-copy">
                  <span className="wd-global-badge">
                    <i className="fa-solid fa-globe"></i>
                    {" "}Global presence
                  </span>
                  <h2>
                    Close to the{" "}
                    <span className="wd-global-grad">work,</span>
                    <br />
                    <span className="wd-global-grad">wherever it runs.</span>
                  </h2>
                  <p>Local teams in six offices, on the three clouds the work actually uses.</p>
                </div>
                <div className="wd-global-globe">
                  <img src="/assets/images/hero/cloud-global-globe-hq.jpg?v=1" width="900" height="675" alt="Global network hubs in Canada, UAE, and India" />
                </div>
              </div>
              <div className="wd-global-metrics">
                <div className="wd-global-metrics-sheen" aria-hidden="true"></div>
                <ul className="wd-global-stats">
                  <li>
                    <span className="wd-global-stat-index">01</span>
                    {" "}
                    <span className="wd-global-stat-ico" aria-hidden="true">
                      <span className="wd-global-stat-ring"></span>
                      {" "}
                      <i className="fa-solid fa-building"></i>
                    </span>
                    <div className="wd-global-stat-copy">
                      <strong>
                        <span className="wd-count" data-count="6">0</span>
                      </strong>
                      {" "}
                      <span>Offices</span>
                    </div>
                  </li>
                  {" "}
                  <li>
                    <span className="wd-global-stat-index">02</span>
                    {" "}
                    <span className="wd-global-stat-ico" aria-hidden="true">
                      <span className="wd-global-stat-ring"></span>
                      {" "}
                      <i className="fa-solid fa-cloud"></i>
                    </span>
                    <div className="wd-global-stat-copy">
                      <strong>
                        <span className="wd-count" data-count="3">0</span>
                      </strong>
                      {" "}
                      <span>Cloud platforms</span>
                    </div>
                  </li>
                  {" "}
                  <li>
                    <span className="wd-global-stat-index">03</span>
                    {" "}
                    <span className="wd-global-stat-ico" aria-hidden="true">
                      <span className="wd-global-stat-ring"></span>
                      {" "}
                      <i className="fa-solid fa-headset"></i>
                    </span>
                    <div className="wd-global-stat-copy">
                      <strong>
                        <span className="wd-count" data-count="24">0</span>
                        /7
                      </strong>
                      {" "}
                      <span>Monitoring and support</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section">
          <div className="container">
            <div className="wd-head">
              <div>
                <span className="wd-kicker">Industries</span>
                <h2>Cloud work across the businesses we serve.</h2>
              </div>
            </div>
            <div className="wd-trades">
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery2.webp" alt="Operations and production teams" />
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
                  <img src="/assets/images/hm1-img02.webp" alt="Retail and customer platforms" />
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
                  <img src="/assets/images/startgery1.webp" alt="Financial and regulated services" />
                  <div>
                    <i className="fa-solid fa-building-columns"></i>
                    <strong>Financial services</strong>
                  </div>
                </div>
                <a className="wd-more" href="/project">
                  View projects{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/hero/service-healthcare-portrait.jpg" alt="Healthcare and care teams" />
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
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/startgery.webp" alt="Professional services teams" />
                  <div>
                    <i className="fa-solid fa-briefcase"></i>
                    <strong>Professional services</strong>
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
