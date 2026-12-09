// Coded illustrations for the home page split panels. They replace stock photos that
// looked AI-generated and did not match the copy. Each one shows exactly what its
// panel says, in the logo blues, and stays crisp at any size with no image weight.
// "Your Business" is a stand-in for the client's brand: no real ratings or results.
// Server components; styles are the `.av-vis-*` rules in app/aivate.css.
// Motion is CSS only (see "Motion rules" in CLAUDE.md): cards and rows slide in as the
// panel scrolls into view (scroll-linked, so nothing can drift). The challenge visual plays
// one 6s "scene" per example business (query types, result appears, stars fill; the ad
// shimmers, a pointer likes it and taps the CTA; the AI thinks, then answers), then fades
// to the next example. Every scene animation shares the 6s period and starts together.
// The resting state (reduced motion) is the finished first example.

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z",
  sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z",
  bot: "M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  cloud: "M17.5 19H7a5 5 0 1 1 1.6-9.7A6 6 0 0 1 20 11.5a3.8 3.8 0 0 1-2.5 7.5z",
  check: "M20 6L9 17l-5-5",
  bell: "M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
} as const;

/** One example business per scene. Lines must stay short (one line each, the answer two)
 *  so every scene has the same height. The CSS assumes exactly 4 scenes (25% strip steps). */
const SCENES = [
  // Ordered by "<business> near me" searches (OpenSEO, Dec 2026, monthly, Canada / India):
  // restaurants 11.1M / 30.4M, hotels 1M / 11.1M, gym 301K / 2.24M, spa 201K / 2.24M.
  {
    query: "restaurants near me",
    meta: "Open now · Reserve a table",
    ad: "Tonight's chef's special",
    cta: "Reserve",
    ask: "Where should we eat tonight nearby?",
    answer: "is highly rated for dinner and takes table bookings online.",
  },
  {
    query: "hotels near me",
    meta: "Free cancellation · Book direct",
    ad: "Your weekend getaway",
    cta: "Book now",
    ask: "Which hotel near me is good for families?",
    answer: "is family-friendly and offers its best rate when you book direct.",
  },
  {
    query: "gym near me",
    meta: "Open 24/7 · Free trial",
    ad: "First week free",
    cta: "Join now",
    ask: "Is there a good gym open late near me?",
    answer: "is open 24/7 and offers a free first week for new members.",
  },
  {
    query: "spa near me",
    meta: "Open today · Book online",
    ad: "Relax this weekend",
    cta: "Book now",
    ask: "Any relaxing spas open today nearby?",
    answer: "is loved for its massages and takes same-day bookings online.",
  },
] as const;

/** Text of the first scene is real; the alternates are CSS pseudo-content (data-t), so the
 *  page text stays one clean example for search engines and AI assistants. */
function T({ alt, className, children }: { alt: boolean; className?: string; children: string }) {
  return alt ? <span className={className} data-t={children} /> : <span className={className}>{children}</span>;
}

/** "Your customers search, scroll and ask AI": a search result, a social ad and an AI answer.
 *  Cycles automatically through the most-searched local businesses. */
