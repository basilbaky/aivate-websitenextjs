import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

const seo = pageMetadata({
  title: "Blog: AI, SEO, Web Design & Marketing Tips",
  description:
    "The Aivate Technologies blog: practical advice on AI, websites, SEO, paid ads, social media, cloud and ERP for growing businesses.",
  path: "/blog",
  keywords: ["digital marketing blog","AI marketing blog","SEO tips"],
});

// Still theme placeholder posts: hidden from search, menus and the sitemap until real articles exist.
export const metadata = { ...seo, robots: { index: false, follow: true } };

export default function BlogGridPage() {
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
                    <h2 className="title">Blog</h2>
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
                        {" "}Blog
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
      {/* Blog Section */}
      <div className="tv-blog-section space bg-color2">
        <div className="container">
          <div className="row gy-25">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog/blog01.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      16 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog/sample-post">
                        Top 10 Most Popular Tools{" "}
                        <br />
                        {" "}For Marketing
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog/sample-post" className="continue-reading">Explore More</a>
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
                    <img src="/assets/images/blog/blog02.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      17 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog/sample-post">
                        Business Growing Tips for{" "}
                        <br />
                        {" "}Sales Globally
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog/sample-post" className="continue-reading">Explore More</a>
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
                    <img src="/assets/images/blog/blog03.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      29 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog/sample-post">
                        Installation Sales Navigator{" "}
                        <br />
                        Extension on Chrome
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog/sample-post" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(7) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog/blog-grid01.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      17 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog/sample-post">
                        How to Install Droip into{" "}
                        <br />
                        {" "}Local WP Server?
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog/sample-post" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(7) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog/blog-grid02.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      18 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog/sample-post">
                        10 Free SEO Marketing tools{" "}
                        <br />
                        {" "}Growing Business
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog/sample-post" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(7) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <article className="blog-single-box">
                <div className="inner-box">
                  <div className="blog-image">
                    <img src="/assets/images/blog/blog-grid03.webp" alt="Blog Image" />
                    <div className="category-tag">
                      <span></span>
                      19 Aug, 2025
                    </div>
                  </div>
                  <div className="blog-content">
                    <h4 className="title">
                      <a href="/blog/sample-post">
                        Most popular Promt for Sales
                        <br />
                        Growth in 2025
                      </a>
                    </h4>
                    <div className="pt-25 pb-30">
                      <div className="border dark"></div>
                    </div>
                    <div className="blog-meta">
                      <a href="/blog/sample-post" className="continue-reading">Explore More</a>
                      {" "}
                      <span>(7) Comments</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
          <ul className="pagination-menu mt-80 vxs-mt-40 text-center">
            <li>
              <a href="#" className="current">1</a>
            </li>
            {" "}
            <li>
              <a href="#">2</a>
            </li>
            {" "}
            <li>
              <a href="#">3</a>
            </li>
            {" "}
            <li>
              <a href="#">
                <span className="icon fa-light fa-arrow-right-long"></span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </SiteShell>
  );
}
