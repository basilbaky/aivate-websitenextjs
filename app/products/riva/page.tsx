import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "RIVA: AI Video Monitoring for Existing Cameras",
  description:
    "RIVA by CloudNate, offered by Aivate, watches the cameras you already have and alerts the right people when a moment needs attention.",
  path: "/products/riva",
  keywords: ["AI video monitoring","AI CCTV analytics","computer vision alerts"],
});

export default function RivaPage() {
  return (
    <SiteShell>
      <main className="cloud-page dt-page sn-page">
        <section className="cl-hero">
          <div className="container">
            <div className="cl-hero-grid">
              <div>
                <span className="cl-pill">
                  <i className="fa-solid fa-circle-check"></i>
                  {" "}RIVA
                </span>
                <h1>
                  Your cameras see everything.{" "}
                  <span>We make them understand.</span>
                </h1>
                <p>
                  The cameras are already recording. RIVA watches the feed and tells the people you name when a moment needs them.
                </p>
                <div className="cl-actions">
                  <a className="cl-btn" href="/contact">
                    See it on a feed{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="cl-btn cl-btn-ghost" href="/contact">Talk with us</a>
                </div>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>RIVA</strong>
                    <span>Sample events</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Person in a zone</b>
                      <small>A place the team marked</small>
                    </div>
                    <em>See</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Aisle blocked</b>
                      <small>Something left where work needs to pass</small>
                    </div>
                    <em>Understand</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Alert sent</b>
                      <small>To the people named for that site</small>
                    </div>
                    <em>Act</em>
                  </div>
                </div>
              </div>
            </div>
            <div className="dt-features cols-4">
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-eye"></i>
                <div>
                  <strong>See</strong>
                  <span>The moment, on the cameras you already have.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-brain"></i>
                <div>
                  <strong>Understand</strong>
                  <span>What in the scene is worth a person.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-bell"></i>
                <div>
                  <strong>Act</strong>
                  <span>An alert while the moment still matters.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-video"></i>
                <div>
                  <strong>Your cameras</strong>
                  <span>The feed you already record.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">The gap</span>
              <h2>Your cameras record it. Nobody acts on it.</h2>
              <p>
                A wall of screens is not a plan. The useful moment is the one a person can still do something about.
              </p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <strong>Hours of footage</strong>
                <span>Recorded, and reviewed only after the fact.</span>
              </article>
              <article>
                <strong>Someone watching screens</strong>
                <span>Attention slips. The moment does not.</span>
              </article>
              <article>
                <strong>No named owner</strong>
                <span>The event happened, and nobody was told.</span>
              </article>
              <article>
                <strong>Nothing to look back on</strong>
                <span>The clip and the reason are not kept together.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section">
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">How it works</span>
              <h2>See. Understand. Act.</h2>
            </div>
            <div className="sn-steps">
              <article className="cl-card">
                <span className="cl-no">01</span>
                <h3>See</h3>
                <p>The cameras you already run, pointed at the places that matter.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">02</span>
                <h3>Understand</h3>
                <p>The scene, against what you told RIVA to watch for.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">03</span>
                <h3>Alert</h3>
                <p>The people you named, while there is still time to respond.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">04</span>
                <h3>Review</h3>
                <p>The moment and the clip, kept so the team can look back.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">Your site</span>
                <h2>Configured for the place you run.</h2>
              </div>
              <p>
                Not a generic list of every camera on earth. The zones and the events you care about.
              </p>
            </div>
            <div className="sn-uses">
              <article className="dt-feature">
                <i className="fa-solid fa-warehouse"></i>
                <strong>Floor and aisle</strong>
                <span>A blocked path, or a person where the work should be clear.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-door-open"></i>
                <strong>Door and gate</strong>
                <span>Left open, or used when it should be quiet.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-clock"></i>
                <strong>After hours</strong>
                <span>Movement when the site should be still.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-user-check"></i>
                <strong>A person decides</strong>
                <span>RIVA points at the moment. Someone on the team acts.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">The difference</span>
              <h2>Watching screens is not a strategy.</h2>
            </div>
            <div className="sm-pair">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-tv"></i>
                </span>
                <h3>A person on the monitors</h3>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Attention fades across a wall of feeds
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The review happens after the moment
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The clip is hard to find later
                  </li>
                </ul>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-bell"></i>
                </span>
                <h3>With RIVA</h3>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The feed is watched for what you defined
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The alert goes to a named person
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The moment is kept with the clip
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">See. Understand. Act.</span>
              <h2>Three moves, on the cameras you already have.</h2>
            </div>
            <div className="cl-grid">
              <article className="cl-card">
                <span className="cl-no">01</span>
                <h3>See</h3>
                <p>The feed that is already recording the floor, the door, or the yard.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">02</span>
                <h3>Understand</h3>
                <p>Matched to the zones and events you said matter.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">03</span>
                <h3>Act</h3>
                <p>An alert to a named person, with the clip kept for review.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">What it watches for</span>
                <h2>The moments worth a person.</h2>
              </div>
              <p>Not every frame. The events you configure for that site.</p>
            </div>
            <div className="cl-grid seo-caps">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-person"></i>
                </span>
                <div>
                  <h3>A person in a zone</h3>
                  <p>Somewhere the team marked as restricted or quiet.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-boxes-stacked"></i>
                </span>
                <div>
                  <h3>A blocked aisle</h3>
                  <p>Something left where work needs to pass.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-door-open"></i>
                </span>
                <div>
                  <h3>A door left open</h3>
                  <p>After it should have closed.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-moon"></i>
                </span>
                <div>
                  <h3>After hours</h3>
                  <p>Movement when the site should be still.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-car"></i>
                </span>
                <div>
                  <h3>A vehicle at a gate</h3>
                  <p>Arrival where someone should know.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-bell"></i>
                </span>
                <div>
                  <h3>The alert</h3>
                  <p>Sent to the people you named, with the clip.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">Questions</span>
              <h2>Questions we get on the first call.</h2>
            </div>
            <div className="seo-faq">
              <details open>
                <summary>Do we replace our cameras?</summary>
                <p>No. RIVA works with the cameras that are already recording.</p>
              </details>
              <details>
                <summary>Who gets the alert?</summary>
                <p>The people you name for that site and that kind of event.</p>
              </details>
              <details>
                <summary>Can we review what happened?</summary>
                <p>Yes. The moment and the clip stay together so the team can look back.</p>
              </details>
              <details>
                <summary>Does someone still need to decide?</summary>
                <p>Yes. RIVA points at the moment. A person decides what to do.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
