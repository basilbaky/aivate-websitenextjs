import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "SNIP: Cloud Cost Optimisation for AWS, Azure & GCP",
  description:
    "SNIP by CloudNate, offered by Aivate, scans AWS, Azure and Google Cloud accounts and shows what to cut, resize or remove, and how much you will save.",
  path: "/products/snip",
  keywords: ["cloud cost optimisation","AWS cost reduction","FinOps tool","Azure cost savings"],
});

export default function SnipPage() {
  return (
    <SiteShell>
      <main className="cloud-page dt-page sn-page">
        <section className="cl-hero">
          <div className="container">
            <div className="cl-hero-grid">
              <div>
                <span className="cl-pill">
                  <i className="fa-solid fa-circle-check"></i>
                  {" "}SNIP
                </span>
                <h1>
                  Find cloud savings you can act on.{" "}
                  <span>In minutes.</span>
                </h1>
                <p>
                  SNIP scans an AWS, Azure, or Google Cloud account and shows what to cut, resize, or remove, and where the bill can come down.
                </p>
                <div className="cl-actions">
                  <a className="cl-btn" href="/contact">
                    See a scan{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="cl-btn cl-btn-ghost" href="/contact">Talk with us</a>
                </div>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>SNIP</strong>
                    <span>Sample view</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Idle compute</b>
                      <small>Running with nothing on it</small>
                    </div>
                    <em>Resize</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Unattached storage</b>
                      <small>Kept after the workload moved</small>
                    </div>
                    <em>Remove</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Oversized database</b>
                      <small>Larger than the traffic needs</small>
                    </div>
                    <em>Cut</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Environment left on</b>
                      <small>Still billed after the work stopped</small>
                    </div>
                    <em>Review</em>
                  </div>
                </div>
              </div>
            </div>
            <div className="dt-features cols-4">
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-scissors"></i>
                <div>
                  <strong>Cut</strong>
                  <span>Spend that is larger than the workload.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-down-left-and-up-right-to-center"></i>
                <div>
                  <strong>Resize</strong>
                  <span>Resources that can be smaller and still do the job.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-trash-can"></i>
                <div>
                  <strong>Remove</strong>
                  <span>What is still billed after nobody is using it.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-cloud"></i>
                <div>
                  <strong>Three clouds</strong>
                  <span>AWS, Azure, and Google Cloud in one read.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">The bill</span>
              <h2>Cloud bills keep growing. Nobody knows why.</h2>
              <p>
                The invoice arrives. The reason for each line does not. SNIP is the list of what to look at first.
              </p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <strong>Idle resources</strong>
                <span>Paid for, and not doing work.</span>
              </article>
              <article>
                <strong>Oversized machines</strong>
                <span>More capacity than the workload uses.</span>
              </article>
              <article>
                <strong>Forgotten services</strong>
                <span>Left on after the project moved on.</span>
              </article>
              <article>
                <strong>No clear owner</strong>
                <span>A line on the bill that nobody will claim.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section">
          <div className="container">
            <div className="dt-next">
              <div>
                <span className="cl-kicker">What you get</span>
                <h2>Clarity, and savings you can act on.</h2>
                <p>
                  Each item says what it is, why it is on the bill, and the action to take. The team decides what to change.
                </p>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}What to cut
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}What to resize
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}What to remove
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The reason, written next to the item
                  </li>
                </ul>
                <a className="cl-btn" href="/contact">
                  See a scan{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>Recommendations</strong>
                    <span>Sample view</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Compute</b>
                      <small>Three sizes larger than the traffic</small>
                    </div>
                    <em>Cut</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Storage</b>
                      <small>Disks with no instance attached</small>
                    </div>
                    <em>Remove</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Database</b>
                      <small>A tier the queries do not need</small>
                    </div>
                    <em>Resize</em>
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
              <h2>From the account to a list you can use.</h2>
            </div>
            <div className="sn-steps">
              <article className="cl-card">
                <span className="cl-no">01</span>
                <h3>Connect</h3>
                <p>The AWS, Azure, or Google Cloud account you want read.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">02</span>
                <h3>Scan</h3>
                <p>SNIP looks for what is idle, oversized, or no longer needed.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">03</span>
                <h3>Review</h3>
                <p>A list with the action and the reason, not a raw invoice.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">04</span>
                <h3>Act</h3>
                <p>The team changes what it agrees with. SNIP does not change the account by itself.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="sn-value">
              <div>
                <span className="cl-kicker">The result</span>
                <h2>Turn the cloud bill into a decision.</h2>
                <p>
                  The scan is useful when someone can see what to do next. That is the page SNIP is for.
                </p>
                <a className="cl-btn" href="/contact">
                  Talk with us{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="sn-sample" aria-hidden="true">
                <strong>Sample of a scan</strong>
                {" "}
                <span>Illustrative. Not a customer result.</span>
                <ul>
                  <li>
                    Idle compute{" "}
                    <b>Resize</b>
                  </li>
                  {" "}
                  <li>
                    Unattached disks{" "}
                    <b>Remove</b>
                  </li>
                  {" "}
                  <li>
                    Oversized database{" "}
                    <b>Cut</b>
                  </li>
                  {" "}
                  <li>
                    Environment left running{" "}
                    <b>Review</b>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">What it covers</span>
                <h2>A list a team can work from.</h2>
              </div>
              <p>Built for the people who own the account and the people who read the invoice.</p>
            </div>
            <div className="cl-grid seo-caps">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-server"></i>
                </span>
                <div>
                  <h3>Idle compute</h3>
                  <p>Machines and services that are on and unused.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-database"></i>
                </span>
                <div>
                  <h3>Right size</h3>
                  <p>Databases and instances larger than the work.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-hard-drive"></i>
                </span>
                <div>
                  <h3>Leftover storage</h3>
                  <p>Disks and snapshots that no longer belong to a workload.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-brands fa-aws"></i>
                </span>
                <div>
                  <h3>AWS</h3>
                  <p>A read of the account you connect.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-cloud"></i>
                </span>
                <div>
                  <h3>Azure and Google Cloud</h3>
                  <p>The same kind of list on the other two clouds.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-list-check"></i>
                </span>
                <div>
                  <h3>An action on each line</h3>
                  <p>Cut, resize, or remove, with the reason beside it.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">Who uses it</span>
                <h2>The people who live with the bill.</h2>
              </div>
              <p>One scan, read by the team that runs the cloud and the team that pays for it.</p>
            </div>
            <div className="sn-uses">
              <article className="dt-feature">
                <i className="fa-solid fa-gears"></i>
                <strong>Operations</strong>
                <span>What is still running, and what can stop.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-file-invoice-dollar"></i>
                <strong>Finance</strong>
                <span>A reason next to the lines that grew.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-code"></i>
                <strong>Product teams</strong>
                <span>Environments left on after a release.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-layer-group"></i>
                <strong>More than one cloud</strong>
                <span>AWS, Azure, and Google Cloud, not three separate hunts.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">Questions</span>
              <h2>Questions we hear before the first scan.</h2>
            </div>
            <div className="seo-faq">
              <details open>
                <summary>Which clouds does SNIP read?</summary>
                <p>AWS, Azure, and Google Cloud. You connect the account you want scanned.</p>
              </details>
              <details>
                <summary>What does the scan tell us?</summary>
                <p>What you can cut, resize, or remove, and why that item is on the bill.</p>
              </details>
              <details>
                <summary>Will it change the account by itself?</summary>
                <p>No. SNIP shows the action. Someone on your team decides what to change.</p>
              </details>
              <details>
                <summary>How do we start?</summary>
                <p>We connect the account, run the scan, and walk the list with you.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
