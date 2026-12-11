import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "CHMP: Penetration Testing Notes & Reporting",
  description:
    "CHMP by CloudNate, offered by Aivate, keeps security testing notes, evidence and the final report together, cutting the copy-paste out of pentest reporting.",
  path: "/products/chmp",
  keywords: ["pentest reporting tool","security testing workspace","penetration testing notes"],
});

export default function ChmpPage() {
  return (
    <SiteShell>
      <main className="cloud-page dt-page sn-page">
        <section className="cl-hero">
          <div className="container">
            <div className="cl-hero-grid">
              <div>
                <span className="cl-pill">
                  <i className="fa-solid fa-circle-check"></i>
                  {" "}CHMP
                </span>
                <h1>
                  Security testing,{" "}
                  <span>without the documentation chaos.</span>
                </h1>
                <p>
                  One tool for scanning. Another for notes. Screenshots on the side. CHMP keeps the work and the report in one place.
                </p>
                <div className="cl-actions">
                  <a className="cl-btn" href="/contact">
                    See the workbench{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="cl-btn cl-btn-ghost" href="/contact">Talk with us</a>
                </div>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>CHMP</strong>
                    <span>Sample engagement</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Finding</b>
                      <small>Noted where the test happened</small>
                    </div>
                    <em>Capture</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Evidence</b>
                      <small>Kept with the note, not in another folder</small>
                    </div>
                    <em>Attach</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Report</b>
                      <small>Written from the work, not retyped</small>
                    </div>
                    <em>Export</em>
                  </div>
                </div>
              </div>
            </div>
            <div className="dt-features cols-4">
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-crosshairs"></i>
                <div>
                  <strong>One workbench</strong>
                  <span>The test and the notes stay together.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-camera"></i>
                <div>
                  <strong>Evidence</strong>
                  <span>Screenshots next to the finding.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-file-lines"></i>
                <div>
                  <strong>The report</strong>
                  <span>Less copy and paste at the end.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-users"></i>
                <div>
                  <strong>The team</strong>
                  <span>A record more than one person can follow.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">The mess</span>
              <h2>The test is in one place. The write-up is in five.</h2>
              <p>
                Terminals, PDFs, spreadsheets, and tickets. The finding is real. The path to the report is the slow part.
              </p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <strong>Another tool for notes</strong>
                <span>The scan and the write-up never meet.</span>
              </article>
              <article>
                <strong>Loose screenshots</strong>
                <span>Evidence saved somewhere else.</span>
              </article>
              <article>
                <strong>Manual reports</strong>
                <span>The same text, typed again at the end.</span>
              </article>
              <article>
                <strong>Copy and paste</strong>
                <span>Between the terminal, the sheet, and the ticket.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section">
          <div className="container">
            <div className="dt-next">
              <div>
                <span className="cl-kicker">The workbench</span>
                <h2>The test, the note, and the evidence in one place.</h2>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Scope written once
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Findings noted while you are still in the test
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Screenshots kept with the finding
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A report built from that record
                  </li>
                </ul>
                <a className="cl-btn" href="/contact">
                  See the workbench{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>Engagement</strong>
                    <span>Sample view</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Scope</b>
                      <small>What this test covers</small>
                    </div>
                    <em>Plan</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Finding</b>
                      <small>Written where it was found</small>
                    </div>
                    <em>Note</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Evidence</b>
                      <small>Attached, not in another folder</small>
                    </div>
                    <em>Keep</em>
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
              <h2>From the plan to a report you can hand over.</h2>
            </div>
            <div className="sn-steps">
              <article className="cl-card">
                <span className="cl-no">01</span>
                <h3>Plan</h3>
                <p>The engagement, the scope, and who is doing the work.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">02</span>
                <h3>Test</h3>
                <p>The scan and the notes in the same workbench.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">03</span>
                <h3>Capture</h3>
                <p>Evidence kept with the finding it belongs to.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">04</span>
                <h3>Report</h3>
                <p>A write-up built from the work, not reassembled by hand.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">In the workbench</span>
                <h2>What used to be spread across tools.</h2>
              </div>
              <p>CHMP is the place the engagement lives until the report goes out.</p>
            </div>
            <div className="cl-grid seo-caps">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-list-check"></i>
                </span>
                <div>
                  <h3>Scope</h3>
                  <p>What this engagement covers, written once.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-bug"></i>
                </span>
                <div>
                  <h3>Findings</h3>
                  <p>Noted while the test is still in front of you.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-paperclip"></i>
                </span>
                <div>
                  <h3>Evidence</h3>
                  <p>The screenshot stays with the note.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-file-export"></i>
                </span>
                <div>
                  <h3>The report</h3>
                  <p>Assembled from the record, not from memory.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-ticket"></i>
                </span>
                <div>
                  <h3>Less retyping</h3>
                  <p>Fewer trips between the terminal, the sheet, and the ticket.</p>
                </div>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-user-lock"></i>
                </span>
                <div>
                  <h3>Your engagement</h3>
                  <p>The notes stay with the team running the test.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">Who it is for</span>
                <h2>Engagements that used to end in a scramble.</h2>
              </div>
              <p>The report should come from the work, not from a weekend of retyping.</p>
            </div>
            <div className="sn-uses">
              <article className="dt-feature">
                <i className="fa-solid fa-user-secret"></i>
                <strong>The tester</strong>
                <span>Notes taken while the test is still open.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-people-group"></i>
                <strong>The team</strong>
                <span>More than one person can follow the same record.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-building"></i>
                <strong>The client</strong>
                <span>A report that points back to the evidence.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-ticket"></i>
                <strong>The ticket</strong>
                <span>Less copying between the sheet and the tracker.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="sm-pair">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <h3>Your engagement</h3>
                <p>The scope, the findings, and the evidence stay with the team running the test.</p>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-file-export"></i>
                </span>
                <h3>The report you hand over</h3>
                <p>Written from that record, so the last day is not a rewrite.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">Questions</span>
              <h2>Questions before an engagement.</h2>
            </div>
            <div className="seo-faq">
              <details open>
                <summary>What problem does CHMP solve?</summary>
                <p>
                  The gap between the scan, the notes, the screenshots, and the report. Those stop living in separate tools.
                </p>
              </details>
              <details>
                <summary>Does it replace the tester?</summary>
                <p>No. It holds the work so the person testing is not also retyping it.</p>
              </details>
              <details>
                <summary>Where does the evidence go?</summary>
                <p>With the finding it belongs to, so the report is not a second hunt for files.</p>
              </details>
              <details>
                <summary>How do we start?</summary>
                <p>
                  Bring one engagement. We put the scope, the notes, and the report in the workbench together.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
