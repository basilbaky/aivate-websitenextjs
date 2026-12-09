import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectPage() {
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
                        {" "}Projects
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
      {/* Project Section */}
      <section className="tv-project-section inner space bg-light">
        <div className="container">
          {/* Section Title */}
          <div className="title-wrap text-center" data-wow-duration="1.5s" data-wow-delay=".4s">
            <div className="sub-title-2 text-theme">
              <i className="fa-solid fa-circle-check"></i>
              Projects
            </div>
            <h2 className="sec-title">Selected Case Studies</h2>
            <p>Collaboratively disintermediate one to one new functionalities and long terms</p>
          </div>
          {/* Filter Buttons */}
          <div className="project-filter-buttons mb-40 mt-35">
            <ul className="menu-filtering">
              <li className="active" data-filter="*">All Case</li>
              {" "}
              <li data-filter=".design">Designing</li>
              {" "}
              <li data-filter=".development">Development</li>
              {" "}
              <li data-filter=".business">Business</li>
            </ul>
          </div>
          {/* Case Studies */}
          <div className="row gy-40 image_load">
            {/* Case 1 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item business design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project01.webp" alt="Business Development" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Webx - Websie Development</a>
                  </h4>
                  <div className="project-badge">
                    <span>DEVELOPMENT</span>
                    {" "}
                    <span>10 AUG, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 2 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item development finance">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project02.webp" alt="Marketing Strategy" />
                </div>
                <div className="project-info">
                  <div className="project-badge">
                    <h4 className="title">
                      <a href="/project-details">Care - 3D Beauty Mockup</a>
                    </h4>
                    <span>DESIGNING</span>
                    {" "}
                    <span>15 AUG, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 3 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item business development">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project03.webp" alt="Integrated Innovations" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Booky - Book Cover Design</a>
                  </h4>
                  <div className="project-badge">
                    <span>BUSINESS</span>
                    {" "}
                    <span>20 AUG, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 4 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item corporate design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project04.webp" alt="Risk Management" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Pack - Coffee Mug Design</a>
                  </h4>
                  <div className="project-badge">
                    <span>DESIGNING</span>
                    {" "}
                    <span>30 AUG, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 5 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item business design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project05.webp" alt="Growth Catalyst Initiative" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Landy - Web Landing Page</a>
                  </h4>
                  <div className="project-badge">
                    <span>DEVELOPMENT</span>
                    {" "}
                    <span>01 SEP, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 6 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item corporate design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project06.webp" alt="Digital Innovation Drive" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Pak - Box Packaging Mockup</a>
                  </h4>
                  <div className="project-badge">
                    <span>DESIGNING</span>
                    {" "}
                    <span>10 SEP, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 7 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item business design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project07.webp" alt="Financial Health Assessment" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Applio - Finance Apps Dev</a>
                  </h4>
                  <div className="project-badge">
                    <span>DEVELOPMENT</span>
                    {" "}
                    <span>20 SEP, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 8 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item development design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project08.webp" alt="Brand Evolution Project" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Cardex - Business Card</a>
                  </h4>
                  <div className="project-badge">
                    <span>BUSINESS</span>
                    {" "}
                    <span>01 OCT, 2025</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Case 9 */}
            <div className="col-lg-4 col-md-6 col-sm-6 grid-item business design">
              <div className="project-single-box">
                <div className="thumb">
                  <img className="img" src="/assets/images/project/project09.webp" alt="Management Mastery" />
                </div>
                <div className="project-info">
                  <h4 className="title">
                    <a href="/project-details">Beauty - Neilpolish Bottle</a>
                  </h4>
                  <div className="project-badge">
                    <span>DESIGNING</span>
                    {" "}
                    <span>10 OCT, 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="project-btn text-center">
            <a href="/project" className="theme-btn bg-theme error mt-80">
              <span className="link-effect">
                <span className="effect-1">Load More Items</span>
                {" "}
                <span className="effect-1">Load More Items</span>
              </span>
              {" "}
              <i className="fa-regular fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
