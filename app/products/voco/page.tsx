import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "VOCO: AI Speech-to-Text & Translation",
  description:
    "VOCO by CloudNate, offered by Aivate, transcribes, structures and translates speech in real time or from audio files, so conversations become searchable intelligence.",
  path: "/products/voco",
  keywords: ["AI transcription","speech to text","real-time translation","speech intelligence"],
});

export default function VocoPage() {
  return (
    <SiteShell styles={["/assets/css/voco.css?v=voco13"]}>
      <main className="cloud-page dt-page sn-page">
        <section className="cl-hero vo-hero">
          <img className="vo-shot" src="/assets/images/hero/voco-devices.jpg?v=1" alt="" />
          <div className="container">
            <div className="vo-copy">
              <span className="vo-mark">
                <i className="fa-solid fa-wave-square"></i>
                {" "}VOCO
              </span>
              <h1>
                Turn conversations into{" "}
                <span className="vo-rest">
                  clear,{" "}
                  <span>actionable knowledge.</span>
                </span>
              </h1>
              <p>
                VOCO turns spoken words into structured, searchable, and translatable intelligence, in real time or from an audio file.
              </p>
              <div className="vo-actions">
                <a className="vo-btn vo-btn-light" href="/contact">
                  <i className="fa-solid fa-play"></i>
                  {" "}Hear a sample{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
                {" "}
                <a className="vo-btn vo-btn-ghost" href="/contact">Talk with us</a>
              </div>
              <ul className="vo-points">
                <li>
                  <i className="fa-solid fa-wave-square"></i>
                  {" "}Real time
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-file-audio"></i>
                  {" "}Any audio file
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-language"></i>
                  {" "}Translatable
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-magnifying-glass"></i>
                  {" "}Searchable
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sn-problem vo-gap">
          <div className="container sn-problem-grid">
            <div>
              <span className="cl-kicker">The gap</span>
              <h2>
                <span className="vo-gap-line">The meeting ends. The detail</span>
                <span>stays in the recording.</span>
              </h2>
              <p>
                Accuracy, speed, and clarity matter when the next step depends on what was actually said.
              </p>
            </div>
            <div className="sn-problem-cards">
              <article>
                <span className="vo-gap-ico is-a">
                  <i className="fa-solid fa-wave-square"></i>
                </span>
                <div>
                  <strong>No record of who said it</strong>
                  <span>The point is in the room, then it is gone.</span>
                </div>
              </article>
              <article>
                <span className="vo-gap-ico is-b">
                  <i className="fa-solid fa-user-group"></i>
                </span>
                <div>
                  <strong>Notes that disagree</strong>
                  <span>Two people, two versions of the same call.</span>
                </div>
              </article>
              <article>
                <span className="vo-gap-ico is-c">
                  <i className="fa-solid fa-square-check"></i>
                </span>
                <div>
                  <strong>Actions with no owner</strong>
                  <span>Something was agreed, and nobody wrote it down.</span>
                </div>
              </article>
              <article>
                <span className="vo-gap-ico is-d">
                  <i className="fa-regular fa-file-lines"></i>
                </span>
                <div>
                  <strong>A file nobody replays</strong>
                  <span>The truth is in the audio, unused.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section vo-integrate">
          <div className="container">
            <div className="vo-int-grid">
              <div className="vo-int-copy">
                <span className="cl-kicker">Integrations</span>
                <h2>
                  Works with the tools
                  <br />
                  you{" "}
                  <span>already</span>
                  {" "}use.
                </h2>
                <p>
                  Bring VOCO into your workflow. Connect your meetings, documents, and favorite apps to get more done, faster.
                </p>
                <div className="vo-actions">
                  <a className="vo-btn vo-btn-blue" href="/contact">
                    Explore Integrations{" "}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                  {" "}
                  <a className="vo-btn vo-btn-line" href="/contact">View API Docs</a>
                </div>
              </div>
              <div className="vo-orbit" aria-hidden="true">
                <svg className="vo-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M30 18 C 38 20, 44 34, 47 44"></path>
                  <path d="M78 20 C 70 24, 60 34, 55 44"></path>
                  <path d="M16 48 C 26 48, 36 49, 44 50"></path>
                  <path d="M84 48 C 74 48, 64 49, 56 50"></path>
                  <path d="M32 78 C 38 70, 44 60, 47 56"></path>
                  <path d="M76 76 C 68 68, 60 60, 55 56"></path>
                </svg>
                {" "}
                <span className="vo-app is-video">
                  <svg viewBox="0 0 48 48">
                    <rect x="4" y="8" width="40" height="32" rx="9" fill="#2f7cf6"></rect>
                    <rect x="11" y="16" width="16" height="16" rx="3.5" fill="#fff"></rect>
                    <path d="M27 21.2 35.2 16.4c.7-.4 1.6.1 1.6 1v13.2c0 .9-.9 1.4-1.6 1L27 26.8v-5.6z" fill="#fff"></path>
                  </svg>
                </span>
                {" "}
                <span className="vo-app is-teams">
                  <svg viewBox="0 0 48 48">
                    <rect x="6" y="8" width="26" height="32" rx="5" fill="#5059c9"></rect>
                    <circle cx="35.5" cy="12.5" r="4.4" fill="#7b83eb"></circle>
                    <path fill="#7b83eb" d="M32.4 18.2h8.8a1.6 1.6 0 0 1 1.6 1.6v6.4a6.2 6.2 0 0 1-6.2 6.2h-.4a8 8 0 0 1-3.8-.9v-13.3z"></path>
                    <circle cx="19" cy="16.2" r="3.5" fill="#fff"></circle>
                    <rect x="11.4" y="20.6" width="15.2" height="4" rx="2" fill="#fff"></rect>
                    <rect x="16.6" y="20.6" width="4.8" height="12.2" rx="2.2" fill="#fff"></rect>
                  </svg>
                </span>
                {" "}
                <span className="vo-app is-drive">
                  <svg viewBox="0 0 87.3 78">
                    <path fill="#0066da" d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z"></path>
                    <path fill="#00ac47" d="M43.65 25 29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44c-.8 1.4-1.2 2.95-1.2 4.5h27.5z"></path>
                    <path fill="#ea4335" d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.798l5.852 11.5z"></path>
                    <path fill="#00832d" d="M43.65 25 57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z"></path>
                    <path fill="#2684fc" d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"></path>
                    <path fill="#ffba00" d="M73.4 26.5 60.7 4.5c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25l16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"></path>
                  </svg>
                </span>
                {" "}
                <span className="vo-app is-notion">
                  <svg viewBox="0 0 48 48">
                    <path fill="#3a3a3a" d="M12 16.5 24 10l12 6.5-12 6.5z"></path>
                    <path fill="#111" d="M12 16.5 24 23v16.5L12 33z"></path>
                    <path fill="#2a2a2a" d="m24 23 12-6.5V33L24 39.5z"></path>
                    <path fill="#fff" d="M16.2 24.2v8.2h1.7v-5.1l2.7 5.1h1.8v-8.2h-1.7v5l-2.6-5z"></path>
                  </svg>
                </span>
                {" "}
                <span className="vo-app is-slack">
                  <svg viewBox="0 0 127 127">
                    <path fill="#E01E5A" d="M27.2 80a13.2 13.2 0 0 1-13.2 13.2A13.2 13.2 0 0 1 .8 80a13.2 13.2 0 0 1 13.2-13.2H27.2V80zm6.6 0a13.2 13.2 0 0 1 13.2-13.2 13.2 13.2 0 0 1 13.2 13.2v33a13.2 13.2 0 0 1-13.2 13.2 13.2 13.2 0 0 1-13.2-13.2V80z"></path>
                    <path fill="#36C5F0" d="M47 27.2A13.2 13.2 0 0 1 33.8 14 13.2 13.2 0 0 1 47 .8 13.2 13.2 0 0 1 60.2 14V27.2H47zm0 6.6a13.2 13.2 0 0 1 13.2 13.2 13.2 13.2 0 0 1-13.2 13.2H14A13.2 13.2 0 0 1 .8 46.9 13.2 13.2 0 0 1 14 33.8H47z"></path>
                    <path fill="#2EB67D" d="M99.8 47a13.2 13.2 0 0 1 13.2-13.2A13.2 13.2 0 0 1 126.2 47a13.2 13.2 0 0 1-13.2 13.2H99.8V47zm-6.6 0a13.2 13.2 0 0 1-13.2 13.2A13.2 13.2 0 0 1 66.8 47V14A13.2 13.2 0 0 1 80 .8 13.2 13.2 0 0 1 93.2 14v33z"></path>
                    <path fill="#ECB22E" d="M80 99.8a13.2 13.2 0 0 1 13.2 13.2 13.2 13.2 0 0 1-13.2 13.2 13.2 13.2 0 0 1-13.2-13.2V99.8H80zm0-6.6a13.2 13.2 0 0 1-13.2-13.2 13.2 13.2 0 0 1 13.2-13.2h33a13.2 13.2 0 0 1 13.2 13.2 13.2 13.2 0 0 1-13.2 13.2H80z"></path>
                  </svg>
                </span>
                {" "}
                <span className="vo-app is-cal">
                  <svg viewBox="0 0 48 48">
                    <rect x="7" y="7" width="34" height="34" rx="6" fill="#fff" stroke="#e6e8ee"></rect>
                    <path fill="#1a73e8" d="M7 16.5V13a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v3.5z"></path>
                    <text x="24" y="33" textAnchor="middle" style={{ fontFamily: "var(--title-font)" }} fontSize="13" fontWeight="700" fill="#5f6368">31</text>
                    <path fill="#188038" d="M7 31.5V36a6 6 0 0 0 6 6h5.5z"></path>
                    <path fill="#fbbc04" d="M41 31.5V36a6 6 0 0 1-6 6h-5.5z"></path>
                  </svg>
                </span>
                {" "}
                <span className="vo-hub">
                  <svg viewBox="0 0 64 64">
                    <defs>
                      <linearGradient id="voWave" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#7ec4ff"></stop>
                        <stop offset="1" stopColor="#1a5cff"></stop>
                      </linearGradient>
                    </defs>
                    <rect x="10" y="26" width="6" height="14" rx="3" fill="url(#voWave)"></rect>
                    <rect x="20" y="16" width="6" height="32" rx="3" fill="url(#voWave)"></rect>
                    <rect x="30" y="8" width="6" height="48" rx="3" fill="url(#voWave)"></rect>
                    <rect x="40" y="20" width="6" height="24" rx="3" fill="url(#voWave)"></rect>
                    <circle cx="53" cy="32" r="3.2" fill="#1a5cff"></circle>
                  </svg>
                </span>
              </div>
            </div>
            <ul className="vo-int-points">
              <li>
                <span>
                  <i className="fa-solid fa-link"></i>
                </span>
                <div>
                  <strong>Easy setup</strong>
                  <span>Connect in a few clicks.</span>
                </div>
              </li>
              {" "}
              <li>
                <span>
                  <i className="fa-solid fa-bolt"></i>
                </span>
                <div>
                  <strong>Keep everything in sync</strong>
                  <span>Your tools, in one workflow.</span>
                </div>
              </li>
              {" "}
              <li>
                <span>
                  <i className="fa-solid fa-shield-halved"></i>
                </span>
                <div>
                  <strong>{"Secure & private"}</strong>
                  <span>Your data stays protected.</span>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section className="cl-section vo-ready">
          <div className="container">
            <div className="vo-ready-head">
              <div>
                <span className="vo-pill">
                  <i className="fa-solid fa-layer-group"></i>
                  {" "}How it works
                </span>
                <h2>
                  From recording to{" "}
                  <span>ready.</span>
                </h2>
                <p>
                  Turn conversations into searchable insights, clear summaries, and next steps — in just four steps.
                </p>
              </div>
              <div className="vo-ai" aria-hidden="true">
                <span className="vo-ai-bars">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                {" "}
                <span className="vo-ai-mark">AI</span>
                {" "}
                <span className="vo-ai-bars">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
              </div>
            </div>
            <div className="vo-steps">
              <article className="vo-step">
                <div className="vo-step-top">
                  <span className="vo-step-ico">
                    <i className="fa-solid fa-microphone"></i>
                  </span>
                  <b>01</b>
                </div>
                <h3>Capture</h3>
                <p>Live, or an audio file you already have.</p>
              </article>
              <article className="vo-step">
                <div className="vo-step-top">
                  <span className="vo-step-ico">
                    <i className="fa-solid fa-wave-square"></i>
                  </span>
                  <b>02</b>
                </div>
                <h3>Transcribe</h3>
                <p>The words, structured so they can be searched.</p>
              </article>
              <article className="vo-step">
                <div className="vo-step-top">
                  <span className="vo-step-ico">
                    <i className="fa-regular fa-file-lines"></i>
                  </span>
                  <b>03</b>
                </div>
                <h3>Summarize</h3>
                <p>Decisions and next steps pulled out of the talk.</p>
              </article>
              <article className="vo-step">
                <div className="vo-step-top">
                  <span className="vo-step-ico">
                    <i className="fa-solid fa-share-nodes"></i>
                  </span>
                  <b>04</b>
                </div>
                <h3>Share</h3>
                <p>A record the people who missed it can read.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section vo-fits-wrap">
          <div className="container">
            <div className="vo-fits">
              <div>
                <span className="vo-pill">
                  <i className="fa-solid fa-bullseye"></i>
                  {" "}Where it fits
                </span>
                <h2>
                  Built for conversations that{" "}
                  <span>matter.</span>
                </h2>
                <p>Wherever the words have to survive the meeting.</p>
              </div>
              <div className="vo-fit-grid">
                <article className="vo-fit">
                  <i className="fa-solid fa-handshake"></i>
                  <div>
                    <strong>Client conversations</strong>
                    <span>What was promised, in a form you can find later.</span>
                  </div>
                </article>
                <article className="vo-fit">
                  <i className="fa-solid fa-people-group"></i>
                  <div>
                    <strong>Internal meetings</strong>
                    <span>Decisions that should not depend on one notebook.</span>
                  </div>
                </article>
                <article className="vo-fit">
                  <i className="fa-solid fa-microphone"></i>
                  <div>
                    <strong>Interviews</strong>
                    <span>A recording turned into something the team can read.</span>
                  </div>
                </article>
                <article className="vo-fit">
                  <i className="fa-solid fa-language"></i>
                  <div>
                    <strong>More than one language</strong>
                    <span>Spoken words the rest of the team can follow.</span>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="sn-problem">
          <div className="container">
            <div className="cl-head cl-head-split">
              <div>
                <span className="cl-kicker">More than a transcript</span>
                <h2>Who said it. What was decided. What happens next.</h2>
              </div>
              <p>A block of text is not the record the team needs.</p>
            </div>
            <div className="sn-uses">
              <article className="sn-sample">
                <strong>Speakers</strong>
                <span>The thread, separated so it can be read.</span>
              </article>
              <article className="sn-sample">
                <strong>Topics</strong>
                <span>Grouped, instead of one long recording.</span>
              </article>
              <article className="sn-sample">
                <strong>Decisions</strong>
                <span>What was agreed, pulled out of the talk.</span>
              </article>
              <article className="sn-sample">
                <strong>Next steps</strong>
                <span>Named, so they do not stay in the file.</span>
              </article>
            </div>
          </div>
        </section>
        <section className="cl-section">
          <div className="container">
            <div className="dt-next">
              <div className="sn-laptop" aria-hidden="true">
                <div className="sn-screen">
                  <div className="sn-bar">
                    <strong>Workspace</strong>
                    <span>Sample view</span>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Transcript</b>
                      <small>Searchable after the call</small>
                    </div>
                    <em>Read</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Summary</b>
                      <small>For the people who were not there</small>
                    </div>
                    <em>Share</em>
                  </div>
                  <div className="sn-row">
                    <div>
                      <b>Actions</b>
                      <small>Ready before the next meeting</small>
                    </div>
                    <em>Next</em>
                  </div>
                </div>
              </div>
              <div>
                <span className="cl-kicker">The workspace</span>
                <h2>Your conversation. One place to read it.</h2>
                <div className="seo-evolve-list">
                  <article>
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <div>
                      <strong>Searchable</strong>
                      <span>Find the moment without replaying the hour.</span>
                    </div>
                  </article>
                  <article>
                    <i className="fa-solid fa-users"></i>
                    <div>
                      <strong>Review with the team</strong>
                      <span>The same record, not two notebooks.</span>
                    </div>
                  </article>
                  <article>
                    <i className="fa-solid fa-forward"></i>
                    <div>
                      <strong>Ready for what is next</strong>
                      <span>Decisions and follow-ups written out.</span>
                    </div>
                  </article>
                </div>
              </div>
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
                <summary>Does it work live and from a file?</summary>
                <p>Yes. In real time, or from an audio file you already have.</p>
              </details>
              <details>
                <summary>Can we search what was said?</summary>
                <p>
                  Yes. The point is structured, searchable intelligence, not another file nobody opens.
                </p>
              </details>
              <details>
                <summary>Will it translate?</summary>
                <p>VOCO is built so spoken words can be translated as well as transcribed.</p>
              </details>
              <details>
                <summary>Who checks the result?</summary>
                <p>The team does. VOCO writes the record. People still decide what to do with it.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
