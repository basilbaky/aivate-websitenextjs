import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Project Details",
  // Theme template page with placeholder content: kept reachable, hidden from search.
  robots: { index: false, follow: true },
};

export default function ProjectDetailsPage() {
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
                    <h2 className="title">Projects</h2>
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
                        <a href="/portfolio">{" "}Projects</a>
                      </li>
                      {" "}
                      <li>
                        <span>/</span>
                        {" "}Project Details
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
      {/* Project Details Section */}
      <section className="project-details space bg-light">
        <div className="container">
          <div className="row gy-30">
            <div className="col-xl-4 col-lg-4">
              <div className="project-sidebar">
                <div className="sidebar-widget">
                  <div className="widget-box project-details-box">
                    <h4 className="title">Project Details</h4>
                    <div className="content">
                      <ul>
                        <li>
                          <strong>Clients :</strong>
                          {" "}Theme Vally
                        </li>
                        {" "}
                        <li>
                          <strong>Start Date :</strong>
                          {" "}01 August, 2025
                        </li>
                        {" "}
                        <li>
                          <strong>End Date :</strong>
                          {" "}10 October, 2025
                        </li>
                        {" "}
                        <li>
                          <strong>Tags :</strong>
                          {" "}Finance, Marketing
                        </li>
                        {" "}
                        <li>
                          <strong>Duration :</strong>
                          {" "}03 months
                        </li>
                        {" "}
                        <li>
                          <strong>Client Website :</strong>
                          {" "}
                          <a href="http://www.themevally.com" target="_blank">www.themevally.com</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="widget-box consulting-box bg-dark">
                    <div className="bg image">
                      <img src="/assets/images/project/details-bg.webp" alt="" />
                    </div>
                    <div className="inner-box">
                      <div className="icon">
                        <img src="/assets/images/project/details-icon.webp" alt="" />
                      </div>
                      <h4 className="title">Need any Project? Contact Us</h4>
                      <p className="text">Professionally reintermediate technics Credibly pontificate turnkey</p>
                      <a href="/contact" className="theme-btn mt-40 br-30">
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
            </div>
            <div className="col-xl-8 col-lg-8">
              <div className="project-details__content">
                <div className="row">
                  <div className="col-xl-12">
                    <div className="details__content-right">
                      <div className="details-image br-10 overflow-hidden mb-30 overlay-anim4">
                        <img src="/assets/images/project/details-img01.webp" alt="" />
                      </div>
                      <h3 className="title">Webx - Modern Website</h3>
                      <p className="mb-15">
                        Phosfluorescently parallel task intermandated functionalities with virtual synergy. Uniquely syndicate products deliverables through viral core competencies. Phosfluorescently maximize process-centric modells principles relationships. Distinctively pursue diverse resources vis-a-vis pandemic innovation. Appropriately in corporate alignments for 24/365 systems.
                      </p>
                      <p className="mb-40">
                        Authoritatively plagiarize bricks-and-clicks infrastructures for turnkey niche markets. Holisticly are main engage top-line web services whereas the fully tested intellectual capital. Compellingly incentivize creative optimal results without impactful relationships.
                      </p>
                      <h3 className="title">Projects Benifits</h3>
                      <p className="mb-25">
                        Phosfluorescently maximize process-centric modells principles deliverables through viral core competencies. relationships. Distinctively pursue diverse resources vis-a-vis pandemic
                      </p>
                      <div className="featured-list mb-35">
                        <ul className="list-style-1">
                          <li>Communities without error-free manufactured products</li>
                          {" "}
                          <li>Interactively mesh prospective outsourcing without</li>
                          {" "}
                          <li>Conveniently engage go forward mindshare and enterprise</li>
                          {" "}
                          <li>Quickly innovate efficient ideas for top-line web</li>
                        </ul>
                      </div>
                      <div className="row gy-30 align-items-center mb-50">
                        <div className="col-lg-6 col-md-6 col-sm-6">
                          <div className="details-image-box overlay-anim1">
                            <img className="img1" src="/assets/images/project/details-img02.webp" alt="" />
                            <h5 className="title">Competitor Research</h5>
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-6">
                          <div className="details-image-box overlay-anim1">
                            <img className="img1" src="/assets/images/project/details-img03.webp" alt="" />
                            <h5 className="title">Curent Market Analysis</h5>
                          </div>
                        </div>
                      </div>
                      <h3 className="title">Complete Result</h3>
                      <p>
                        Conveniently extend vertical benefits and go forward processes. Holisticly impact alternative e-commerce through 24/365 paradigms. Enthusiastically e-enable goal-oriented value with equity invested methods of empowerment. Phosfluorescently productivate state new markets.
                      </p>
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
                    <div className="project-details__bottom">
                      <div className="project-details__tags">
                        <span>Tags:</span>
                        <ul className="project-details__tags">
                          <li>Marketing</li>
                          {" "}
                          <li>designing</li>
                        </ul>
                      </div>
                      <div className="project-details__social-list">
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
                    <div className="details__pagination-box">
                      <ul className="details__pagination">
                        <li className="previous">
                          <a href="#" aria-label="Previous">
                            <i className="fa-light fa-arrow-left-long"></i>
                            <span>Previous Projects</span>
                          </a>
                        </li>
                        {" "}
                        <li className="next">
                          <a href="#" aria-label="Next">
                            <span>Next Projects</span>
                            <i className="fa-light fa-arrow-right-long"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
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
    </SiteShell>
  );
}
