import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Service Details",
  // Theme template page with placeholder content: kept reachable, hidden from search.
  robots: { index: false, follow: true },
};

export default function ServiceDetailsPage() {
  return (
    <SiteShell wrapped>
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
                    <h2 className="title">Service Details</h2>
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
                        <a href="service.html">{" "}Services</a>
                      </li>
                      {" "}
                      <li>
                        <span>/</span>
                        {" "}Service Details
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
      {/* Start Service Details Section */}
      <section className="services-details space bg-light">
        <div className="container">
          <div className="row">
            <div className="col-xl-12 col-lg-12">
              <div className="services-details__content">
                <div className="image overlay-anim1">
                  <img className="br-10 w-100" src="/assets/images/service/details-img01.webp" alt="" />
                </div>
                <h3 className="title-two">Web and Mobile UI/UX Designing</h3>
                <p>
                  Phosfluorescently parallel task intermandated functionalities with virtual synergy. Uniquely syndicate products deliverables through viral core competencies. Phosfluorescently maximize process-centric modells principles relationships. Distinctively pursue diverse resources vis-a-vis pandemic innovation. Appropriately in corporate alignments for 24/365 systems.
                </p>
                <p className="mb-25">
                  Authoritatively plagiarize bricks-and-clicks infrastructures for turnkey niche markets. Holisticly are main{" "}
                  <br />
                  {" "}engage top-line web services whereas the fully tested intellectual capital. Compellingly incentivize creative{" "}
                  <br />
                  {" "}optimal results without impactful relationships.
                </p>
                <div className="row gy-30 align-items-center">
                  <div className="row service-details-box my-40  md-my-0 md-gy-30">
                    <div className="col-lg-6 col-md-6">
                      <div className="service-details-block">
                        <div className="inner-box d-flex align-items-center">
                          <div className="icon mr-20">
                            <img src="/assets/images/service/alam.webp" alt="" />
                          </div>
                          <h5 className="title my-0">
                            Real Time Tracking{" "}
                            <br />
                            {" "}Gaurantee
                          </h5>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                      <div className="service-details-block">
                        <div className="inner-box d-flex align-items-center">
                          <div className="icon bg-dark mr-20">
                            <img src="/assets/images/service/check.webp" alt="" />
                          </div>
                          <h5 className="title my-0">
                            Security Gaurantee{" "}
                            <br />
                            {" "}for Cargo Service
                          </h5>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3 className="title">What Benifits?</h3>
                  <p className="my-0">
                    Authoritatively plagiarize bricks-and-clicks infrastructures for turnkey niche markets. Holisticly are main{" "}
                    <br />
                    {" "}engage top-line web services whereas the fully tested intellectual capital. Compellingly incentivize creative{" "}
                    <br />
                    {" "}optimal results without impactful relationships.
                  </p>
                  <div className="row md-gy-30 align-items-center mt-30 md-mt-0 mb-40 md-mb-0">
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <div className="featured-list">
                        <ul className="list-style-1">
                          <li>
                            <span>
                              <img src="/assets/images/service/details-check.webp" alt="" />
                            </span>
                            {" "}Completely provide access to goal
                          </li>
                          {" "}
                          <li>
                            <span>
                              <img src="/assets/images/service/details-check.webp" alt="" />
                            </span>
                            {" "}Globally transform competitive
                          </li>
                          {" "}
                          <li>
                            <span>
                              <img src="/assets/images/service/details-check.webp" alt="" />
                            </span>
                            {" "}Monotonectally client’s focused
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <div className="featured-list">
                        <ul className="list-style-1">
                          <li>
                            <span>
                              <img src="/assets/images/service/details-check.webp" alt="" />
                            </span>
                            {" "}Completely provide access to goal
                          </li>
                          {" "}
                          <li>
                            <span>
                              <img src="/assets/images/service/details-check.webp" alt="" />
                            </span>
                            {" "}Globally transform competitive
                          </li>
                          {" "}
                          <li>
                            <span>
                              <img src="/assets/images/service/details-check.webp" alt="" />
                            </span>
                            {" "}Monotonectally client’s focused
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="row md-gy-30 align-items-center">
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <div className="details-image-box overlay-anim1">
                        <img className="img1 w-100 br-10" src="/assets/images/service/details-img02.webp" alt="" />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6">
                      <div className="details-image-box overlay-anim1">
                        <img className="img1 w-100 br-10" src="/assets/images/service/details-img03.webp" alt="" />
                      </div>
                    </div>
                  </div>
                  <div className="innerpage mt-70 sm-mt-30">
                    <h3 className="title mb-30 vxs-mb-25">Freequently Asked Question</h3>
                    <div className="tv-faq-section">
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
                            What type services you provides?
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
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
