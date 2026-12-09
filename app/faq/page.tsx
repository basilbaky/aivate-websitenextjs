import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BrandLogo from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "FAQ",
};

export default function FaqPage() {
  return (
    <SiteShell wrapped footerSpacing="bottom">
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
      {/* Start Sidebar Area */}
      <div id="sidebar-area" className="sidebar">
        <div className="sidebar-overlay"></div>
        <div className="sidebar-wrapper">
          <button className="sidebar-close-btn">
            <svg className="icon-close" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="16px" height="12.7px" viewBox="0 0 16 12.7" style={{  }} xmlSpace="preserve">
              <g>
                <rect x="0" y="5.4" transform="matrix(0.7071 -0.7071 0.7071 0.7071 -2.1569 7.5208)" width="16" height="2"></rect>
                <rect x="0" y="5.4" transform="matrix(0.7071 0.7071 -0.7071 0.7071 6.8431 -3.7929)" width="16" height="2"></rect>
              </g>
            </svg>
          </button>
          <div className="sidebar-content">
            <div className="sidebar-logo">
              <a className="dark-logo" href="/">
                <BrandLogo lazy />
              </a>
            </div>
            <div className="sidebar-menu-wrap"></div>
            <div className="sidebar-about">
              <h6>Explore the world</h6>
              <div className="sidebar-header">
                <h3>World's leading Business agency</h3>
              </div>
            </div>
            {/* Instagram Feed Section */}
            <div className="instafeed-wrapper">
              <div className="insta-item">
                <a href="https://www.instagram.com" target="_blank">
                  <img src="/assets/images/sidebar/sidebar1.jpeg" alt="" />
                  {" "}
                  <span className="overlay">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                </a>
              </div>
              <div className="insta-item">
                <a href="https://www.instagram.com" target="_blank">
                  <img src="/assets/images/sidebar/sidebar-2.jpg" alt="" />
                  {" "}
                  <span className="overlay">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                </a>
              </div>
              <div className="insta-item">
                <a href="https://www.instagram.com" target="_blank">
                  <img src="/assets/images/sidebar/sidebar-3.jpg" alt="" />
                  {" "}
                  <span className="overlay">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                </a>
              </div>
              <div className="insta-item">
                <a href="https://www.instagram.com" target="_blank">
                  <img src="/assets/images/sidebar/sidebar-4.jpg" alt="" />
                  {" "}
                  <span className="overlay">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                </a>
              </div>
              <div className="insta-item">
                <a href="https://www.instagram.com" target="_blank">
                  <img src="/assets/images/sidebar/sidebar-5.jpg" alt="" />
                  {" "}
                  <span className="overlay">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                </a>
              </div>
              <div className="insta-item">
                <a href="https://www.instagram.com" target="_blank">
                  <img src="/assets/images/sidebar/sidebar-6.jpg" alt="" />
                  {" "}
                  <span className="overlay">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                </a>
              </div>
            </div>
            {/* mail submit */}
            <p className="text-center mt-40">Get latest update for our trusted applications</p>
            <form className="newsletter-form" action="https://formspree.io/f/mzbnjrnb" method="post">
              <div className="form-group">
                <input type="email" name="email" className="email" defaultValue="" placeholder="Enter Your Email" autoComplete="on" required />
                {" "}
                <button type="submit">
                  <i className="far fa-paper-plane"></i>
                  {" "}
                  <span className="btn-title"></span>
                </button>
              </div>
            </form>
            <ul className="sidebar-social">
              <li className="facebook">
                <a href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
              </li>
              {" "}
              <li className="instagram">
                <a href="#">
                  <i className="fab fa-instagram"></i>
                </a>
              </li>
              {" "}
              <li className="twitter">
                <a href="#">
                  <i className="fab fa-twitter"></i>
                </a>
              </li>
              {" "}
              <li className="g-plus">
                <a href="#">
                  <i className="fab fa-google-plus"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* / Sidebar Area */}
      {/* Start Breadcrumb Section */}
      <section className="tv-breadcrumb-section">
        <div className="tv-breadcrumb-inner mx-30 ml-mx-0 position-relative overflow-hidden br-30 ml-br-0">
          <div className="bg image">
            <img src="/assets/images/bg-img/breadcrumb.webp" alt="" />
          </div>
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="title-outer">
                  <div className="page-title">
                    <h2 className="title">Faq</h2>
                    <ul className="page-breadcrumb">
                      <li>
                        <a href="/">
                          <i className="fa-solid fa-house-chimney"></i>
                          Home
                        </a>
                      </li>
                      {" "}
                      <li>
                        <span>/</span>
                        {" "}Faq
                      </li>
                    </ul>
                  </div>
                  <div className="image-box md-d-none">
                    <div className="shapes">
                      <div className="shape shape-1">
                        <img src="/assets/images/shapes/circle.webp" alt="" />
                      </div>
                      <div className="shape shape-2 spin2">
                        <img src="/assets/images/shapes/star.webp" alt="" />
                      </div>
                      <div className="shape shape-3 ">
                        <img src="/assets/images/shapes/snake.webp" alt="" />
                      </div>
                      <div className="shape shape-4 jump3">
                        <img src="/assets/images/shapes/doot.webp" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Faq Section Two */}
      <section className="tv-faq-section style-2 space bg-light">
        <div className="shape-mockup sm-d-none" data-top="12%" data-left="13%">
          <img src="/assets/images/faq/circle-shape.webp" alt="shape" />
        </div>
        <div className="shape-mockup sm-d-none" data-top="12%" data-right="15%">
          <img src="/assets/images/faq/question-shape.webp" alt="shape" />
        </div>
        <div className="container">
          <div className="title-wrap text-center three">
            <div className="sub-title-2  text-theme">
              <i className="fa-solid fa-circle-check"></i>
              FAQ
            </div>
            <h2 className="sec-title">Freequently Asked Question</h2>
            <p>
              Collaboratively supply bricks-and-clicks metrics for maintainable users{" "}
              <br />
              {" "}reinvent unique value for just in time consult.
            </p>
          </div>
          <div className="row justify-content-center">
            <div className="faq-column col-lg-8">
              <div className="inner-column mt-15 md-mt-0">
                <ul className="accordion-box">
                  <li className="accordion active-block">
                    <div className="acc-btn bg-white active">
                      01. How to install marketing extension?
                      <div className="icon"></div>
                    </div>
                    <div className="acc-content active">
                      <div className="content bg-white">
                        <div className="text">
                          Professionally reintermediate technically sound supply chains it extensive Credibly pontificate turnkey inprocesses whereas marketplace compelling relationships rather parallel communities
                        </div>
                      </div>
                    </div>
                  </li>
                  {" "}
                  <li className="accordion">
                    <div className="acc-btn bg-white">
                      02. Do you support any online payments?
                      <div className="icon fa fa-angle-right"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content bg-white">
                        <div className="text">
                          Collaboratively disintermediate one to one main functionalities and long term best term impact niche compellingly granular consultation commerce and client-centered impact goal oriented partnerships and relationship
                        </div>
                      </div>
                    </div>
                  </li>
                  {" "}
                  <li className="accordion">
                    <div className="acc-btn bg-white">
                      03. What kinds of payment method do you support?
                      <div className="icon fa fa-angle-right"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content bg-white">
                        <div className="text">
                          Collaboratively disintermediate one to one main functionalities and long term best term impact niche compellingly granular consultation commerce and client-centered impact goal oriented partnerships and relationship
                        </div>
                      </div>
                    </div>
                  </li>
                  {" "}
                  <li className="accordion">
                    <div className="acc-btn bg-white">
                      03. What kinds of payment method do you support?
                      <div className="icon fa fa-angle-right"></div>
                    </div>
                    <div className="acc-content">
                      <div className="content bg-white">
                        <div className="text">
                          Collaboratively disintermediate one to one main functionalities and long term best term impact niche compellingly granular consultation commerce and client-centered impact goal oriented partnerships and relationship
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Faq Section One */}
      <section className="tv-faq-section overflow-hidden mb--75  bg-light">
        <div className="tv-faq-inner space position-relative overflow-hidden br-30 ml-br-0 bg-light2 mx-30 ml-mx-0">
          <div className="container pb-80">
            <div className="row gy-30  align-items-center">
              <div className="col-lg-6">
                <div className="faq-image-wrapper faq-inner mr-60 lg-mr-30 md-mr-0">
                  <div className="faq-image overlay-anim4 img-anim-left wow fadeInLeft">
                    <img src="/assets/images/cta/cta2-img.webp" alt="People discussing IT solutions" />
                  </div>
                  <div className="faq-single-card">
                    <div className="faq-car-inner">
                      <div className="bg image">
                        <img src="/assets/images/testimonial/hm2-bg02.webp" alt="" />
                      </div>
                      <div className="p-top-right wow slideInRight" style={{ visibility: "visible", animationName: "slideInRight" }}>
                        <img src="/assets/images/faq/hm3-shape.webp" alt="Shape" />
                      </div>
                      <div className="count">
                        <span className="count-number odometer" data-count="10">0</span>
                        K
                        <span className="plus">+</span>
                      </div>
                      <h4 className="title">Trusted Happy Customers</h4>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                {/* Section Title */}
                <div className="title-wrap" data-wow-duration="1.5s" data-wow-delay=".4s">
                  <div className="sub-title-2 text-theme">
                    <i className="fa-solid fa-circle-check"></i>
                    Get In Touch
                  </div>
                  <h2 className="sec-title">
                    Transform Your Business{" "}
                    <br />
                    {" "}Smart IT Solutions—Get in{" "}
                    <br />
                    {" "}Touch Today
                  </h2>
                  <p>
                    Professionally embrace tactical catalysts for change and revolutionary{" "}
                    <br />
                    create cutting-edge networks with leveraged functionalities mostly{" "}
                    <br />
                    {" "}visualize revolutionary bandwidth and
                  </p>
                </div>
                <a href="blog.html" className="theme-btn br-30">
                  <span className="link-effect">
                    <span className="effect-1">Contact with Us</span>
                    {" "}
                    <span className="effect-1">Contact with Us</span>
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
      </section>
      {/* Newsletter Section */}
      <section className="newsletter-section mb--75">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="newsletter">
                <div className="arrow-shape md-d-none">
                  <img src="/assets/images/newsletter/arrow-shape.webp" alt="" />
                </div>
                <div className="bg image">
                  <img className="br-30" src="/assets/images/newsletter/hm1-bg01.webp" alt="" />
                </div>
                <div className="thumb d-none d-xl-block">
                  <img src="/assets/images/newsletter/img01.webp" alt="thumb" />
                </div>
                <div className="image-text">
                  <img src="/assets/images/icons/check-circle2.png" alt="" />
                  <h3 className="title title-anim" data-animation="bounce-in">
                    Subscribe Our Newsletter{" "}
                    <br />
                    {" "}For Latest Updates
                  </h3>
                </div>
                <form className="newsletter-form" action="https://formspree.io/f/mzbnjrnb" method="post">
                  <div className="form-group">
                    <input type="email" name="email" className="email" defaultValue="" placeholder="Email Address" autoComplete="on" required />
                    {" "}
                    <button type="submit">
                      <i className="far fa-paper-plane"></i>
                      {" "}
                      <span className="btn-title"></span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer Section */}
    </SiteShell>
  );
}