export function ChallengeVisual() {
  return (
    <div className="av-vis av-vis-light">
      <p className="av-sr-only">
        A customer finds Your Business three ways: in a local search result, in a sponsored social post, and in
        an AI assistant&apos;s answer.
      </p>
      <div className="av-vis-stack" aria-hidden="true">
        {/* 1. Search */}
        <div className="av-vis-card">
          <span className="av-vis-chip">Search</span>
          <div className="av-vis-scene">
            <div className="av-vis-strip">
              {SCENES.map((sc, i) => (
                <div key={sc.query} className="av-vis-item">
                  <div className="av-vis-search">
                    <Icon d={ICONS.search} />
                    <T alt={i > 0} className="av-vis-typed">{sc.query}</T>
                  </div>
                  <div className="av-vis-result">
                    <span className="av-vis-avatar">YB</span>
                    <div>
                      <T alt={i > 0} className="av-vis-name">Your Business</T>
                      <span className="av-vis-stars">
                        <T alt={i > 0}>★★★★★</T>
                        <span className="av-vis-stars-clip">
                          <T alt={i > 0} className="av-vis-stars-gold">★★★★★</T>
                        </span>
                      </span>
                      <small><T alt={i > 0}>{sc.meta}</T></small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Scroll */}
        <div className="av-vis-card av-vis-shift">
          <span className="av-vis-chip">Social</span>
          <div className="av-vis-scene">
            <div className="av-vis-strip">
              {SCENES.map((sc, i) => (
                <div key={sc.query} className={`av-vis-item av-vis-tone-${i}`}>
                  <div className="av-vis-post-head">
                    <span className="av-vis-avatar sm">YB</span>
                    <div>
                      <T alt={i > 0} className="av-vis-name">Your Business</T>
                      <small><T alt={i > 0}>Sponsored</T></small>
                    </div>
                  </div>
                  <div className="av-vis-post-media">
                    <T alt={i > 0}>{sc.ad}</T>
                  </div>
                  <div className="av-vis-post-foot">
                    <span className="av-vis-like">
                      <Icon d={ICONS.heart} size={15} />
                      <span className="av-vis-like-fill">
                        <svg width={15} height={15} viewBox="0 0 24 24" aria-hidden="true">
                          <path d={ICONS.heart} fill="currentColor" />
                        </svg>
                      </span>
                    </span>
                    <T alt={i > 0} className="av-vis-cta">{sc.cta}</T>
                  </div>
                </div>
              ))}
            </div>
            {/* A pointer that likes the post, then taps the call to action */}
            <span className="av-vis-cursor-track">
              <span className="av-vis-cursor">
                <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 3l14 7.5-6.2 1.7L10 18.5z" fill="#0a1033" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </div>
        </div>

        {/* 3. Ask AI */}
        <div className="av-vis-card">
          <span className="av-vis-chip">AI assistant</span>
          <div className="av-vis-scene">
            <div className="av-vis-strip">
              {SCENES.map((sc, i) => (
                <div key={sc.query} className="av-vis-item">
                  <T alt={i > 0} className="av-vis-ask">{sc.ask}</T>
                  <div className="av-vis-answer">
                    <span className="av-vis-ai">
                      <Icon d={ICONS.sparkle} size={15} />
                    </span>
                    <div className="av-vis-answer-body">
                      <span className="av-vis-dots">
                        <i />
                      </span>
                      <p>
                        <T alt={i > 0} className="av-vis-name">Your Business</T> <T alt={i > 0}>{sc.answer}</T>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TEAM_ROWS = [
  { icon: ICONS.bot, name: "AI automation", status: "Answering 24/7", done: "Chat answered" },
  { icon: ICONS.globe, name: "Website", status: "Fast & SEO-ready", done: "Form filled" },
  { icon: ICONS.target, name: "Paid ads", status: "Google & Meta, tuned weekly", done: "Bids tuned" },
  { icon: ICONS.cloud, name: "Cloud", status: "Secure & monitored", done: "All systems up" },
];

/* One team scene: one 12s clock shared by every animation in the card (no delays).
   Times are % of the clock. A dot runs down the thread and stops at each service (ARRIVE);
   there the icon pops and rings, a light sweeps the row and a result chip pops in. Once all
   four have worked, a "New enquiry" notification drops in and the month's bar springs up
   with a +1. Everything resets together while faded out. */
const TEAM_CLOCK = 12;
const ARRIVE = [5, 19, 33, 47];
const MOVE = 8; // % of the clock to travel between two services (about 1s)

function teamCss() {
  const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
  const p = (n: number) => `${+n.toFixed(3)}%`;
  const last = ARRIVE.length - 1;
  // runner dot + filled thread follow the same stops
  let run = `0%{transform:translateY(0);opacity:0}${p(ARRIVE[0])}{opacity:1}`;
  let fill = `0%{transform:scaleY(0);opacity:1}`;
  ARRIVE.forEach((at, i) => {
    const y = p((i / last) * 100);
    const hold = i < last ? at + (ARRIVE[1] - ARRIVE[0] - MOVE) : at + 11;
    run += `${p(at)},${p(hold)}{transform:translateY(${y})}`;
    fill += `${p(at)},${p(hold)}{transform:scaleY(${(i / last).toFixed(4)})}`;
  });
  run += `${p(ARRIVE[last] + 11)}{opacity:1}${p(ARRIVE[last] + 17)},100%{transform:translateY(100%);opacity:0}`;
  fill += `84%{transform:scaleY(1);opacity:1}90%,100%{transform:scaleY(1);opacity:0}`;

  let css = `@keyframes av-team-run{${run}}@keyframes av-team-fill{${fill}}`;
  ARRIVE.forEach((at, i) => {
    const n = i + 1;
    css +=
      `@keyframes av-team-ring${n}{0%,${p(at - 1)}{opacity:0;transform:scale(.9)}${p(at)}{opacity:1;transform:scale(1)}${p(at + 10)},100%{opacity:0;transform:scale(1.35)}}` +
      `@keyframes av-team-pop${n}{0%,${p(at - 1)}{transform:scale(1)}${p(at + 2)}{transform:scale(1.14)}${p(at + 6)},100%{transform:scale(1)}}` +
      `@keyframes av-team-sweep${n}{0%,${p(at)}{opacity:0;transform:translateX(-100%)}${p(at + 2)}{opacity:1}${p(at + 10)},100%{opacity:0;transform:translateX(100%)}}` +
      `@keyframes av-team-chip${n}{0%,${p(at + 1)}{opacity:0;transform:translateX(10px) scale(.9)}${p(at + 4)},84%{opacity:1;transform:none}89%,100%{opacity:0;transform:translateY(-4px)}}` +
      `.av-vis-report li:nth-child(${n}) .av-vis-row-icon{animation:av-team-pop${n} ${TEAM_CLOCK}s ${ease} infinite}` +
      `.av-vis-report li:nth-child(${n}) .av-vis-row-icon::after{animation:av-team-ring${n} ${TEAM_CLOCK}s ${ease} infinite}` +
      `.av-vis-report li:nth-child(${n})::before{animation:av-team-sweep${n} ${TEAM_CLOCK}s ${ease} infinite}` +
      `.av-vis-report li:nth-child(${n}) .av-vis-chip{animation:av-team-chip${n} ${TEAM_CLOCK}s ${ease} infinite}`;
  });
  // shared, row-independent parts of the scene
  for (const [sel, name] of [
    [".av-vis-runner", "av-team-run"],
    [".av-vis-thread-fill", "av-team-fill"],
    [".av-vis-toast", "av-team-toast"],
    [".av-vis-bars span:nth-last-child(2)", "av-team-rise"],
    [".av-vis-plus", "av-team-plus"],
    [".av-vis-live i::after", "av-vis-ping"],
    [".av-vis-dark::before", "av-team-glow"],
  ]) {
    css += `${sel}{animation:${name} ${TEAM_CLOCK}s ${ease} infinite}`;
  }
  return `@media (prefers-reduced-motion: no-preference){${css}}`;
}

/** "AI, website, paid ads and cloud, finally working together": one plan, one report. */
export function OneTeamVisual() {
  return (
    <div
      className="av-vis av-vis-dark"
      role="img"
      aria-label="One growth plan that covers AI automation, the website, paid ads and cloud, reported together every month."
    >
      <style href="av-team" precedence="default">
        {teamCss()}
      </style>
      <div className="av-vis-toast" aria-hidden="true">
        <span className="av-vis-toast-icon">
          <Icon d={ICONS.bell} size={16} />
        </span>
        <span>
          <strong>New enquiry</strong>
          <small>Your Business · just now</small>
        </span>
      </div>
      <div className="av-vis-report" aria-hidden="true">
        <div className="av-vis-report-head">
          <div>
            <small>Your growth plan</small>
            <strong>One team · one monthly report</strong>
          </div>
          <span className="av-vis-live">
            <i /> Live
          </span>
        </div>
        <div className="av-vis-team">
          {/* The thread that links every service; the dot runs down it (see teamCss). */}
          <span className="av-vis-thread">
            <span className="av-vis-thread-fill" />
            <span className="av-vis-runner" />
          </span>
          <ul>
            {TEAM_ROWS.map((r) => (
              <li key={r.name}>
                <span className="av-vis-row-icon">
                  <Icon d={r.icon} size={18} />
                </span>
                <span className="av-vis-row-name">{r.name}</span>
                <span className="av-vis-row-status">
                  <Icon d={ICONS.check} size={14} />
                  {r.status}
                </span>
                <span className="av-vis-chip">{r.done}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="av-vis-bars">
          <small>Enquiries</small>
          <div>
            {[34, 42, 40, 55, 61, 70, 82].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
            <b className="av-vis-plus">+1</b>
          </div>
        </div>
      </div>
    </div>
  );
}
