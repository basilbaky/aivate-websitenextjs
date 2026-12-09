import MainNav from "./MainNav";

function ArrowIcon() {
  return (
    <svg width="16" height="19" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2 6H10M10 6L6 2M10 6L6 10"
        stroke="#061153"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuToggle() {
  return (
    <div className="navbar-right d-inline-flex d-lg-none">
      <button className="menu-toggle sidebar-btn" type="button" aria-label="Open menu">
        <span className="line"></span> <span className="line"></span> <span className="line"></span>
      </button>
    </div>
  );
}

function Logo() {
  return (
    <div className="col-auto logo">
      <div className="header-logo">
        <a href="/">
          <img alt="logo" src="/assets/images/logo/logo.png" />{" "}
          <img alt="logo" src="/assets/images/logo/logo.png" />
        </a>
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <>
      <div className="loading-screen" id="loading-screen">
        <div className="preloader-close">x</div>
        <span className="loader"></span>
      </div>

      <header className="tv-header header-style1">
        <div className="header-top">
          <div className="inner-container">
            <div className="top-left">
              <ul className="list-style-1">
                <li>
                  <i className="fa-regular fa-house"></i>
                  1017 Western Rd, London, ON N6G 1G5
                </li>
                <li>
                  <a href="mailto:info@aivatech.com">
                    <i className="icon fa-regular fa-envelope"></i>
                    info@aivatech.com
                  </a>
                </li>
              </ul>
            </div>
            <div className="outer-box">
              <ul className="social-icon-one">
                <li>
                  <span className="menu-follow_title">Follow Us On :</span>
                </li>
                <li>
                  <a href="#" aria-label="Facebook">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a href="#" aria-label="LinkedIn">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                </li>
                <li>
                  <a href="#" aria-label="Instagram">
                    <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="main-wrapper">
          <div className="menu-area">
            <div className="row align-items-center justify-content-between">
              <Logo />
              <div className="col-auto nav-outer">
                <div className="nav-menu">
                  <nav className="main-menu d-none d-lg-inline-block">
                    <MainNav />
                  </nav>
                  <MenuToggle />
                </div>
              </div>
              <div className="col-auto header-right-wrapper">
                <div className="outer-box">
                  <a href="/contact" className="theme-btn">
                    <span className="link-effect">
                      <span className="effect-1">Let&apos;s Talk</span>{" "}
                      <span className="effect-1">Let&apos;s Talk</span>
                    </span>{" "}
                    <span className="arrow-all">
                      <i>
                        <ArrowIcon /> <ArrowIcon />
                      </i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Filled in by main.js (clones .main-menu .navigation) */}
      <div className="mobile-menu-wrapper">
        <div className="mobile-menu-area">
          <button className="menu-toggle" aria-label="Close menu">
            <i className="fas fa-times"></i>
          </button>
          <div className="mobile-logo">
            <a href="/">
              <img alt="Aivate" src="/assets/images/logo/logo.png" />
            </a>
          </div>
          <div className="mobile-menu">
            <ul className="navigation clearfix"></ul>
          </div>
          <ul className="contact-list-one">
            <li>
              <div className="contact-info-box">
                <span className="icon fa-solid fa-phone"></span> <span className="title">Call Us Anytime</span>{" "}
                <a href="tel:+012-345-6789">2669807754</a>
              </div>
            </li>
            <li>
              <div className="contact-info-box">
                <span className="icon fa-light fa-envelope"></span> <span className="title">Email Us</span>{" "}
                <a href="mailto:info@aivatetech.com">info@aivatetech.com</a>
              </div>
            </li>
          </ul>
          <ul className="social-links">
            <li>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
            </li>
            <li>
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
            </li>
            <li>
              <a href="#" aria-label="Pinterest">
                <i className="fab fa-pinterest"></i>
              </a>
            </li>
            <li>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Navigation filled in by main.js */}
      <div className="sticky-header">
        <div className="container">
          <div className="menu-area">
            <div className="row align-items-center justify-content-between">
              <Logo />
              <div className="col-auto nav-menu">
                <nav className="main-menu d-none d-lg-inline-block">
                  <ul className="navigation clearfix"></ul>
                </nav>
                <MenuToggle />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
