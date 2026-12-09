import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="search-popup">
        <button className="close-search style-1">
          <i className="fa fa-times"></i>
        </button>
        {" "}
        <button className="close-search">
          <i className="fas fa-arrow-up"></i>
        </button>
        <form method="post" action="#">
          <div className="form-group">
            <input id="search1" type="search" name="search-field" defaultValue="" placeholder="Search..." required />
            {" "}
            <button type="submit">
              <i className="fa fa-search"></i>
            </button>
          </div>
        </form>
      </div>
      <section className="cn-banner">
        <div className="cn-banner-frame">
          <div className="cn-banner-copy">
            <h1>
              At Aivate Technologies, we believe technology should create real opportunities, empower people and make businesses stronger.
            </h1>
            <div className="cn-banner-stats">
              <div>
                <strong>2000+</strong>
                {" "}
                <span>Projects Delivered</span>
              </div>
              <div>
                <strong>100+</strong>
                {" "}
                <span>Cloud Certifications</span>
              </div>
              <div>
                <strong>50+</strong>
                {" "}
                <span>Certified Professionals</span>
              </div>
            </div>
          </div>
          <aside className="cn-banner-brand">
            <svg className="cn-banner-mark" viewBox="0 0 128 78" aria-hidden="true">
              <path d="M46 66h48c14.4 0 26-11.2 26-25.2 0-12.2-8.6-22.4-20.2-24.6C95.2 8.2 86.2 2 75.4 2 61.6 2 50.2 12.2 48.2 25.4 35.2 26.6 25 37.4 25 50.4 25 59 32 66 46 66z" fill="#fff"></path>
              <path d="M58 40.5l8.2 8.4 16.6-18.2" fill="none" stroke="#0cb0ee" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            {" "}
            <strong>Aivate Technologies</strong>
            {" "}
            <small>BUILD AUTOMATE SCALE</small>
          </aside>
        </div>
      </section>
      <section className="about-model">
        <div className="container">
          <div className="about-model-know">
            <div className="about-model-copy">
              <span className="about-model-pill">
                <i className="fa-solid fa-circle-check"></i>
                {" "}Get to Know Us
              </span>
              <h2>Empowering your business with cloud, AI, and solutions that ship in weeks.</h2>
              <p>
                Aivate Technologies is the partner behind those platforms. We design sovereign cloud foundations and intelligent products so teams move from idea to production with security, governance, and local support built in.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="about-do">
        <svg className="about-do-orbit" viewBox="0 0 420 280" aria-hidden="true">
          <ellipse cx="250" cy="70" rx="150" ry="58" fill="none" stroke="#0cb0ee" strokeWidth="1.2" opacity="0.45"></ellipse>
          <ellipse cx="250" cy="70" rx="110" ry="40" fill="none" stroke="#0cb0ee" strokeWidth="1" strokeDasharray="5 6" opacity="0.55"></ellipse>
          <circle cx="250" cy="70" r="34" fill="none" stroke="#1053f3" strokeWidth="10" opacity="0.9"></circle>
          <circle cx="250" cy="70" r="18" fill="#0cb0ee"></circle>
          <circle cx="392" cy="48" r="5" fill="#0cb0ee"></circle>
          <circle cx="118" cy="96" r="4" fill="#1053f3"></circle>
          <circle cx="330" cy="108" r="3" fill="#fff"></circle>
        </svg>
        <div className="container">
          <span className="about-do-pill">Future-Ready Solutions Built for Growth</span>
          <h2>
            Transforming Businesses Through
            <br />
            <span>Intelligent Technology</span>
          </h2>
          <div className="about-do-grid">
            <a className="about-do-card is-active" href="/service-details">
              <span className="about-do-no">01</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-cloud"></i>
              </span>
              {" "}
              <span className="about-do-title">{"Cloud Infrastructure Deployment & Migration"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">02</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-shield-halved"></i>
              </span>
              {" "}
              <span className="about-do-title">{"Managed Cloud & Security Services"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">03</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-database"></i>
              </span>
              {" "}
              <span className="about-do-title">{"Disaster Recovery & Business Continuity"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">04</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-gear"></i>
              </span>
              {" "}
              <span className="about-do-title">{"ERP Implementations & Enterprise Automation"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">05</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-cube"></i>
              </span>
              {" "}
              <span className="about-do-title">{"DevOps & Cloud Native Architecture"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">06</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-star"></i>
              </span>
              {" "}
              <span className="about-do-title">{"AI, Data & Digital Transformation"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">07</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-rocket"></i>
              </span>
              {" "}
              <span className="about-do-title">Startup Technology Consulting</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">08</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-chart-column"></i>
              </span>
              {" "}
              <span className="about-do-title">{"Enterprise IT Strategy & Optimization"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">09</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-clock"></i>
              </span>
              {" "}
              <span className="about-do-title">{"FinOps & Cloud Cost Governance"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card" href="/service-details">
              <span className="about-do-no">10</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-headset"></i>
              </span>
              {" "}
              <span className="about-do-title">{"24/7 Infrastructure Monitoring & Support"}</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
          </div>
          <div className="about-do-wide-row">
            <a className="about-do-card about-do-wide" href="/service-details">
              <span className="about-do-no">11</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-code"></i>
              </span>
              {" "}
              <span className="about-do-title">Web Development</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card about-do-wide" href="/service-details">
              <span className="about-do-no">12</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-bullhorn"></i>
              </span>
              {" "}
              <span className="about-do-title">Social Media Marketing</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
            {" "}
            <a className="about-do-card about-do-wide" href="/service-details">
              <span className="about-do-no">13</span>
              {" "}
              <span className="about-do-ico">
                <i className="fa-solid fa-magnifying-glass"></i>
              </span>
              {" "}
              <span className="about-do-title">Search Engine Optimization (SEO)</span>
              {" "}
              <i className="fa-solid fa-arrow-up-right about-do-arrow"></i>
            </a>
          </div>
        </div>
      </section>
      <section className="about-model">
        <div className="container">
          <div className="about-model-center">
            <span className="about-model-pill">
              <i className="fa-solid fa-circle-check"></i>
              {" "}Global Presence
            </span>
            <h2>Delivering Across Borders with International Standards</h2>
            <p>
              Direct regional presence across Dubai, Doha, London, Toronto, Kochi, and Bengaluru ensures localized jurisdictional compliance with worldwide scale.
            </p>
            <a className="about-model-btn" href="/contact">
              Get Started{" "}
              <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="about-model-brands">
            <h2>Collaborating with Industry-Leading Technology Providers</h2>
            <div className="about-model-brands-slider swiper">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <img src="/assets/images/amazon-web-services-logo-d111.png" alt="Amazon Web Services" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="Microsoft Azure" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/Google-Cloud-Symbol.png" alt="Google Cloud" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/HubSpot.webp" alt="HubSpot" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/NetSuite-logo-half-light.jpg" alt="NetSuite" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/Odoo_logo_rgb.svg.png" alt="Odoo" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/amazon-web-services-logo-d111.png" alt="Amazon Web Services" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/Microsoft-Azure-Logo-2017.png" alt="Microsoft Azure" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/Google-Cloud-Symbol.png" alt="Google Cloud" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/HubSpot.webp" alt="HubSpot" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/NetSuite-logo-half-light.jpg" alt="NetSuite" />
                </div>
                <div className="swiper-slide">
                  <img src="/assets/images/Odoo_logo_rgb.svg.png" alt="Odoo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
