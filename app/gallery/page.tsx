import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BrandLogo from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Gallery",
  // Theme template page with placeholder content: kept reachable, hidden from search.
  robots: { index: false, follow: true },
};

export default function GalleryPage() {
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
                    <h2 className="title">Galary</h2>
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
                        {" "}Galary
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
      {/* Gallery Section */}
      <div className="tv-gallery-section style-2 space bg-light">
        <div className="container">
          <div className="row gy-30">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image01" src="/assets/images/gallery/img01.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img01.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image02" src="/assets/images/gallery/img02.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img02.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image03" src="/assets/images/gallery/img03.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img03.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image04" src="/assets/images/gallery/img04.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img04.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image05" src="/assets/images/gallery/img05.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img05.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image06" src="/assets/images/gallery/img06.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img06.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-8 col-md-6 col-sm-6">
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image07" src="/assets/images/gallery/img07.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img07.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6 more-items" style={{ display: "none" }}>
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image01" src="/assets/images/gallery/img01.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img01.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6 more-items" style={{ display: "none" }}>
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image02" src="/assets/images/gallery/img02.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img02.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6 more-items" style={{ display: "none" }}>
              <div className="gallery-single-box">
                <div className="gallery-thumb">
                  <img alt="Gallery Image03" src="/assets/images/gallery/img03.webp" />
                  <div className="gallery-thumb-view">
                    <a href="/assets/images/gallery/img03.webp" data-fancybox="gallery">
                      <img src="/assets/images/icons/eye.svg" alt="View" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="gallery-btn text-center">
            <a href="javascript:void(0);" className="theme-btn bg-theme error mt-50" id="loadMore" data-loading-text="<i class='fa fa-spinner fa-spin'></i> Loading...">
              <span className="link-effect">
                <span className="btn-title">Load More Items</span>
              </span>
              {" "}
              <i className="fa-regular fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
      </div>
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
