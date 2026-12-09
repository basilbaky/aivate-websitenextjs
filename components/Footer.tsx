import { Fragment } from "react";
import { footerInfoLinks, services } from "@/lib/navigation";
import BrandLogo from "./BrandLogo";
import { SOCIAL_LINKS, SocialIcon, socialLabel } from "./SocialIcons";

export type FooterSpacing = "top" | "bottom";

const SPACING: Record<FooterSpacing, string> = {
  top: "mt-50",
  bottom: "mb-30 xxl-m-0",
};

const WAVE_PATHS = [
  "M420,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C514,6.5,518,4.7,528.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H420z",
  "M420,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C326,6.5,322,4.7,311.5,2.7C304.3,1.4,293.6-0.1,280,0c0,0,0,0,0,0v20H420z",
  "M140,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C234,6.5,238,4.7,248.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H140z",
  "M140,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C46,6.5,42,4.7,31.5,2.7C24.3,1.4,13.6-0.1,0,0c0,0,0,0,0,0l0,20H140z",
];

function LinkList({ title, links, delay }: { title: string; links: { label: string; href: string }[]; delay: string }) {
  return (
    <div className="col-lg-6 col-md-6 p-0 sm-pl-15">
      <div className="footer-widget wow fadeInUp" data-wow-delay={delay}>
        <h4 className="title">{title}</h4>
        <ul className="list-unstyled">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Address({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <div className={["recent-post-item", className].filter(Boolean).join(" ")}>
      <div className="recent-post-info">
        <p>
          <i className="fa-solid fa-location-dot"></i>{" "}
          {lines.map((line) => (
            // Fragments, not <span>: the theme styles spans inside .recent-post-item.
            <Fragment key={line}>
              {line} <br />
            </Fragment>
          ))}
        </p>
      </div>
    </div>
  );
}

export function ScrollToTop() {
  return (
    <div className="scrollToTop">
      <div className="arrowUp">
        <i className="fa-light fa-arrow-up"></i>
      </div>
      <div className="water" style={{ transform: "translate(0px, 40%)" }}>
        <svg viewBox="0 0 560 20" className="water_wave water_wave_back">
          <use href="#wave"></use>
        </svg>
        <svg viewBox="0 0 560 20" className="water_wave water_wave_front">
          <use href="#wave"></use>
        </svg>
        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 20" style={{ display: "none" }}>
          <symbol id="wave">
            {WAVE_PATHS.map((d) => (
              <path key={d} d={d} fill="#"></path>
            ))}
          </symbol>
        </svg>
      </div>
    </div>
  );
}

export default function Footer({ spacing = "top" }: { spacing?: FooterSpacing }) {
  return (
    <footer
      className={`footer-section z-1 br-30 xxl-br-0 pt-25 bg-dark position-relative mx-30 ${SPACING[spacing]} overflow-hidden`}
    >
      <div className="bg image mbm-screen">
        <img src="/assets/images/footer/hm1-bg01.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="footer-top space">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-4 col-sm-6 footer-brand">
              <div className="brand-info wow fadeInUp" data-wow-delay=".2s">
                <a href="/" className="footer-logo d-inline-block mb-20" aria-label="Aivate Technologies home">
                  <BrandLogo light lazy alt="" />
                </a>
                <div className="contact-info">
                  <div className="contact-item">
                    <h3 className="title">FREE CONVERSATION</h3>
                    <a href="mailto:info@aivatetch@gmail.com">
                      <i className="fa-sharp fa-light fa-envelope"></i> info@aivatetch@gmail.com
                    </a>
                  </div>
                  <div className="contact-item">
                    <h3 className="title">CALL US :</h3>
                    <a href="tel:+2269807754">
                      <i className="flaticon-phone"></i> 2269807754
                    </a>
                  </div>
                </div>
                <div className="social-links">
                  {SOCIAL_LINKS.map(({ network, href }, i) => (
                    <Fragment key={network}>
                      {i > 0 && " "}
                      <a href={href} className="social-icon" aria-label={socialLabel(network)}>
                        <SocialIcon network={network} />
                      </a>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4">
              <div className="row">
                <LinkList title="Information" links={footerInfoLinks} delay="0.4s" />
                <LinkList title="Services" links={services} delay="0.6s" />
              </div>
            </div>
            <div className="col-lg-1 md-d-none"></div>
            <div className="col-lg-3 col-md-4">
              <div className="footer-widget ml-0 mb-0 wow fadeInUp" data-wow-delay="0.8s">
                <h4 className="title">Our Location</h4>
                <Address lines={["1017 Western Rd,", "London,", "Ontario", "N6G 1G5"]} />
                <Address
                  className="mb--20"
                  lines={["43/1574, Kochappilly Rd,", "Kesaveeyam,", "Palarivattom,", "Kochi, Kerala 682025"]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="row gy-15">
            <div className="col-md-12 text-center">
              <div className="copyright wow fadeInUp" data-wow-delay=".3s">
                <p className="mb-0">
                  Copyright &copy; 2026{" "}
                  <a className="text-theme" href="#">
                    aivatetechnologies
                  </a>
                  . All Rights Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
