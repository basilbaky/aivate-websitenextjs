import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {

};

export default function IndexPage() {
  return (
    <SiteShell wrapped footerSpacing="bottom" scriptsBefore={["/assets/js/three.min.js","/assets/js/hover.js"]}>
      {/* End Header Area */}
      {/* Header Search */}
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
      {/* End Header Search */}
      {/* Hero Section One */}
      <section className="tv-hero-section overflow-hidden z-2 bg-light">
        <div className="hero-inner mx-30 ml-mx-0 position-relative ">
          <div className="container-fluid px-0">
            <div className="hero-slider position-relative swiper">
              <div className="swiper-wrapper">
                <div className="swiper-slide pageTurn">
                  <div className="hero-area position-relative">
                    <div className="p-bottom-left wow slideInUp z-1">
                      <img src="/assets/images/hero/hm1-shape01.webp" alt="" />
                    </div>
                    <div className="bg image" data-bg-src="/assets/images/hero/banner-01.png"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="hero-content">
                            <span className="sub-title">
                              <img src="/assets/images/hero/check.webp" alt=".." />
                              INNOVATIVE SOLUTIONS{" "}
                            </span>
                            <h1 className="hero-title text-white">
                              TRANSFORM YOUR
                              <br />
                              BUSINESS WITH
                              <br />
                              <span>THE POWER OF AI</span>
                            </h1>
                            <div className="text-icon position-relative">
                              <div className="icon d-inline-block spin2">
                                <img src="/assets/images/icons/star.png" alt="" />
                              </div>
                              <p className="text">
                                EMPOWER YOUR BUSINESS WITH MODERN AI SOLUTIONS,{" "}
                                <br />
                                {" "}BUILT TO DELIVER HIGH STANDARDS, TRANSPARENCY,{" "}
                                <br />
                                {" "}AND SEAMLESS CROSS-PLATFORM PERFORMANCE.
                              </p>
                            </div>
                            <a href="/about" className="theme-btn mt-40 br-30">
                              <span>Discover More</span>
                              {" "}
                              <span className="arrow-all">
                                <i>
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                  {" "}
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                </i>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="slide-number">01</div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide blurSkew">
                  <div className="hero-area position-relative">
                    <div className="p-bottom-left wow slideInUp z-1">
                      <img src="/assets/images/hero/hm1-shape01.webp" alt="" />
                    </div>
                    <div className="bg image" data-bg-src="/assets/images/hero/banner-02-studio.png"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="hero-content">
                            <span className="sub-title">
                              <img src="/assets/images/hero/check.webp" alt=".." />
                              INNOVATIVE SOLUTIONS{" "}
                            </span>
                            <h1 className="hero-title text-white">
                              GROW YOUR BUSINESS
                              <br />
                              WITH THE POWER OF
                              <br />
                              <span>DIGITAL MARKETING</span>
                            </h1>
                            <div className="text-icon position-relative">
                              <div className="icon d-inline-block spin2">
                                <img src="/assets/images/icons/star.png" alt="" />
                              </div>
                              <p className="text">
                                Reach the right audience with creative content, SEO, social media and targeted advertising.{" "}
                                <br />
                                {" "}We bring strategy and creativity together to help your business stand out,{" "}
                                <br />
                                {" "}attract customers and grow online.
                              </p>
                            </div>
                            <a href="/contact" className="theme-btn mt-40 br-30">
                              <span>Discover More</span>
                              {" "}
                              <span className="arrow-all">
                                <i>
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                  {" "}
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                </i>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="slide-number">02</div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide pageTurn">
                  <div className="hero-area position-relative">
                    <div className="p-bottom-left wow slideInUp z-1">
                      <img src="/assets/images/hero/hm1-shape01.webp" alt="" />
                    </div>
                    <div className="bg image" data-bg-src="/assets/images/hero/banner-01.png"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="hero-content">
                            <span className="sub-title">
                              <img src="/assets/images/hero/check.webp" alt=".." />
                              INNOVATIVE SOLUTIONS{" "}
                            </span>
                            <h1 className="hero-title text-white">
                              TRANSFORM YOUR
                              <br />
                              BUSINESS WITH
                              <br />
                              <span>THE POWER OF AI</span>
                            </h1>
                            <div className="text-icon position-relative">
                              <div className="icon d-inline-block spin2">
                                <img src="/assets/images/icons/star.png" alt="" />
                              </div>
                              <p className="text">
                                EMPOWER YOUR BUSINESS WITH MODERN AI SOLUTIONS,{" "}
                                <br />
                                {" "}BUILT TO DELIVER HIGH STANDARDS, TRANSPARENCY,{" "}
                                <br />
                                {" "}AND SEAMLESS CROSS-PLATFORM PERFORMANCE.
                              </p>
                            </div>
                            <a href="/contact" className="theme-btn mt-40 br-30">
                              <span>Discover More</span>
                              {" "}
                              <span className="arrow-all">
                                <i>
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                  {" "}
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                </i>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="slide-number">01</div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide blurSkew">
                  <div className="hero-area position-relative">
                    <div className="p-bottom-left wow slideInUp z-1">
                      <img src="/assets/images/hero/hm1-shape01.webp" alt="" />
                    </div>
                    <div className="bg image" data-bg-src="/assets/images/hero/banner-02-studio.png"></div>
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="hero-content">
                            <span className="sub-title">
                              <img src="/assets/images/hero/check.webp" alt=".." />
                              INNOVATIVE SOLUTIONS{" "}
                            </span>
                            <h1 className="hero-title text-white">
                              GROW YOUR BUSINESS
                              <br />
                              WITH THE POWER OF
                              <br />
                              <span>DIGITAL MARKETING</span>
                            </h1>
                            <div className="text-icon position-relative">
                              <div className="icon d-inline-block spin2">
                                <img src="/assets/images/icons/star.png" alt="" />
                              </div>
                              <p className="text">
                                Reach the right audience with creative content, SEO, social media and targeted advertising.{" "}
                                <br />
                                {" "}We bring strategy and creativity together to help your business stand out,{" "}
                                <br />
                                {" "}attract customers and grow online.
                              </p>
                            </div>
                            <a href="/contact" className="theme-btn mt-40 br-30">
                              <span>Discover More</span>
                              {" "}
                              <span className="arrow-all">
                                <i>
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                  {" "}
                                  <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                  </svg>
                                </i>
                              </span>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="slide-number">02</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About Section One */}
      <section className="tv-about-section about-know space">
        <div className="container">
          <div className="about-know-grid">
            <div className="about-know-copy">
              <h2>
                Empowering your
                <br />
                business with cloud, AI,
                <br />
                and solutions that ship
                <br />
                in weeks.
              </h2>
              <p>
                Aivate Technologies is the partner behind those platforms. We design sovereign cloud foundations and intelligent products so teams move from idea to production with security, governance, and local support built in.
              </p>
              <div className="about-know-features">
                <div className="about-know-feature">
                  <span className="about-know-icon">
                    <i className="fa-solid fa-lightbulb"></i>
                  </span>
                  <div>
                    <strong>AI-first systems</strong>
                    {" "}
                    <span>Built for real outcomes</span>
                  </div>
                </div>
                <div className="about-know-feature">
                  <span className="about-know-icon">
                    <i className="fa-solid fa-users"></i>
                  </span>
                  <div>
                    <strong>Global expert teams</strong>
                    {" "}
                    <span>{"India, UAE, Qatar & Canada"}</span>
                  </div>
                </div>
              </div>
              <ul className="about-know-list">
                <li>
                  <i className="fa-solid fa-check"></i>
                  Cloud, AI, and data systems from day one
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-check"></i>
                  Security and governance built in
                </li>
              </ul>
              <a href="/about" className="about-know-btn">
                {" "}Discover More{" "}
                <span>
                  <svg width="16" height="16" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </span>
              </a>
            </div>
            <div className="about-know-visual">
              <img src="/assets/images/about-know-visual.png" alt="Cloud partner visual with analytics, regional flags, and digital light waves" />
            </div>
          </div>
        </div>
      </section>
      {/* Service Section Five */}
      <section className="tv-service-section style-5 bg-light2 space">
        <div className="container">
          <div className="row gy-30 align-items-center">
            <div className="col-lg-12">
              <div className="service-title-area d-flex justify-content-between sm-flex-column sm-mb-30">
                <div className="title-wrap" data-wow-duration="1.5s" data-wow-delay=".4s">
                  <div className="sub-title-2 text-theme">
                    <i className="fa-solid fa-circle-check"></i>
                    Services
                  </div>
                  <h2 className="sec-title">
                    Comprehensive, scalable it services{" "}
                    <br />
                    {" "}empower growing businesses
                  </h2>
                </div>
                <div className="service-btn sm-justify-content-start">
                  <a href="service.html" className="theme-btn br-30 mt-30 sm-mt-0">
                    <span className="link-effect">
                      <span className="effect-1">Discover More</span>
                      {" "}
                      <span className="effect-1">Discover More</span>
                    </span>
                    {" "}
                    <span className="arrow-all">
                      <i>
                        <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                        {" "}
                        <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="row gy-25">
            <div className="col-lg-4 col-md-6">
              <div className="service-box-five">
                <div className="icon-top">
                  <div className="icon">
                    <span>01</span>
                  </div>
                </div>
                <div className="service-top">
                  <div className="logo">
                    <img src="/assets/images/service/hm5-icon01.webp" alt="" />
                  </div>
                  <h4>
                    Website{" "}
                    <br />
                    {" "}Development
                  </h4>
                </div>
                <p>Explore how we transform idea into main extraordinary paid digital assests</p>
                <a href="/webdevelopment" className="theme-btn style2 br-30">
                  <span className="link-effect">
                    <span className="effect-1">Explore More</span>
                    {" "}
                    <span className="effect-1">Explore More</span>
                  </span>
                  {" "}
                  <span className="arrow-all-2">
                    <i>
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                      {" "}
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                    </i>
                  </span>
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-box-five">
                <div className="icon-top">
                  <div className="icon">
                    <span>02</span>
                  </div>
                </div>
                <div className="service-top">
                  <div className="logo">
                    <img src="/assets/images/service/hm5-icon02.webp" alt="" />
                  </div>
                  <h4>
                    Social Media{" "}
                    <br />
                    {" "}Marketing
                  </h4>
                </div>
                <p>Explore how we transform idea into main extraordinary paid digital assests</p>
                <a href="/social" className="theme-btn style2 br-30">
                  <span className="link-effect">
                    <span className="effect-1">Explore More</span>
                    {" "}
                    <span className="effect-1">Explore More</span>
                  </span>
                  {" "}
                  <span className="arrow-all-2">
                    <i>
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                      {" "}
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                    </i>
                  </span>
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-box-five">
                <div className="icon-top">
                  <div className="icon">
                    <span>03</span>
                  </div>
                </div>
                <div className="service-top">
                  <div className="logo">
                    <img src="/assets/images/service/hm5-icon04.webp" alt="" />
                  </div>
                  <h4>
                    Search Engine{" "}
                    <br />
                    {" "}Optimization (SEO)
                  </h4>
                </div>
                <p>Explore how we transform idea into main extraordinary paid digital assests</p>
                <a href="/seo" className="theme-btn style2 br-30">
                  <span className="link-effect">
                    <span className="effect-1">Explore More</span>
                    {" "}
                    <span className="effect-1">Explore More</span>
                  </span>
                  {" "}
                  <span className="arrow-all-2">
                    <i>
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                      {" "}
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                    </i>
                  </span>
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-box-five">
                <div className="icon-top">
                  <div className="icon">
                    <span>05</span>
                  </div>
                </div>
                <div className="service-top">
                  <div className="logo">
                    <img src="/assets/images/service/hm5-icon05.webp" alt="" />
                  </div>
                  <h4>Cloud</h4>
                </div>
                <p>Explore how we transform idea into main extraordinary paid digital assests</p>
                <a href="/cloud" className="theme-btn style2 br-30">
                  <span className="link-effect">
                    <span className="effect-1">Explore More</span>
                    {" "}
                    <span className="effect-1">Explore More</span>
                  </span>
                  {" "}
                  <span className="arrow-all-2">
                    <i>
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                      {" "}
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                    </i>
                  </span>
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-box-five">
                <div className="icon-top">
                  <div className="icon">
                    <span>06</span>
                  </div>
                </div>
                <div className="service-top">
                  <div className="logo">
                    <img src="/assets/images/service/hm5-icon05.webp" alt="" />
                  </div>
                  <h4>Digital Transformation</h4>
                </div>
                <p>Explore how we transform idea into main extraordinary paid digital assests</p>
                <a href="/digital" className="theme-btn style2 br-30">
                  <span className="link-effect">
                    <span className="effect-1">Explore More</span>
                    {" "}
                    <span className="effect-1">Explore More</span>
                  </span>
                  {" "}
                  <span className="arrow-all-2">
                    <i>
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                      {" "}
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                    </i>
                  </span>
                </a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="service-box-five">
                <div className="icon-top">
                  <div className="icon">
                    <span>07</span>
                  </div>
                </div>
                <div className="service-top">
                  <div className="logo">
                    <img src="/assets/images/service/hm5-icon05.webp" alt="" />
                  </div>
                  <h4>ERP</h4>
                </div>
                <p>Explore how we transform idea into main extraordinary paid digital assests</p>
                <a href="/about" className="theme-btn style2 br-30">
                  <span className="link-effect">
                    <span className="effect-1">Explore More</span>
                    {" "}
                    <span className="effect-1">Explore More</span>
                  </span>
                  {" "}
                  <span className="arrow-all-2">
                    <i>
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                      {" "}
                      <svg width="10" height="10" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.0035 3.90804L1.41153 12.5L0 11.0885L8.59097 2.49651H1.01922V0.5H12V11.4808H10.0035V3.90804Z"></path>
                      </svg>
                    </i>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* products Section One */}
      <section className="tv-service-section bg-light position-relative overflow-hidden">
        <div className="p-top-center z-1 wow slideInTop">
          <img src="/assets/images/service/hm1-shape-01.webp" alt="" />
        </div>
        <div className="tv-service-inner space bg-theme3 ml-mx-0 overflow-hidden">
          <div className="container">
            {/* Section Title */}
            <div className="row">
              <div className="col-lg-12 text-center">
                <div className="title-wrap two white" data-wow-duration="2s" data-wow-delay=".0s">
                  <div className="sub-title-2 text-white two">
                    <i className="fa-solid fa-circle-check"></i>
                    prouducts
                  </div>
                  <h2 className="sec-title">
                    Empowering Companies with Reliable{" "}
                    <br />
                    and Scalable IT Services
                  </h2>
                </div>
              </div>
            </div>
            <div className="row gy-30">
              <div className="col-lg-12">
                <div className="tv-service-item-inner">
                  <div className="service-item-wrap service-item-pin">
                    <div className="tv-service-item">
                      <div className="service-number">01.</div>
                      <div className="service-left">
                        <div className="video-btn">
                          <a className="popup-video" href="https://www.youtube.com/watch?v=SMKPKGW083c" data-fancybox="video-gallery">
                            <i className="fa-sharp fa-solid fa-play"></i>
                          </a>
                        </div>
                        <div className="overlay-anim4 overflow-hidden">
                          <img src="/assets/images/service/hm1-img01-1.webp" alt="Team working" />
                        </div>
                      </div>
                      <div className="service-right">
                        <h6>VOCO</h6>
                        <h2>VOCO</h2>
                        <p>
                          Voco transforms spoken words into structured, searchable, and translatable intelligence — in real time or from any audio file. Built for teams where accuracy, speed, and clarity are non-negotiable.
                        </p>
                        <a href="/voco" className="learn-more">
                          Learn More{" "}
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="service-item-wrap service-item-pin">
                    <div className="tv-service-item">
                      <div className="service-number">02.</div>
                      <div className="service-left">
                        <div className="video-btn">
                          <a className="popup-video" href="https://www.youtube.com/watch?v=SMKPKGW083c" data-fancybox="video-gallery">
                            <i className="fa-sharp fa-solid fa-play"></i>
                          </a>
                        </div>
                        <div className="overlay-anim4 overflow-hidden">
                          <img src="/assets/images/service/hm1-img01-1.webp" alt="Team working" />
                        </div>
                      </div>
                      <div className="service-right">
                        <h6>CURA</h6>
                        <h2>CURA</h2>
                        <p>
                          Cura transforms your organization’s scattered documents, tools, and knowledge into a single intelligent AI assistant that delivers accurate, cited, and contextual answers in seconds.
                        </p>
                        <a href="/cura" className="learn-more">
                          Learn More{" "}
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="service-item-wrap service-item-pin">
                    <div className="tv-service-item">
                      <div className="service-number">03.</div>
                      <div className="service-left">
                        <div className="video-btn">
                          <a className="popup-video" href="https://www.youtube.com/watch?v=SMKPKGW083c" data-fancybox="video-gallery">
                            <i className="fa-sharp fa-solid fa-play"></i>
                          </a>
                        </div>
                        <div className="overlay-anim4 overflow-hidden">
                          <img src="/assets/images/service/hm1-img01-1.webp" alt="Team working" />
                        </div>
                      </div>
                      <div className="service-right">
                        <h6>VOLT</h6>
                        <h2>VOLT</h2>
                        <p>
                          Manual measurement slows you down. Inconsistent data costs you money. VOLT replaces both with real-time, AI-powered precision — giving you complete control over every load that moves through your operations.
                        </p>
                        <a href="/volt" className="learn-more">
                          Learn More{" "}
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </a>
                        <div className="border my-40"></div>
                        <div className="tags">
                          <span>Wordpress</span>
                          {" "}
                          <span>Shopify</span>
                          {" "}
                          <span>Webflow</span>
                          {" "}
                          <span>Framer</span>
                          {" "}
                          <span>Hosting</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="service-item-wrap service-item-pin">
                    <div className="tv-service-item">
                      <div className="service-number">04.</div>
                      <div className="service-left">
                        <div className="video-btn">
                          <a className="popup-video" href="https://www.youtube.com/watch?v=SMKPKGW083c" data-fancybox="video-gallery">
                            <i className="fa-sharp fa-solid fa-play"></i>
                          </a>
                        </div>
                        <div className="overlay-anim4 overflow-hidden">
                          <img src="/assets/images/service/hm1-img01-1.webp" alt="Team working" />
                        </div>
                      </div>
                      <div className="service-right">
                        <h6>NOHO</h6>
                        <h2>NOHO</h2>
                        <p>
                          Turn a simple screen recording into polished user guides, searchable knowledge bases, onboarding manuals, and enterprise-ready documentation automatically.
                        </p>
                        <a href="/noho" className="learn-more">
                          Learn More{" "}
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </a>
                        <div className="border my-40"></div>
                      </div>
                    </div>
                  </div>
                  <div className="service-item-wrap service-item-pin">
                    <div className="tv-service-item">
                      <div className="service-number">03.</div>
                      <div className="service-left">
                        <div className="video-btn">
                          <a className="popup-video" href="https://www.youtube.com/watch?v=SMKPKGW083c" data-fancybox="video-gallery">
                            <i className="fa-sharp fa-solid fa-play"></i>
                          </a>
                        </div>
                        <div className="overlay-anim4 overflow-hidden">
                          <img src="/assets/images/service/hm1-img01-1.webp" alt="Team working" />
                        </div>
                      </div>
                      <div className="service-right">
                        <h6>SNIP</h6>
                        <h2>SNIP</h2>
                        <p>
                          Scans your AWS, Azure, or GCP account and tells you — What you can cut, resize, or remove and how much money you’ll save
                        </p>
                        <a href="/snip" className="learn-more">
                          Learn More{" "}
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </a>
                        <div className="border my-40"></div>
                      </div>
                    </div>
                  </div>
                  <div className="service-item-wrap">
                    <div className="tv-service-item">
                      <div className="service-number">05.</div>
                      <div className="service-left">
                        <div className="video-btn">
                          <a className="popup-video" href="https://www.youtube.com/watch?v=SMKPKGW083c" data-fancybox="video-gallery">
                            <i className="fa-sharp fa-solid fa-play"></i>
                          </a>
                        </div>
                        <div className="overlay-anim4 overflow-hidden">
                          <img src="/assets/images/service/hm1-img01-1.webp" alt="Team working" />
                        </div>
                      </div>
                      <div className="service-right">
                        <h6>CHMP</h6>
                        <h2>CHMP</h2>
                        <p>
                          One tool for scanning. Another for notes. Separate screenshots. Manual report writing. Endless copy-paste between terminals, PDFs, spreadsheets, and ticketing tools.
                        </p>
                        <a href="/chmp" className="learn-more">
                          Learn More{" "}
                          <i className="fa-solid fa-arrow-up-right"></i>
                        </a>
                        <div className="border my-40"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Project Section One */}
      <section className="tv-project-section space bg-light">
        <div className="container">
          {/* Section Title */}
          <div className="row">
            <div className="col-lg-12">
              <div className="project-title-area d-flex  sm-mb-30">
                <div className="title-wrap white">
                  <div className="sub-title-2 text-theme">
                    <i className="fa-solid fa-circle-check"></i>
                    Projects
                  </div>
                  <h2 className="sec-title text-dark">
                    We’ve Successfully Completed{" "}
                    <br />
                    Creative Projects
                  </h2>
                </div>
                <div className="project-btn sm-justify-content-start">
                  <a href="/project" className="theme-btn">
                    <span className="link-effect">
                      <span className="effect-1">Discover More</span>
                      {" "}
                      <span className="effect-1">Discover More</span>
                    </span>
                    {" "}
                    <span className="arrow-all">
                      <i>
                        <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                        {" "}
                        <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 6H10M10 6L6 2M10 6L6 10" stroke="#1053f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid px-60 ml-px-15 xxl-px-50">
          <div className="row gy-30">
            {/* project Item 1 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="tv-project-single-box">
                <div className="image-wrapper">
                  <img src="/assets/images/project/1.png" alt="3D Illustration" />
                </div>
                <div className="project-info">
                  <span className="tag">DEVELOPMENT</span>
                  <h3 className="title">
                    <a href="#">Webx - Modern Website</a>
                  </h3>
                  <div className="border mb-20"></div>
                  <p>Professionally into reintermediate business whereas discovery main</p>
                  <div className="icon-box">
                    <a href="/project-details" className="hover-icon">
                      <i className="fa-regular fa-arrow-up-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* project Item 2 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="tv-project-single-box">
                <div className="image-wrapper">
                  <img src="/assets/images/project/2.jpg" alt="3D Illustration" />
                </div>
                <div className="project-info">
                  <span className="tag">BUSINESS</span>
                  <h3 className="title">
                    <a href="#">Business Strategy</a>
                  </h3>
                  <div className="border mb-20"></div>
                  <p>Professionally into reintermediate business whereas discovery main</p>
                  <div className="icon-box">
                    <a href="/project-details" className="hover-icon">
                      <i className="fa-regular fa-arrow-up-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* project Item 3 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="tv-project-single-box">
                <div className="image-wrapper">
                  <img src="/assets/images/project/3.png" alt="3D Illustration" />
                </div>
                <div className="project-info">
                  <span className="tag">DESIGNING</span>
                  <h3 className="title">
                    <a href="#">3D Product Designing</a>
                  </h3>
                  <div className="border mb-20"></div>
                  <p>Professionally into reintermediate business whereas discovery main</p>
                  <div className="icon-box">
                    <a href="/project-details" className="hover-icon">
                      <i className="fa-regular fa-arrow-up-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* project Item 4 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
              <div className="tv-project-single-box">
                <div className="image-wrapper">
                  <img src="/assets/images/project/4.png" alt="3D Illustration" />
                </div>
                <div className="project-info">
                  <span className="tag">DEVELOPMENT</span>
                  <h3 className="title">
                    <a href="#">Business Development</a>
                  </h3>
                  <div className="border mb-20"></div>
                  <p>Professionally into reintermediate business whereas discovery main</p>
                  <div className="icon-box">
                    <a href="/project-details" className="hover-icon">
                      <i className="fa-regular fa-arrow-up-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Choose Section Five */}
      <section className="tv-choose-section style-5 space-top overflow-hidden position-relative">
        <div className="bg image">
          <img src="/assets/images/choose/hm5-bg01.webp" alt="" />
        </div>
        <div className="container space-bottom">
          <div className="row gy-30 align-items-center">
            <div className="col-lg-12">
              <div className="choose-title-area d-flex justify-content-between sm-flex-column sm-mb-30">
                <div className="title-wrap three" data-wow-duration="1.5s" data-wow-delay=".4s">
                  <div className="sub-title-2 two text-white">
                    <i className="fa-solid fa-circle-check"></i>
                    Why Choose Us
                  </div>
                </div>
                <div className="title-wrap three" data-wow-duration="1.5s" data-wow-delay=".4s">
                  <h2 className="sec-title text-white">
                    Proven track record of driving
                    <br />
                    digital transformation
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="row gy-30">
            <div className="col-lg-6">
              <div className="choose-left">
                <div className="title-box active" data-target="img1">
                  <div className="icon">
                    <img src="/assets/images/choose/hm5-icon01.webp" alt="" />
                  </div>
                  <div className="content">
                    <span>Discovery</span>
                    <h4 className="title">Innovative Solutions</h4>
                    <p className="description">
                      Completely scale out-of-the-box sources vis-a-vis premiers main relationships. Collaboratively network frictionless expertise into box sources high standards
                    </p>
                  </div>
                </div>
                <div className="title-box" data-target="img2">
                  <div className="icon">
                    <img src="/assets/images/choose/hm5-icon02.webp" alt="" />
                  </div>
                  <div className="content">
                    <span>Our Experts</span>
                    <h4 className="title">High Professional Team</h4>
                    <p className="description">
                      Completely scale out-of-the-box sources vis-a-vis premiers main relationships. Collaboratively network frictionless expertise into box sources high standards
                    </p>
                  </div>
                </div>
                <div className="title-box" data-target="img3">
                  <div className="icon border-none">
                    <img src="/assets/images/choose/hm5-icon03.webp" alt="" />
                  </div>
                  <div className="content">
                    <span>Supports</span>
                    <h4 className="title">24 Hrs Dedicated Support</h4>
                    <p className="description">
                      Completely scale out-of-the-box sources vis-a-vis premiers main relationships. Collaboratively network frictionless expertise into box sources high standards
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="choose-right">
                <img src="/assets/images/choose/hm5-img01.webp" className="active" id="img1" alt="" />
                {" "}
                <img src="/assets/images/choose/hm5-img02.webp" id="img2" alt="" />
                {" "}
                <img src="/assets/images/choose/hm5-img03.webp" id="img3" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="container pt-50 xs-pt-20 space-bottom position-relative pos">
          {/* Brand Section */}
          <div className="tv-brands-section style-3 position-relative z-3 ">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="sponsors-outer  brand-outher">
                    <div className="brands-slider-three swiper">
                      <div className="swiper-wrapper">
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/amazon-web-services-logo-d111.png" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/Google-Cloud-Symbol.png" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/HubSpot.webp" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/NetSuite-logo-half-light.jpg" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/Odoo_logo_rgb.svg.png" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/amazon-web-services-logo-d111.png" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/Google-Cloud-Symbol.png" alt="Brand 01" />
                          </div>
                        </div>
                        <div className="swiper-slide">
                          <div className="brand-item">
                            <img src="/assets/images/HubSpot.webp" alt="Brand 01" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Strategy Section One */}
      <section className="tv-strategy-section bg-light position-relative z-2">
        <div className="strategy-inner space lg-br-0v bg-light2 overflow-hidden position-relative xxl-mx-0">
          <div className="container">
            {/* Section Title */}
            <div className="row">
              <div className="col-lg-12">
                {/* Section Title */}
                <div className="title-wrap text-center three" data-wow-duration="1.5s" data-wow-delay=".4s">
                  <div className="sub-title-2 text-theme">
                    <i className="fa-solid fa-circle-check"></i>
                    Strategy
                  </div>
                  <h2 className="sec-title">
                    From Research to Great Result{" "}
                    <br />
                    Driven Real Success
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="strategy-wrapper">
                  {/* Left Image */}
                  <div className="strategy-left md-d-none">
                    <img src="/assets/images/startgery.webp" alt="" id="strategy-img" className="active" />
                  </div>
                  {/* Right Items */}
                  <div className="strategy-right">
                    <div className="strategy-item active" data-img="/assets/images/startgery.webp">
                      <span className="step">STEP ONE</span>
                      <h3 className="title">Start Planning</h3>
                      <p className="desc">
                        Reintermediate technically chain extensive mainly top{" "}
                        <br />
                        {" "}dramatically faster main rather market.
                      </p>
                      <span className="number">01</span>
                    </div>
                    <div className="strategy-item" data-img="/assets/images/startgery1.webp">
                      <span className="step">STEP TWO</span>
                      <h3 className="title">Market Campaign</h3>
                      <p className="desc">
                        Reintermediate technically chain extensive mainly top{" "}
                        <br />
                        {" "}dramatically faster main rather market.
                      </p>
                      <span className="number">02</span>
                    </div>
                    <div className="strategy-item" data-img="/assets/images/startgery2.webp">
                      <span className="step">STEP THREE</span>
                      <h3 className="title">Reach Audience</h3>
                      <p className="desc">
                        Reintermediate technically chain extensive mainly top{" "}
                        <br />
                        {" "}dramatically faster main rather market.
                      </p>
                      <span className="number">03</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section One */}
      <section className="tv-contact-section bg-light md-pb-80">
        <div className="tv-contact-inner bg-theme3 mx-30 ml-mx-0 position-relative overflow-hidden br-30 ml-br-0 space">
          <div className="shape-mockup z-1 scribble d-none d-xxl-block" data-right="44%" data-bottom="66%">
            <img src="/assets/images/contact/hm1-scribble01.webp" alt="..." />
          </div>
          <div className="container">
            <div className="row align-items-end gy-30">
              <div className="col-lg-6">
                <div className="title-wrap white">
                  <div className="sub-title-2 text-white two">
                    <i className="fa-solid fa-circle-check"></i>
                    Get in Toch
                  </div>
                  <h2 className="sec-title">
                    Connect with us for next{" "}
                    <br />
                    Gen Business Success
                  </h2>
                </div>
                <div className="contact-form">
                  <h2 className="sec-title">Ask for a call back</h2>
                  <form id="contact_form" className="contact_form" action="https://formspree.io/f/mzbnjrnb" method="post">
                    <div className="form-grid">
                      <div className="form-group">
                        {/* <span class="icon"><i class="fa-solid fa-user"></i></span> */}
                        <input type="text" id="fullName" name="name" placeholder="Your Name" required autoComplete="on" />
                      </div>
                      <div className="form-group">
                        {/* <span class="icon"><i class="fa-solid fa-phone"></i></span> */}
                        <input type="email" id="userEmail" name="email" placeholder="E-Mail" required autoComplete="on" />
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <select className="custom-select" id="service" name="service" autoComplete="off" defaultValue="">
                          <option value="" disabled>Select Service</option>
                          <option value="air">Air Freight</option>
                          <option value="ocean">Ocean Freight</option>
                          <option value="rail">Rail transport</option>
                          <option value="cargo">Cargo ship</option>
                          <option value="bulk">Bulk cargo</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <textarea id="msg" name="msg" placeholder="Write Message" required />
                    </div>
                    <button type="submit" className="theme-btn" data-loading-text="Please wait...">
                      <span className="btn-title mr-10">Send Message</span>
                      {" "}
                      <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </form>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="choose-image-wrapper">
                  <div className="thumb">
                    <img className="wow img-anim-right" src="/assets/images/contact1.webp" alt="" />
                  </div>
                  <div className="info-card">
                    <div className="info-icon">
                      <img src="/assets/images/contact/hm1-icon01.webp" alt="" />
                    </div>
                    <div className="info-text">
                      <p>Call us anytime</p>
                      <h4>
                        <a className="text-white" href="tel:2669807754">2669807754</a>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-bottom-left wow slideInUp xs-d-none">
            <img src="/assets/images/contact/hm1-shape02.webp" alt="" />
          </div>
        </div>
      </section>
      {/* Testimonial Section Three */}
      <section className="tv-testimonial-section style-3 bg-light space position-relative z-2">
        <div className="container">
          <div className="row gy-30">
            <div className="col-lg-4 col-md-6">
              <div className="title-wrap " data-wow-duration="2s" data-wow-delay=".0s">
                <div className="sub-title-2 text-theme">
                  <i className="fa-solid fa-circle-check"></i>
                  Testimonial
                </div>
                <h2 className="sec-title text-dark">
                  Real Stories from
                  <br />
                  Organic Clients
                  <br />
                  Worldwide
                </h2>
              </div>
              <div className="client-social-proof">
                <div className="social">
                  <img src="/assets/images/social/social-img01.webp" alt="Client 02" />
                  {" "}
                  <img src="/assets/images/social/social-img02.webp" alt="Client 03" />
                  {" "}
                  <img src="/assets/images/social/social-img03.webp" alt="Client 03" />
                </div>
                <div className="content">
                  <h4 className="text">3,600+</h4>
                  <p>active clients</p>
                </div>
              </div>
            </div>
            <div className="col-lg-8 col-md-6">
              <div className="testi-slider-three swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <div className="tv-testi-single-box">
                      <div className="box-user">
                        <div className="image position-relative z-1">
                          <img src="/assets/images/user.webp" alt="User" />
                          {" "}
                          <span className="quote-icon">
                            <i className="fa-solid fa-quote-left"></i>
                          </span>
                        </div>
                        <div className="testi-info">
                          <h4>Jobaer Khanom</h4>
                          <p>App Developer</p>
                        </div>
                      </div>
                      <div className="box-content">
                        <div className="stars">
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <span>(4.8)</span>
                        </div>
                        <h4>“Awesome Supports forCustomizations”</h4>
                        <p>
                          Technically sound chains main business and paids marketplace technology that’s targeted audience simplify interoperable vortals via reliable done
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tv-testi-single-box">
                      <div className="box-user">
                        <div className="image position-relative z-1">
                          <img src="/assets/images/user.webp" alt="User" />
                          {" "}
                          <span className="quote-icon">
                            <i className="fa-solid fa-quote-left"></i>
                          </span>
                        </div>
                        <div className="testi-info">
                          <h4>Maisha Jakulin</h4>
                          <p>UI/UX Designer</p>
                        </div>
                      </div>
                      <div className="box-content">
                        <div className="stars">
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <span>(4.8)</span>
                        </div>
                        <h4>“Creative Solutions for Applications”</h4>
                        <p>
                          Technically sound chains main business and paids marketplace technology that’s targeted audience simplify interoperable vortals via reliable done
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide">
                    <div className="tv-testi-single-box">
                      <div className="box-user">
                        <div className="image position-relative z-1">
                          <img src="/assets/images/user.webp" alt="User" />
                          {" "}
                          <span className="quote-icon">
                            <i className="fa-solid fa-quote-left"></i>
                          </span>
                        </div>
                        <div className="testi-info">
                          <h4>Maisha Jakulin</h4>
                          <p>UI/UX Designer</p>
                        </div>
                      </div>
                      <div className="box-content">
                        <div className="stars">
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <i className="fas fa-star"></i>
                          {" "}
                          <span>(4.8)</span>
                        </div>
                        <h4>“Creative Solutions for Applications”</h4>
                        <p>
                          Technically sound chains main business and paids marketplace technology that’s targeted audience simplify interoperable vortals via reliable done
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Section */}
      <section className="tv-blog-section space bg-color2">
        <div className="container">
          {/* Section Title */}
          <div className="row">
            <div className="col-lg-12">
              <div className="title-wrap text-center">
                <div className="sub-title-2  text-theme">
                  <i className="fa-solid fa-circle-check"></i>
                  Latest Blog
                </div>
                <h2 className="sec-title">
                  Read our Latest Insights from{" "}
                  <br />
                  {" "}Update Blog Posts
                </h2>
              </div>
            </div>
          </div>
          <div className="row gy-25">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog-thumb03.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      16 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog-details">
                        Top 10 Most Popular Tools{" "}
                        <br />
                        {" "}For Marketing
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog-details" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(2) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog-thumb03.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      17 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog-details">
                        Business Growing Tips for{" "}
                        <br />
                        {" "}Sales Globally
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog-details" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(5) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog-thumb03.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      29 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog-details">
                        Installation Sales Navigator{" "}
                        <br />
                        Extension on Chrome
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog-details" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(7) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      {/* Footer Section */}
    </SiteShell>
  );
}
