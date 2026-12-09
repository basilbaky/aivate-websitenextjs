import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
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
                    <h2 className="title">Contact Us</h2>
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
                        {" "}Contact Us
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
      {/* Contact Section */}
      <section className="tv-contact-section inner space bg-light">
        <div className="container">
          <div className="row gy-30">
            <div className="col-lg-5">
              <div className="contact-content-wrap">
                {/* Section Title */}
                <div className="title-wrap" data-wow-duration="1.5s" data-wow-delay=".4s">
                  <div className="sub-title-2 text-theme">
                    <i className="fa-solid fa-circle-check"></i>
                    Contact Us
                  </div>
                  <h2 className="sec-title">Feel Free to Get in Touch</h2>
                  <p>We’re always ready to helps your business. Let’s talk with us</p>
                </div>
                <div className="contact-info">
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fa-sharp fa-regular fa-location-dot"></i>
                    </div>
                    <div className="info">
                      <h4 className="title">Our Address</h4>
                      <p>1017 Western Rd, London, ON N6G 1G5</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fa-light fa-circle-phone"></i>
                    </div>
                    <div className="info">
                      <h4 className="title">Call us Anytime</h4>
                      <div className="content">
                        Consulting:{" "}
                        <a href="tel:+8801234567890">+880 123 (4567) 890</a>
                        <br />
                        {" "}Corporate:{" "}
                        <a href="tel:+995644356000">+99 564 (4356) 000</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="social-links">
                  <a href="#">
                    <span className="link-effect">
                      <span className="effect-1">Facebook</span>
                      {" "}
                      <span className="effect-1">Facebook</span>
                    </span>
                  </a>
                  {" "}
                  <a href="#">
                    <span className="link-effect">
                      <span className="effect-1">Twitter/X</span>
                      {" "}
                      <span className="effect-1">Twitter/X</span>
                    </span>
                  </a>
                  {" "}
                  <a href="#">
                    <span className="link-effect">
                      <span className="effect-1">LinkedIn</span>
                      {" "}
                      <span className="effect-1">LinkedIn</span>
                    </span>
                  </a>
                  {" "}
                  <a href="#">
                    <span className="link-effect">
                      <span className="effect-1">Instagram</span>
                      {" "}
                      <span className="effect-1">Instagram</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="contact-form">
                <h2 className="title mt--5 mb-35">Let’s Contact with us</h2>
                <form id="contact_form" className="contact_form" action="https://formspree.io/f/mzbnjrnb" method="post">
                  <div className="form-grid">
                    <div className="form-group">
                      <span className="icon">
                        <i className="fa-slab-press fa-regular fa-user"></i>
                      </span>
                      {" "}
                      <input type="text" id="fullName" name="name" placeholder="Your Name" required autoComplete="on" />
                    </div>
                    <div className="form-group">
                      <span className="icon">
                        <i className="fa-regular fa-envelope"></i>
                      </span>
                      {" "}
                      <input type="email" id="userEmail" name="email" placeholder="Email Address" required autoComplete="on" />
                    </div>
                  </div>
                  <div className="form-grid">
                    <div className="form-group">
                      <span className="icon">
                        <i className="fa-solid fa-phone"></i>
                      </span>
                      {" "}
                      <input type="text" id="phone" name="phone" placeholder="Phone No." required autoComplete="off" />
                    </div>
                    <div className="form-group">
                      <select className="custom-select" id="service" name="service" autoComplete="off" defaultValue="">
                        <option value="" disabled>What are you need?</option>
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
                  <div className="form-group terms">
                    <input type="checkbox" id="terms" required />
                    {" "}
                    <label htmlFor="terms">I agree to all terms and conditions.</label>
                  </div>
                  <button type="submit" className="theme-btn  mt-30" data-loading-text="Please wait...">
                    <span className="link-effect">
                      <span className="effect-1">Submit Now</span>
                      {" "}
                      <span className="effect-1">Submit Now</span>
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
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Map */}
      <div className="tv-contact-map">
        <div className="container-fluid p-0">
          <div className="row">
            {/* Map */}
            <div className="map-box">
              <iframe className="map-canvas" src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near" allowFullScreen loading="lazy"></iframe>
            </div>
          </div>
        </div>
      </div>
      {/* Branch Section */}
      <section className="tv-branch-section space bg-light">
        <div className="container">
          {/* Section Title */}
          <div className="title-wrap three text-center" data-wow-duration="1.5s" data-wow-delay=".4s">
            <div className="sub-title-2 text-theme">
              <i className="fa-solid fa-circle-check"></i>
              Our Branches
            </div>
            <h2 className="sec-title">Visit another branch Office</h2>
            <p>
              Collaboratively supply bricks-and-clicks metrics for maintainable users empowered best{" "}
              <br />
              {" "}reinvent unique value for just in time consult practices
            </p>
          </div>
          <div className="row gy-30">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="branch-single-box">
                <div className="image-box">
                  <div className="image">
                    <img src="/assets/images/resource/branch01.webp" alt="San Fransisco Head Quarters" />
                  </div>
                </div>
                <div className="branch-content">
                  <div className="branch-header">
                    <h4 className="location-name">San Fransisco</h4>
                    <p className="location-type">HEAD QUARTERS</p>
                  </div>
                  <div className="divider"></div>
                  <p className="address">1600/2 New elephant Rd, Sandigo - USA</p>
                  <div className="phone">
                    <a href="tel:+8801234567890">+880 123 (4567) 890</a>
                  </div>
                  <div className="email">
                    <a href="mailto:support.example@gmail.com">support.example@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="branch-single-box">
                <div className="image-box">
                  <div className="image">
                    <img src="/assets/images/resource/branch02.webp" alt="Salt Lake City" />
                  </div>
                </div>
                <div className="branch-content">
                  <div className="branch-header">
                    <h4 className="location-name">Salt Lake City</h4>
                    <p className="location-type">BRANCH OFFICE</p>
                  </div>
                  <div className="divider"></div>
                  <p className="address">1600/2 New elephant Rd, Sandigo - USA</p>
                  <div className="phone">
                    <a href="tel:+8801234567890">+880 123 (4567) 890</a>
                  </div>
                  <div className="email">
                    <a href="mailto:support.example@gmail.com">support.example@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="branch-single-box">
                <div className="image-box">
                  <div className="image">
                    <img src="/assets/images/resource/branch03.webp" alt="Los Angeles" />
                  </div>
                </div>
                <div className="branch-content">
                  <div className="branch-header">
                    <h4 className="location-name">Los Angeles</h4>
                    <p className="location-type">BRANCH OFFICE</p>
                  </div>
                  <div className="divider"></div>
                  <p className="address">1600/2 New elephant Rd, Sandigo - USA</p>
                  <div className="phone">
                    <a href="tel:+8801234567890">+880 123 (4567) 890</a>
                  </div>
                  <div className="email">
                    <a href="mailto:support.example@gmail.com">support.example@gmail.com</a>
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
