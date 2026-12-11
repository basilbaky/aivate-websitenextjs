import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "VOLT: AI Load Measurement",
  description:
    "VOLT by CloudNate, offered by Aivate, measures every load in real time with AI-powered precision, replacing manual measurement with one reliable number.",
  path: "/products/volt",
  keywords: ["AI load measurement","volume measurement AI","logistics AI"],
});

export default function VoltPage() {
  return (
    <SiteShell>
      <main className="cloud-page dt-page sn-page">
        <section className="cl-hero">
          <div className="container">
            <div className="cl-hero-grid">
              <div>
                <span className="cl-pill">
                  <i className="fa-solid fa-circle-check"></i>
                  {" "}VOLT
                </span>
                <h1>
                  See your load{" "}
                  <span>clearly.</span>
                </h1>
                <p>
                  Manual measurement slows you down. Inconsistent data costs you money. VOLT replaces both with a real-time reading of the load moving through the operation.
                </p>
                <div className="cl-actions">
                  <a className="cl-btn" href="/contact">
                    See a reading{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="cl-btn cl-btn-ghost" href="/contact">Talk with us</a>
                </div>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>VOLT</strong>
                    <span>Sample view</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Volume</b>
                      <small>Read from the load, not estimated</small>
                    </div>
                    <em>Live</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Footprint</b>
                      <small>How the load sits in the space</small>
                    </div>
                    <em>Measure</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Fit</b>
                      <small>What still has room in the shipment</small>
                    </div>
                    <em>Use</em>
                  </div>
                </div>
              </div>
            </div>
            <div className="dt-features cols-4">
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-camera"></i>
                <div>
                  <strong>Real time</strong>
                  <span>A reading while the load is in front of you.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-cube"></i>
                <div>
                  <strong>Volume</strong>
                  <span>The space the load actually takes.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-scale-balanced"></i>
                <div>
                  <strong>Fewer disputes</strong>
                  <span>One reading the team can share.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-truck"></i>
                <div>
                  <strong>The shipment</strong>
                  <span>Load what fits, instead of guessing.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">The problem</span>
              <h2>Manual measurement slows you down.</h2>
              <p>A tape, a guess, and a number that changes depending on who measured it.</p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <strong>Manual estimates</strong>
                <span>Slow, and different every time.</span>
              </article>
              <article>
                <strong>Inconsistent data</strong>
                <span>Two readings of the same load.</span>
              </article>
              <article>
                <strong>Higher shipping cost</strong>
                <span>Space paid for because the number was wrong.</span>
              </article>
              <article>
                <strong>No shared record</strong>
                <span>Nothing the next person can check.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section">
          <div className="container">
            <div className="dt-next">
              <div>
                <span className="cl-kicker">The reading</span>
                <h2>Load volume, measured instead of estimated.</h2>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Volume from the load in front of you
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A footprint the team can share
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}One number for the floor and the office
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The same reading on the next shipment
                  </li>
                </ul>
                <a className="cl-btn" href="/contact">
                  See a reading{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>VOLT</strong>
                    <span>Sample view</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>This load</b>
                      <small>Captured as it sits</small>
                    </div>
                    <em>Live</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Volume</b>
                      <small>The space it takes</small>
                    </div>
                    <em>Read</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Room left</b>
                      <small>What still fits in the shipment</small>
                    </div>
                    <em>Fit</em>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">How it works</span>
              <h2>From capture to a number the team can use.</h2>
            </div>
            <div className="sn-steps">
              <article className="cl-card">
                <span className="cl-no">01</span>
                <h3>Capture</h3>
                <p>The load, as it sits, without a tape measure.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">02</span>
                <h3>Measure</h3>
                <p>Volume and footprint from that capture.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">03</span>
                <h3>Read</h3>
                <p>A result the floor and the office can both see.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">04</span>
                <h3>Use it</h3>
                <p>Load, receive, or dispute from the same number.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">Where it runs</span>
                <h2>From the warehouse to the road.</h2>
              </div>
              <p>Wherever a load is received, moved, or sent.</p>
            </div>
            <div className="sn-uses">
              <article className="dt-feature">
                <i className="fa-solid fa-warehouse"></i>
                <strong>Inbound</strong>
                <span>Know what arrived before it is put away.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-boxes-stacked"></i>
                <strong>Outbound</strong>
                <span>See what fits before the doors close.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-right-left"></i>
                <strong>Cross-dock</strong>
                <span>A reading that does not wait for a manual check.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-road"></i>
                <strong>Last mile</strong>
                <span>The same measure when the load leaves the building.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">The difference</span>
              <h2>One load. Two ways of knowing it.</h2>
            </div>
            <div className="sm-pair">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-ruler"></i>
                </span>
                <h3>By hand</h3>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A tape and a guess
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A number that changes with the person
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A dispute with nothing to show
                  </li>
                </ul>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-cube"></i>
                </span>
                <h3>With VOLT</h3>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A reading of the load in front of you
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Volume the team can share
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The same number for the next shipment
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">Features</span>
                <h2>What the floor actually uses.</h2>
              </div>
              <p>A reading is only useful if the next person can see it.</p>
            </div>
            <div className="cl-grid seo-caps">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-bolt"></i>
                </span>
                <div>
                  <h3>Real-time measurement</h3>
                  <p>Taken while the load is there.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-cube"></i>
                </span>
                <div>
                  <h3>Volume</h3>
                  <p>The space the load takes, not a guess.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-handshake"></i>
                </span>
                <div>
                  <h3>One shared number</h3>
                  <p>Fewer arguments about which reading was right.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-truck"></i>
                </span>
                <div>
                  <h3>The shipment</h3>
                  <p>Load against the space you actually have.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-warehouse"></i>
                </span>
                <div>
                  <h3>Receiving</h3>
                  <p>Know the load before it is put away.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-clock-rotate-left"></i>
                </span>
                <div>
                  <h3>A record</h3>
                  <p>The reading stays with that load.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">Questions</span>
              <h2>Questions from the floor.</h2>
            </div>
            <div className="seo-faq">
              <details open>
                <summary>What does VOLT replace?</summary>
                <p>Manual measurement and the inconsistent numbers that come with it.</p>
              </details>
              <details>
                <summary>When is the reading taken?</summary>
                <p>In real time, while the load is moving through the operation.</p>
              </details>
              <details>
                <summary>Who uses the number?</summary>
                <p>The people loading, receiving, and checking the shipment. One reading, shared.</p>
              </details>
              <details>
                <summary>Does it change how we ship by itself?</summary>
                <p>No. It gives the measure. The team decides how to load.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
