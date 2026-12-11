import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "CURA: AI Knowledge Assistant with Cited Answers",
  description:
    "CURA by CloudNate, offered by Aivate, turns your documents, tools and knowledge into one AI assistant that gives accurate, cited answers in seconds.",
  path: "/products/cura",
  keywords: ["AI knowledge assistant","enterprise AI search","RAG chatbot","document AI"],
});

export default function CuraPage() {
  return (
    <SiteShell styles={["/assets/css/cura.css?v=cura75"]} scriptsAfter={["/assets/js/pages/cura.js"]}>
      <main className="cu">
        <section className="cu-hero cu-reveal">
          <div className="container cu-hero-grid">
            <div className="cu-hero-copy">
              <span className="cu-mark">
                <span className="cu-mark-check">
                  <i className="fa-solid fa-check"></i>
                </span>
                {" "}CURA
              </span>
              <h1>
                Turn your knowledge into
                <br />
                <span>an answer you can cite.</span>
              </h1>
              <p>
                CURA brings scattered documents, tools, and knowledge into one assistant that answers in context, with the source beside the reply.
              </p>
              <div className="cu-actions">
                <a className="cu-btn" href="/contact">
                  Ask CURA{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
                {" "}
                <a className="cu-btn cu-btn-ghost" href="/contact">Talk with us</a>
              </div>
            </div>
            <div className="cu-stage">
              <img className="cu-orb" src="/assets/images/hero/cura-orb.jpg" alt="" aria-hidden="true" />
              {" "}
              <span className="cu-float cu-float-pdf">
                <i className="fa-solid fa-file-pdf"></i>
              </span>
              {" "}
              <span className="cu-float cu-float-doc">
                <i className="fa-solid fa-file-lines"></i>
              </span>
              {" "}
              <span className="cu-float cu-float-folder">
                <i className="fa-solid fa-folder"></i>
              </span>
              {" "}
              <span className="cu-float cu-float-src" aria-hidden="true">
                <i className="fa-brands fa-microsoft"></i>
              </span>
              <article className="cu-dash">
                <div className="cu-dash-top">
                  <strong>CURA</strong>
                  {" "}
                  <svg className="cu-dash-spark" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 1.5l1.6 6.4L20 9.5l-6.4 1.6L12 17.5l-1.6-6.4L4 9.5l6.4-1.6z"></path>
                  </svg>
                  {" "}
                  <span className="cu-dash-user">
                    <i className="fa-regular fa-user"></i>
                  </span>
                </div>
                <div className="cu-dash-row">
                  <div>
                    <b>Where is the refund rule?</b>
                    <small>Asked in plain language</small>
                  </div>
                  <span className="cu-chip">Cited</span>
                </div>
                <div className="cu-dash-row">
                  <div>
                    <b>Policy handbook</b>
                    <small>The page the answer came from</small>
                  </div>
                  <span className="cu-chip">Source</span>
                </div>
                <div className="cu-dash-row">
                  <div>
                    <b>Last updated</b>
                    <small>So the team can see if it is current</small>
                  </div>
                  <span className="cu-chip">Context</span>
                </div>
              </article>
            </div>
          </div>
          <div className="container cu-feats">
            <article>
              <i className="fa-solid fa-file-lines"></i>
              <div>
                <strong>Documents</strong>
                <span>The files the team already keeps.</span>
              </div>
            </article>
            <article>
              <i className="fa-solid fa-screwdriver-wrench"></i>
              <div>
                <strong>Tools</strong>
                <span>Knowledge that lives outside a single folder.</span>
              </div>
            </article>
            <article>
              <i className="fa-solid fa-quote-left"></i>
              <div>
                <strong>Cited</strong>
                <span>An answer with the source next to it.</span>
              </div>
            </article>
            <article>
              <i className="fa-solid fa-bolt"></i>
              <div>
                <strong>In seconds</strong>
                <span>Asked the way someone would ask a colleague.</span>
              </div>
            </article>
          </div>
        </section>
        <section className="cu-problem cu-reveal">
          <div className="container">
            <div className="cu-problem-panel">
              <div className="cu-problem-copy">
                <span className="cu-kicker">The problem</span>
                <h2>The answer exists. Nobody can find it.</h2>
                <p>
                  Policies, guides, and project notes sit in different places. People search, or they ask the same person again.
                </p>
              </div>
              <div className="cu-problem-grid">
                <article>
                  <i className="fa-solid fa-folder-open"></i>
                  <strong>Scattered files</strong>
                  <p>The rule is written down, just not where the question is asked.</p>
                </article>
                <article>
                  <i className="fa-regular fa-clock"></i>
                  <strong>Out of date copies</strong>
                  <p>Two versions, and no one is sure which one to trust.</p>
                </article>
                <article>
                  <i className="fa-regular fa-comments"></i>
                  <strong>Repeated questions</strong>
                  <p>The same answer, given by hand, every week.</p>
                </article>
                <article>
                  <i className="fa-solid fa-link-slash"></i>
                  <strong>No source</strong>
                  <p>A reply with nothing to check it against.</p>
                </article>
              </div>
              <svg className="cu-problem-wave" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="cuWave" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.15"></stop>
                    <stop offset="50%" stopColor="#3d8bff" stopOpacity="0.55"></stop>
                    <stop offset="100%" stopColor="#00c8ff" stopOpacity="0.2"></stop>
                  </linearGradient>
                </defs>
                <path d="M0 46 C 180 78, 320 10, 520 36 S 860 78, 1200 22 V 80 H 0 Z" fill="url(#cuWave)"></path>
              </svg>
            </div>
          </div>
        </section>
        <section className="cu-band cu-reveal" id="cu-how">
          <div className="container">
            <div className="cu-head">
              <span className="cu-kicker">How it works</span>
              <h2>From the files you have to an answer the team can check.</h2>
            </div>
            <div className="cu-steps">
              <article className="cu-step">
                <b>01</b>
                <span className="cu-ico">
                  <i className="fa-solid fa-plug"></i>
                </span>
                <h3>Connect</h3>
                <p>The documents and knowledge the business already relies on.</p>
              </article>
              <article className="cu-step">
                <b>02</b>
                <span className="cu-ico">
                  <i className="fa-regular fa-comment"></i>
                </span>
                <h3>Ask</h3>
                <p>A question in plain language, the way it would be asked of a colleague.</p>
              </article>
              <article className="cu-step">
                <b>03</b>
                <span className="cu-ico">
                  <i className="fa-solid fa-book-open"></i>
                </span>
                <h3>Read</h3>
                <p>The answer, with the source and the context beside it.</p>
              </article>
              <article className="cu-step">
                <b>04</b>
                <span className="cu-ico">
                  <i className="fa-solid fa-rotate"></i>
                </span>
                <h3>Keep current</h3>
                <p>When the source changes, the next answer can follow it.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cu-band cu-reveal">
          <div className="container">
            <div className="cu-head cu-head-split">
              <div>
                <span className="cu-kicker">What it answers</span>
                <h2>One place for the questions people already ask.</h2>
              </div>
              <p>CURA does not replace the person who decides. It finds the source so they can.</p>
            </div>
            <div className="cu-answers">
              <article className="cu-card">
                <span className="cu-ico">
                  <i className="fa-solid fa-scale-balanced"></i>
                </span>
                <div>
                  <h3>Policies</h3>
                  <p>The rule, and the document it came from.</p>
                </div>
              </article>
              <article className="cu-card">
                <span className="cu-ico">
                  <i className="fa-solid fa-box"></i>
                </span>
                <div>
                  <h3>Product knowledge</h3>
                  <p>What the offer is, in the words the business already uses.</p>
                </div>
              </article>
              <article className="cu-card">
                <span className="cu-ico">
                  <i className="fa-solid fa-list-ol"></i>
                </span>
                <div>
                  <h3>How-tos</h3>
                  <p>The steps a new person would otherwise have to hunt for.</p>
                </div>
              </article>
              <article className="cu-card">
                <span className="cu-ico">
                  <i className="fa-solid fa-folder-open"></i>
                </span>
                <div>
                  <h3>Project files</h3>
                  <p>Notes and decisions that should not live in one inbox.</p>
                </div>
              </article>
              <article className="cu-card">
                <span className="cu-ico">
                  <i className="fa-solid fa-graduation-cap"></i>
                </span>
                <div>
                  <h3>Training</h3>
                  <p>Material the team can ask, instead of rereading.</p>
                </div>
              </article>
              <article className="cu-card">
                <span className="cu-ico">
                  <i className="fa-solid fa-link"></i>
                </span>
                <div>
                  <h3>A citation</h3>
                  <p>Every answer points back to where it was written.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cu-band cu-reveal">
          <div className="container">
            <div className="cu-head cu-head-split">
              <div>
                <span className="cu-kicker">Already there</span>
                <h2>Where the knowledge and the questions already are.</h2>
              </div>
              <p>
                CURA sits on top of what the team already keeps, instead of asking them to start a new library.
              </p>
            </div>
            <div className="cu-tiles">
              <article className="cu-tile">
                <i className="fa-solid fa-folder-open"></i>
                <strong>Shared files</strong>
                <span>Policies and guides that already exist.</span>
              </article>
              <article className="cu-tile">
                <i className="fa-regular fa-comments"></i>
                <strong>The questions</strong>
                <span>Asked the way a colleague would ask them.</span>
              </article>
              <article className="cu-tile">
                <i className="fa-solid fa-screwdriver-wrench"></i>
                <strong>The tools</strong>
                <span>Knowledge that does not live in one folder.</span>
              </article>
              <article className="cu-tile">
                <i className="fa-solid fa-users"></i>
                <strong>The team</strong>
                <span>One answer, with the source, for everyone who asks.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cu-workspace cu-reveal">
          <div className="container">
            <div className="cu-workspace-panel">
              <span className="cu-workspace-wave" aria-hidden="true"></span>
              {" "}
              <span className="cu-kicker">The workspace</span>
              <h2>One place. Every answer.</h2>
              <div className="cu-glasses">
                <article className="cu-glass">
                  <span className="cu-ico">
                    <i className="fa-regular fa-comment"></i>
                  </span>
                  <h3>Ask</h3>
                  <p>A question in plain language.</p>
                  <ul>
                    <li>
                      Where is the rule?{" "}
                      <span>Cited</span>
                    </li>
                    {" "}
                    <li>
                      Which version?{" "}
                      <span>Source</span>
                    </li>
                  </ul>
                </article>
                <article className="cu-glass">
                  <span className="cu-ico">
                    <i className="fa-regular fa-file-lines"></i>
                  </span>
                  <h3>The source</h3>
                  <p>The document the answer came from, not a guess.</p>
                  <ul>
                    <li>
                      Handbook{" "}
                      <span>Page</span>
                    </li>
                    {" "}
                    <li>
                      Last change{" "}
                      <span>Date</span>
                    </li>
                  </ul>
                </article>
                <article className="cu-glass">
                  <span className="cu-ico">
                    <i className="fa-solid fa-users"></i>
                  </span>
                  <h3>The team</h3>
                  <p>The same answer for the next person who asks.</p>
                  <ul>
                    <li>
                      Shared{" "}
                      <span>Once</span>
                    </li>
                    {" "}
                    <li>
                      Checked{" "}
                      <span>By you</span>
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="cu-band cu-reveal">
          <div className="container">
            <div className="cu-decide">
              <div className="cu-decide-copy">
                <span className="cu-kicker">Who decides</span>
                <h2>CURA finds the source. People make the call.</h2>
                <p>The assistant does the searching. The decision stays with the team.</p>
                <a className="cu-btn" href="/contact">
                  Ask CURA{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="cu-decide-steps">
                <article className="cu-step">
                  <b>01</b>
                  <h3>The question</h3>
                  <p>Asked once, in the words the team already uses.</p>
                </article>
                <article className="cu-step">
                  <b>02</b>
                  <h3>The source</h3>
                  <p>Shown beside the reply so it can be checked.</p>
                </article>
                <article className="cu-step">
                  <b>03</b>
                  <h3>The decision</h3>
                  <p>Still made by a person, not by the assistant.</p>
                </article>
              </div>
            </div>
            <div className="cu-pair">
              <article className="cu-info">
                <span className="cu-ico">
                  <i className="fa-solid fa-book"></i>
                </span>
                <div>
                  <h3>The knowledge you already have</h3>
                  <p>Documents, tools, and the answers the business has already written down.</p>
                </div>
              </article>
              <article className="cu-info">
                <span className="cu-ico">
                  <i className="fa-regular fa-comments"></i>
                </span>
                <div>
                  <h3>The question people already ask</h3>
                  <p>CURA answers from those sources, with the citation attached.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cu-band cu-reveal">
          <div className="container">
            <div className="cu-head">
              <span className="cu-kicker">Questions</span>
              <h2>Questions before the first answer.</h2>
            </div>
            <div className="cu-faq">
              <details open>
                <summary>What can CURA read?</summary>
                <div className="cu-faq-body">
                  <p>
                    The documents, tools, and knowledge you connect. It answers from those, not from a guess.
                  </p>
                </div>
              </details>
              <details>
                <summary>Does the answer show where it came from?</summary>
                <div className="cu-faq-body">
                  <p>
                    Yes. CURA presents the relevant source beside the answer so the team can review it.
                  </p>
                </div>
              </details>
              <details>
                <summary>Will it decide for us?</summary>
                <div className="cu-faq-body">
                  <p>
                    No. CURA helps find and organize information. People remain responsible for decisions.
                  </p>
                </div>
              </details>
              <details>
                <summary>How do we start?</summary>
                <div className="cu-faq-body">
                  <p>Start by connecting the documents and knowledge sources your team already uses.</p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="cu-close cu-reveal">
          <div className="container">
            <div className="cu-close-panel">
              <h2>Your next answer is ready.</h2>
              <p>Bring the knowledge you already have into one assistant the team can trust.</p>
              <div className="cu-close-actions">
                <a className="cu-btn" href="/contact">Book a demo</a>
                {" "}
                <a className="cu-btn cu-btn-ghost" href="/contact">Start building</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
