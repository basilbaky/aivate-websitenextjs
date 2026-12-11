import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "NOHO: Turn Screen Recordings into Documentation",
  description:
    "NOHO by CloudNate, offered by Aivate, turns a screen recording into user guides, onboarding manuals and knowledge-base articles automatically.",
  path: "/products/noho",
  keywords: ["documentation automation","screen recording to guide","AI user guides","knowledge base generator"],
});

export default function NohoPage() {
  return (
    <SiteShell>
      <main className="cloud-page dt-page sn-page">
        <section className="cl-hero">
          <div className="container">
            <div className="cl-hero-grid">
              <div>
                <span className="cl-pill">
                  <i className="fa-solid fa-circle-check"></i>
                  {" "}NOHO
                </span>
                <h1>
                  Turn a screen recording into{" "}
                  <span>documentation.</span>
                </h1>
                <p>
                  NOHO makes user guides, searchable knowledge bases, onboarding manuals, and documentation from a recording, instead of from a blank page.
                </p>
                <div className="cl-actions">
                  <a className="cl-btn" href="/contact">
                    See a guide{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="cl-btn cl-btn-ghost" href="/contact">Talk with us</a>
                </div>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>NOHO</strong>
                    <span>Sample guide</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Step 1</b>
                      <small>Open the screen you recorded</small>
                    </div>
                    <em>Guide</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Step 2</b>
                      <small>The click, written as an instruction</small>
                    </div>
                    <em>Step</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Publish</b>
                      <small>A page the team can search</small>
                    </div>
                    <em>Live</em>
                  </div>
                </div>
              </div>
            </div>
            <div className="dt-features cols-4">
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-circle-play"></i>
                <div>
                  <strong>From a recording</strong>
                  <span>Show the task once. The guide starts there.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-list-ol"></i>
                <div>
                  <strong>Step by step</strong>
                  <span>Written the way someone will follow it.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-magnifying-glass"></i>
                <div>
                  <strong>Searchable</strong>
                  <span>A knowledge base, not a video nobody replays.</span>
                </div>
              </article>
              <article className="dt-feature seo-row">
                <i className="fa-solid fa-people-group"></i>
                <div>
                  <strong>For the team</strong>
                  <span>Onboarding and manuals from the same capture.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">The loss</span>
              <h2>Important knowledge gets stuck in recordings.</h2>
              <p>
                Someone knows the process. The recording proves it. The next person still cannot find the step.
              </p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <strong>Hard to search</strong>
                <span>A video has no page to look up.</span>
              </article>
              <article>
                <strong>Slow to rewrite</strong>
                <span>Watching it back to type the guide.</span>
              </article>
              <article>
                <strong>Inconsistent</strong>
                <span>Every author describes the same click differently.</span>
              </article>
              <article>
                <strong>Trapped</strong>
                <span>The how-to exists, and still cannot be handed to a new hire.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section">
          <div className="container">
            <div className="dt-next">
              <div>
                <span className="cl-kicker">Made simple</span>
                <h2>Show the task once. The guide starts there.</h2>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Record the screen the way the work is done
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Steps written from what was shown
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Edit the line that is not quite right
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Publish a guide, a manual, or a knowledge-base page
                  </li>
                </ul>
                <a className="cl-btn" href="/contact">
                  See a guide{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>NOHO</strong>
                    <span>Sample guide</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Open the screen</b>
                      <small>The first thing the viewer sees</small>
                    </div>
                    <em>1</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Take the action</b>
                      <small>Written as an instruction</small>
                    </div>
                    <em>2</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Confirm the result</b>
                      <small>So the reader knows it worked</small>
                    </div>
                    <em>3</em>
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
              <h2>From the recording to a page you can publish.</h2>
            </div>
            <div className="sn-steps">
              <article className="cl-card">
                <span className="cl-no">01</span>
                <h3>Record</h3>
                <p>The task, on the screen, the way it is actually done.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">02</span>
                <h3>Generate</h3>
                <p>Steps, written from what was shown.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">03</span>
                <h3>Edit</h3>
                <p>The team corrects the line that is not quite right.</p>
              </article>
              <article className="cl-card">
                <span className="cl-no">04</span>
                <h3>Publish</h3>
                <p>A guide, a manual, or a page in the knowledge base.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "10px" }}>
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">Across the organisation</span>
                <h2>The same capture, different readers.</h2>
              </div>
              <p>One recording can become more than one kind of document.</p>
            </div>
            <div className="sn-uses">
              <article className="dt-feature">
                <i className="fa-solid fa-user-plus"></i>
                <strong>Onboarding</strong>
                <span>The path a new person can follow alone.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-headset"></i>
                <strong>Support</strong>
                <span>The answer, written, instead of a link to a video.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-server"></i>
                <strong>IT and operations</strong>
                <span>The procedure, in steps, from the person who does it.</span>
              </article>
              <article className="dt-feature">
                <i className="fa-solid fa-book"></i>
                <strong>Manuals</strong>
                <span>Documentation that starts from the screen, not a blank doc.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">The difference</span>
              <h2>Before the recording becomes a document.</h2>
            </div>
            <div className="sm-pair">
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-video"></i>
                </span>
                <h3>A recording alone</h3>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Hard to search
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Someone has to watch it to learn
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}The steps stay unspoken
                  </li>
                </ul>
              </article>
              <article className="cl-card">
                <span className="cl-ico">
                  <i className="fa-solid fa-book-open"></i>
                </span>
                <h3>With NOHO</h3>
                <ul className="cl-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Steps written from the capture
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A page the team can edit
                  </li>
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A guide, a manual, or a knowledge-base article
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">Why teams use it</span>
              <h2>Capture the knowledge. Stop rewatching the video.</h2>
              <p>
                The person who knows the process records it once. Everyone else gets a page they can search.
              </p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <strong>Hours back</strong>
                <span>No one retypes the recording from scratch.</span>
              </article>
              <article>
                <strong>The same steps</strong>
                <span>One description of the click, not three.</span>
              </article>
              <article>
                <strong>Searchable</strong>
                <span>A page, not a file you have to scrub through.</span>
              </article>
              <article>
                <strong>Editable</strong>
                <span>Update the line when the screen changes.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section" style={{ paddingTop: "0" }}>
          <div className="container">
            <div className="cl-head">
              <span className="cl-kicker">Questions</span>
              <h2>Questions before the first recording.</h2>
            </div>
            <div className="seo-faq">
              <details open>
                <summary>What do we start with?</summary>
                <p>A screen recording of the task. NOHO turns that into documentation.</p>
              </details>
              <details>
                <summary>What can it become?</summary>
                <p>
                  User guides, a searchable knowledge base, onboarding manuals, and other documentation the team can publish.
                </p>
              </details>
              <details>
                <summary>Can we edit the result?</summary>
                <p>Yes. The draft is for the team to correct before it is published.</p>
              </details>
              <details>
                <summary>Does it replace the person who knows the process?</summary>
                <p>
                  No. They record it once. NOHO writes the steps so the next person does not have to watch the whole thing.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
