import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BrandLogo from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Blog Details",
  // Theme template page with placeholder content: kept reachable, hidden from search.
  robots: { index: false, follow: true },
};

export default function BlogDetailsPage() {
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
                    <h2 className="title">Blog List</h2>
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
                        <a href="/">{" "}Blog List</a>
                      </li>
                      {" "}
                      <li>
                        <span>/</span>
                        {" "}Blog Details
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
      {/* Blog Details Section */}
      <section className="blog-details-section space bg-light">
        <div className="container">
          <div className="row gy-30 flex-column-reverse flex-lg-row">
            <div className="col-xl-8 col-lg-8">
              <div className="blog-details-left">
                <div className="blog-list-card style-2">
                  <div className="image overlay-anim1">
                    <img src="/assets/images/blog/blog-thumb05.webp" alt="Meeting Image" />
                  </div>
                  <div className="card-content">
                    <span className="category">Marketing</span>
                    <h3 className="title">10 Free SEO Marketing Tools Growing Business</h3>
                    <div className="author-info">
                      <div className="author">
                        <img src="/assets/images/blog/social-pr01.jpg" alt="Author Image" />
                        {" "}
                        <span className="name">
                          <span>By</span>
                          {" "}Robert Aguilar
                        </span>
                      </div>
                      <span className="date">
                        <i className="icon-calender"></i>
                        {" "}August 18, 2025
                      </span>
                    </div>
                    <div className="pt-20 pb-25">
                      <div className="border dark"></div>
                    </div>
                    <p className="text">
                      Conveniently extend vertical benefits and forward processes. Holisticly impact alternative e-commerce through 24/365 paradigms. Enthusiastically enable goal-oriented maximize goal-oriented ideas whereas interoperable platforms. Collaboratively enable integrated outsourcing whereas visionary mindshare. Compellingly optimize market results via functionalized
                    </p>
                    <p>
                      Authoritatively build turnkey products for wireless ROI. Seamlessly grow open-source imperative process leadership skills. Continually reinvent strategic leadership via resource sucking
                    </p>
                    <h3 className="title mt-45 mb-10">
                      <a href="/blog-details">Paid Marketing Campaigns</a>
                    </h3>
                    <p className="mb-35">
                      Credibly myocardinate multidisciplinary supply chains for low-risk high-yield catalysts for change main leverage other's technically sound leadership vis-a-vis business deliverables. Progressively formulate models before synergistic processes. Interactively restore equity
                    </p>
                    <div className="blogs-quote">
                      <p>
                        Completely optimize standards compliant vortals for compelling portals engineer highly efficient convergence with tactical mindshare intrinsiclye
                      </p>
                      <span className="name">Linda F. Collins</span>
                    </div>
                    <div className="image overlay-anim1">
                      <img src="/assets/images/blog/blog-thumb06.webp" alt="Meeting Image" />
                    </div>
                    <h3 className="title mt-30 mb-20">
                      <a href="/blog-details">3 Most Popular Marketing Tips</a>
                    </h3>
                    <p className="mb-25">
                      Credibly myocardinate multidisciplinary supply chains for low-risk high-yield catalysts for change main leverage other's technically sound leadership vis-a-vis business deliverables. Progressively formulate models before synergistic processes. Interactively restore equity
                    </p>
                    <div className="featured-list-box">
                      <div className="featured-list">
                        <ul className="list-style-2">
                          <li>Appropriately synergize real-time leadership</li>
                          {" "}
                          <li>Rapidiously simplify extensive to data</li>
                          {" "}
                          <li>Synergistically envisioneer go forward</li>
                        </ul>
                      </div>
                    </div>
                    <div className="blog-details__bottom">
                      <div className="blog-details__tags">
                        <span>Posted In :</span>
                        <ul className="blog-details__tags">
                          <li>BUSINESS</li>
                          {" "}
                          <li>FINANCE</li>
                        </ul>
                      </div>
                      <div className="blog-details__social-list">
                        <span>Share:</span>
                        {" "}
                        <a href="https://www.facebook.com/">
                          <i className="fa-brands fa-facebook-f"></i>
                        </a>
                        {" "}
                        <a href="https://x.com/">
                          <i className="fa-brands fa-x-twitter"></i>
                        </a>
                        {" "}
                        <a href="https://www.pinterest.com/">
                          <i className="fa-brands fa-pinterest-p"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Comment One */}
                <div className="comment-one">
                  <h3 className="comment-one__title">1 Comment</h3>
                  <div className="comment-one__single">
                    <div className="comment-one__image">
                      <img src="/assets/images/blog/comment-1.png" alt="" />
                    </div>
                    <div className="comment-one__content">
                      <div className="title">
                        <h5>James Noel</h5>
                        <span>August 18, 2025</span>
                      </div>
                      <p>
                        Globally supply resource maximizing total linkage whereas seamless experiences resource sucking outsourcing before viral e-services
                      </p>
                      <a href="/blog-details" className="comment-one__btn">
                        <i className="fa-regular fa-share"></i>
                        <span className="btn-title">Reply</span>
                      </a>
                    </div>
                  </div>
                  <div className="comment-form">
                    <h3 className="comment-one__title">Add a Comment</h3>
                    <form id="comment-form" className="comment-form" action="https://formspree.io/f/mzbnjrnb" method="post">
                      <div className="row">
                        <div className="mb-20">
                          <textarea name="form_message" className="form-control" rows={6} placeholder="Write Comments..." />
                        </div>
                        <div className="col-sm-6">
                          <div className="mb-20">
                            <input name="form_name" className="form-control" type="text" placeholder="Your Name *" required />
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="mb-20">
                            <input name="form_email" className="form-control" type="email" placeholder="Enter E-Mail *" required />
                          </div>
                        </div>
                        <div className="mb-25">
                          <input name="form_subject" className="form-control" type="text" placeholder="Subject *" required />
                        </div>
                      </div>
                      <div className="mb-0">
                        <div className="form-group remember-check mb-0">
                          <input type="checkbox" id="remember-me" required />
                          {" "}
                          <label htmlFor="remember-me">{"Save my name & email in the Browser"}</label>
                        </div>
                        <button type="submit" className="theme-btn error bg-theme mt-25" data-loading-text="Please wait...">
                          <span className="link-effect">
                            <span className="btn-title">Submit Now</span>
                          </span>
                          <i className="fa-regular fa-arrow-right-long"></i>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4">
              <div className="sidebar-widget blog-sidebar pl-15 lg-pl-0">
                <div className="widget-box sidebar-search">
                  <form action="#" className="sidebar__search-form">
                    <input type="search" name="search" placeholder="Search..." required />
                    {" "}
                    <button type="submit">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                  </form>
                </div>
                <div className="sidebar-category-list">
                  <h4 className="sidebar-title">Category</h4>
                  <div className="widget-box">
                    <ul className="categories">
                      <li>
                        <a href="/blog-grid">
                          Finance Consulting{" "}
                          <span>(5)</span>
                        </a>
                      </li>
                      {" "}
                      <li>
                        <a href="/blog-grid">
                          Business Consulting{" "}
                          <span>(3)</span>
                        </a>
                      </li>
                      {" "}
                      <li>
                        <a href="/blog-grid">
                          Maketing{" "}
                          <span>(6)</span>
                        </a>
                      </li>
                      {" "}
                      <li>
                        <a href="/blog-grid">
                          Technology{" "}
                          <span>(4)</span>
                        </a>
                      </li>
                      {" "}
                      <li>
                        <a href="/blog-grid">
                          IT Solutions{" "}
                          <span>(2)</span>
                        </a>
                      </li>
                      {" "}
                      <li>
                        <a href="/blog-grid">
                          Artificial Intelligence{" "}
                          <span>(3)</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="sidebar-latest-posts">
                  <h4 className="sidebar-title">Latest Posts</h4>
                  <div className="widget-box">
                    <div className="latest-posts">
                      <div className="post">
                        <a href="#">
                          <img src="/assets/images/blog/latest-details01.webp" alt="Post Image" />
                        </a>
                        <div className="post-content">
                          <a href="#">How to Install Droip into Local WP Server?</a>
                          <p>August 17, 2025</p>
                        </div>
                      </div>
                      <div className="post">
                        <a href="#">
                          <img src="/assets/images/blog/latest-details02.webp" alt="Post Image" />
                        </a>
                        <div className="post-content">
                          <a href="#">10 Free SEO Marketing tools Growing Business</a>
                          <p>August 18, 2025</p>
                        </div>
                      </div>
                      <div className="post">
                        <a href="#">
                          <img src="/assets/images/blog/latest-details03.webp" alt="Post Image" />
                        </a>
                        <div className="post-content">
                          <a href="#">Most popular Promt for Sales Growth in 2025</a>
                          <p>August 19, 2025</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="sidebar-tags">
                  <h4 className="sidebar-title">Latest Posts</h4>
                  <div className="widget-box">
                    <div className="tag-list">
                      <span className="tag">BUSINESS</span>
                      {" "}
                      <span className="tag active">FINANCE</span>
                      {" "}
                      <span className="tag">DATA</span>
                      {" "}
                      <span className="tag">CORPORATE</span>
                      {" "}
                      <span className="tag">CONSULTING</span>
                      {" "}
                      <span className="tag">MARKETING</span>
                      {" "}
                      <span className="tag">TRADING</span>
                    </div>
                  </div>
                </div>
                <div className="sidebar-newsletter">
                  <h4 className="sidebar-title">Newsletter</h4>
                  <div className="widget-box mb-0">
                    <form className="newsletter-form" action="https://formspree.io/f/mzbnjrnb" method="post">
                      <div className="form-group">
                        <input type="email" name="email" className="email mb-0" placeholder="Enter email" autoComplete="on" required />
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
