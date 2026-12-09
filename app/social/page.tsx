import { pageMetadata } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";

export const metadata = pageMetadata({
  title: "Paid Ads & Social Media Marketing Agency",
  description:
    "Aivate Technologies is a paid ads and social media marketing agency. We manage Google Ads (PPC), Meta ads on Facebook and Instagram, LinkedIn and TikTok ads, with conversion tracking and ROAS reporting, plus content that turns followers into customers.",
  path: "/social",
  keywords: ["paid ads agency","PPC management","Google Ads management","Meta ads agency","Facebook ads agency","Instagram ads","LinkedIn ads","TikTok ads","performance marketing agency","social media marketing agency","ROAS"],
});

export default function SocialPage() {
  return (
    <SiteShell styles={["/assets/css/webdevelopment.css?v=connectedexact2"]} scriptsAfter={["/assets/js/pages/social.js"]}>
      <main className="wd">
        <section className="wd-hero">
          <div className="wd-hero-dark wd-hero-social">
            <figure className="wd-banner wd-banner-art">
              <img src="/assets/images/hero/social-banner.jpg?v=7" alt="" />
            </figure>
            <div className="wd-banner-copy">
              <p className="wd-pill">
                <i className="fa-solid fa-circle"></i>
                {" "}Paid Ads &amp; Social Media Marketing
              </p>
              <h1>
                Paid ads and social media{" "}
                <span>that bring in customers.</span>
              </h1>
              <p>
                Google Ads, Meta ads on Facebook and Instagram, LinkedIn and TikTok ads, and the content behind them, managed by one team and measured on cost per lead and ROAS.
              </p>
              <div className="wd-actions">
                <a className="wd-btn" href="/contact">
                  Get a free ads audit{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
                {" "}
                <a className="wd-btn wd-btn-ghost" href="#what-we-do">Explore our services</a>
              </div>
            </div>
            <div className="container wd-banner-merge">
              <div className="wd-specs">
                <article>
                  <i className="fa-solid fa-bullseye"></i>
                  <div>
                    <strong>Strategy</strong>
                    {" "}
                    <span>Data-driven plans</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-users"></i>
                  <div>
                    <strong>Engagement</strong>
                    {" "}
                    <span>Build real connections</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-chart-column"></i>
                  <div>
                    <strong>Growth</strong>
                    {" "}
                    <span>Measurable results</span>
                  </div>
                </article>
                <article>
                  <i className="fa-solid fa-star"></i>
                  <div>
                    <strong>Brand Love</strong>
                    {" "}
                    <span>Turn followers into fans</span>
                  </div>
                </article>
              </div>
            </div>
          </div>
          <div className="container wd-hero-foot wd-pledge">
            <div className="wd-pledge-grid">
              <article>
                <span className="wd-pledge-no">01</span>
                {" "}
                <i className="fa-solid fa-shield-heart"></i>
                {" "}
                <strong>Build trust</strong>
                {" "}
                <span>A feed that looks and sounds like the business.</span>
              </article>
              <article>
                <span className="wd-pledge-no">02</span>
                {" "}
                <i className="fa-solid fa-bullseye"></i>
                {" "}
                <strong>Be seen</strong>
                {" "}
                <span>Show up where the audience already spends time.</span>
              </article>
              <article>
                <span className="wd-pledge-no">03</span>
                {" "}
                <i className="fa-solid fa-comment-dots"></i>
                {" "}
                <strong>Start conversations</strong>
                {" "}
                <span>Posts that earn a reply, a save, or a visit.</span>
              </article>
              <article>
                <span className="wd-pledge-no">04</span>
                {" "}
                <i className="fa-solid fa-arrow-trend-up"></i>
                {" "}
                <strong>Support growth</strong>
                {" "}
                <span>Organic and paid working toward the same goal.</span>
              </article>
            </div>
            <ul className="wd-pledge-topics">
              <li>Google Ads</li>
              {" "}
              <li>Meta Ads</li>
              {" "}
              <li>Instagram</li>
              {" "}
              <li>Facebook</li>
              {" "}
              <li>LinkedIn</li>
              {" "}
              <li>TikTok</li>
              {" "}
              <li>YouTube</li>
            </ul>
          </div>
        </section>
        <section className="wd-section wd-section-tight wd-presence">
          <div className="container">
            <div className="wd-presence-layout">
              <figure className="wd-presence-photo">
                <img src="/assets/images/hero/hm5-img01.webp" alt="Planning content with the team" />
                <figcaption>
                  <i className="fa-solid fa-camera"></i>
                  <p>Strategy, creative, and community, planned together.</p>
                </figcaption>
              </figure>
              <div className="wd-presence-copy">
                <span className="wd-kicker">A social presence</span>
                <h2>A social presence with purpose.</h2>
                <p>
                  Posting more is not the same as being understood. We start from the audience, the offer, and the story the brand should keep telling.
                </p>
                <ul className="wd-presence-points">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A clear story across the channels you use
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Content that informs, inspires, and converts
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Community care, not only a publishing calendar
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Reporting that shows what the work did
                  </li>
                </ul>
                <a className="wd-btn" href="/contact">
                  Talk to an expert{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-build" id="what-we-do">
          <div className="container">
            <div className="wd-offer">
              <div className="wd-offer-intro">
                <span className="wd-kicker on-dark">Services</span>
                <h2>Everything your brand needs to show up with confidence.</h2>
                <p>From the plan to the post, the replies, and the paid support around them.</p>
              </div>
              <ol className="wd-offer-list">
                <li>
                  <span className="wd-offer-no">01</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-map"></i>
                  </span>
                  <div>
                    <h3>Strategy and content planning</h3>
                    <p>Channels, themes, and a calendar the team can follow.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">02</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-clapperboard"></i>
                  </span>
                  <div>
                    <h3>Creative content and reels</h3>
                    <p>Short video, carousels, and posts made for the feed.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">03</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-user-gear"></i>
                  </span>
                  <div>
                    <h3>Social account management</h3>
                    <p>Publishing, profiles, and the day-to-day of the accounts.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">04</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-comments"></i>
                  </span>
                  <div>
                    <h3>Community management</h3>
                    <p>Comments, messages, and a voice that stays consistent.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">05</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-bullhorn"></i>
                  </span>
                  <div>
                    <h3>Paid ads &amp; PPC management</h3>
                    <p>Google Ads, Meta, LinkedIn and TikTok campaigns with conversion tracking and ROAS reporting.</p>
                  </div>
                </li>
                {" "}
                <li>
                  <span className="wd-offer-no">06</span>
                  {" "}
                  <span className="wd-ico">
                    <i className="fa-solid fa-handshake"></i>
                  </span>
                  <div>
                    <h3>Creator collaborations</h3>
                    <p>Partners who already speak to the audience you want.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="wd-section">
          <div className="container">
            <div className="wd-head">
              <div>
                <span className="wd-kicker">Formats</span>
                <h2>Give your audience a reason to stop.</h2>
              </div>
              <p>The format changes with the channel. The job of the content does not.</p>
            </div>
            <div className="wd-trades">
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/hero/hm7-img01.webp" alt="Short-form video planning" />
                  <div>
                    <i className="fa-solid fa-video"></i>
                    {" "}
                    <strong>Reels and short video</strong>
                  </div>
                </div>
                <p>Quick stories that explain the offer, the work, or the people behind it.</p>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/blog-thumb03.webp" alt="Carousel and story layouts" />
                  <div>
                    <i className="fa-solid fa-images"></i>
                    {" "}
                    <strong>Carousels and stories</strong>
                  </div>
                </div>
                <p>A sequence someone can swipe through, then save or share.</p>
              </article>
              <article className="wd-trade">
                <div className="wd-trade-photo">
                  <img src="/assets/images/hero/brand-product-content.jpg?v=2" alt="Brand and product content" />
                  <div>
                    <i className="fa-solid fa-box-open"></i>
                    {" "}
                    <strong>Brand and product content</strong>
                  </div>
                </div>
                <p>
                  The product, the service, and the proof, shown the way a customer would meet them.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="wd-section wd-build is-flip">
          <div className="container">
            <div className="wd-head">
              <div>
                <span className="wd-kicker">Organic and paid</span>
                <h2>Paid ads and organic social. Working towards the same goal.</h2>
              </div>
              <p>What earns attention for free is what we put budget behind.</p>
            </div>
            <div className="wd-pair">
              <article>
                <span className="wd-ico">
                  <i className="fa-solid fa-seedling"></i>
                </span>
                <h3>Organic social</h3>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A content calendar the team can see
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Posts written in the brand voice
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Community replies
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}A read of what people actually engaged with
                  </li>
                </ul>
              </article>
              <article>
                <span className="wd-ico">
                  <i className="fa-solid fa-bullseye"></i>
                </span>
                <h3>Paid ads (PPC)</h3>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Google Ads: Search, Performance Max and YouTube
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Meta ads on Facebook and Instagram, plus LinkedIn and TikTok
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Conversion tracking, audiences and creative tests
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Monthly cost-per-lead and ROAS reporting
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="wd-section wd-channels">
          <div className="container">
            <div className="wd-channels-layout">
              <div className="wd-channels-copy">
                <span className="wd-kicker">Channels</span>
                <h2>The right channels. The right message.</h2>
                <p>
                  We focus on the channels the audience already uses, then shape the message for each one.
                </p>
              </div>
              <div className="wd-channels-grid">
                <article>
                  <span className="wd-channel-mark is-instagram">
                    <i className="fa-brands fa-instagram"></i>
                  </span>
                  <div>
                    <h3>Instagram</h3>
                    <p>Visual stories, reels, and a profile people browse.</p>
                  </div>
                </article>
                <article>
                  <span className="wd-channel-mark is-facebook">
                    <i className="fa-brands fa-facebook-f"></i>
                  </span>
                  <div>
                    <h3>Facebook</h3>
                    <p>Community, offers, and posts that can travel further.</p>
                  </div>
                </article>
                <article>
                  <span className="wd-channel-mark is-linkedin">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </span>
                  <div>
                    <h3>LinkedIn</h3>
                    <p>A professional voice for services, hiring, and proof.</p>
                  </div>
                </article>
                <article>
                  <span className="wd-channel-mark is-tiktok">
                    <i className="fa-brands fa-tiktok"></i>
                  </span>
                  <div>
                    <h3>TikTok</h3>
                    <p>Short video for people who decide in the first seconds.</p>
                  </div>
                </article>
                <article className="is-wide">
                  <span className="wd-channel-mark is-youtube">
                    <i className="fa-brands fa-youtube"></i>
                  </span>
                  <div>
                    <h3>YouTube</h3>
                    <p>Longer explanations, and shorts when the point is quick.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-approach wd-approach-bleed wd-approach-neo">
          <div className="wd-approach-neo-wave wd-approach-neo-wave-top" aria-hidden="true"></div>
          <div className="wd-approach-neo-wave wd-approach-neo-wave-bottom" aria-hidden="true"></div>
          <div className="container">
            <div className="wd-approach-panel">
              <div className="wd-approach-intro">
                <span className="wd-approach-badge">
                  <i className="fa-solid fa-bolt"></i>
                  {" "}Our Approach
                </span>
                <h2>
                  A clear plan from ideas to{" "}
                  <span>impact.</span>
                </h2>
                <p>Each stage has an owner and something you can review before the next one starts.</p>
              </div>
              <ol className="wd-steps">
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-magnifying-glass"></i>
                    </span>
                    {" "}
                    <span className="wd-no">01</span>
                  </div>
                  <h3>Discover</h3>
                  <p>The audience, the offer, and the channels worth being on.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-layer-group"></i>
                    </span>
                    {" "}
                    <span className="wd-no">02</span>
                  </div>
                  <h3>Plan</h3>
                  <p>Themes, cadence, and what success looks like for the next stretch.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-paintbrush"></i>
                    </span>
                    {" "}
                    <span className="wd-no">03</span>
                  </div>
                  <h3>Create</h3>
                  <p>Copy, design, and video made for approval before it publishes.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-share-nodes"></i>
                    </span>
                    {" "}
                    <span className="wd-no">04</span>
                  </div>
                  <h3>Publish and engage</h3>
                  <p>The calendar goes live, and the comments get a reply.</p>
                </li>
                {" "}
                <li>
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-chart-line"></i>
                    </span>
                    {" "}
                    <span className="wd-no">05</span>
                  </div>
                  <h3>Measure</h3>
                  <p>What was seen, what was saved, and what should change.</p>
                </li>
                {" "}
                <li className="is-active">
                  <div className="wd-step-top">
                    <span className="wd-step-icon">
                      <i className="fa-solid fa-arrows-rotate"></i>
                    </span>
                    {" "}
                    <span className="wd-no">06</span>
                  </div>
                  <h3>Improve</h3>
                  <p>The next month starts from what the last one taught.</p>
                </li>
              </ol>
              <div className="wd-approach-cta">
                <a className="wd-btn" href="/contact">
                  Start a conversation{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-included">
          <div className="container">
            <div className="wd-included-layout">
              <div className="wd-included-copy">
                <span className="wd-kicker">Included</span>
                <h2>Know what's included in your plan.</h2>
                <ul className="wd-checks">
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Audience review and profile setup
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Content calendar and cadence
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Copy, design, and short-form creative
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Scheduling, publishing, and community replies
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Paid campaign support when you want it
                  </li>
                  {" "}
                  <li>
                    <i className="fa-solid fa-check"></i>
                    {" "}Monthly reporting and the next actions
                  </li>
                </ul>
              </div>
              <figure className="wd-included-board" aria-label="A monthly view of social performance">
                <div className="wd-included-ui" aria-hidden="true">
                  <div className="wd-included-top">
                    <span className="wd-included-rev">Revenue</span>
                    <div className="wd-included-tabs">
                      <span>Today</span>
                      {" "}
                      <span>Week</span>
                      {" "}
                      <span className="is-on">Month</span>
                      {" "}
                      <span>Range</span>
                    </div>
                    <span className="wd-included-when">
                      July 2024{" "}
                      <i className="fa-solid fa-chevron-down"></i>
                    </span>
                  </div>
                  <div className="wd-included-body">
                    <div className="wd-included-main">
                      <div className="wd-included-stats">
                        <p>
                          <strong>1,675</strong>
                          {" "}
                          <em>
                            <i className="fa-solid fa-arrow-trend-up"></i>
                            {" "}2.4%
                          </em>
                        </p>
                        <p>
                          <strong>312</strong>
                          {" "}
                          <em>
                            <i className="fa-solid fa-arrow-trend-up"></i>
                            {" "}4.7%
                          </em>
                          {" "}
                          <span>Daily subscriptions</span>
                        </p>
                      </div>
                      <div className="wd-included-chart">
                        <svg viewBox="0 0 640 200" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="wdIncludedFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#7eb6ff" stopOpacity="0.45"></stop>
                              <stop offset="100%" stopColor="#7eb6ff" stopOpacity="0"></stop>
                            </linearGradient>
                          </defs>
                          <g fill="rgba(150,186,255,0.28)">
                            <rect x="10" y="168" width="8" height="18" rx="2"></rect>
                            <rect x="34" y="160" width="8" height="26" rx="2"></rect>
                            <rect x="58" y="154" width="8" height="32" rx="2"></rect>
                            <rect x="82" y="162" width="8" height="24" rx="2"></rect>
                            <rect x="106" y="170" width="8" height="16" rx="2"></rect>
                            <rect x="130" y="158" width="8" height="28" rx="2"></rect>
                            <rect x="154" y="148" width="8" height="38" rx="2"></rect>
                            <rect x="178" y="156" width="8" height="30" rx="2"></rect>
                            <rect x="202" y="166" width="8" height="20" rx="2"></rect>
                            <rect x="226" y="172" width="8" height="14" rx="2"></rect>
                            <rect x="250" y="160" width="8" height="26" rx="2"></rect>
                            <rect x="274" y="150" width="8" height="36" rx="2"></rect>
                            <rect x="298" y="142" width="8" height="44" rx="2"></rect>
                            <rect x="322" y="152" width="8" height="34" rx="2"></rect>
                            <rect x="346" y="164" width="8" height="22" rx="2"></rect>
                            <rect x="370" y="170" width="8" height="16" rx="2"></rect>
                            <rect x="394" y="158" width="8" height="28" rx="2"></rect>
                            <rect x="418" y="146" width="8" height="40" rx="2"></rect>
                            <rect x="442" y="154" width="8" height="32" rx="2"></rect>
                            <rect x="466" y="166" width="8" height="20" rx="2"></rect>
                            <rect x="490" y="174" width="8" height="12" rx="2"></rect>
                            <rect x="514" y="162" width="8" height="24" rx="2"></rect>
                            <rect x="538" y="168" width="8" height="18" rx="2"></rect>
                            <rect x="562" y="158" width="8" height="28" rx="2"></rect>
                            <rect x="586" y="150" width="8" height="36" rx="2"></rect>
                            <rect x="610" y="160" width="8" height="26" rx="2"></rect>
                          </g>
                          <path d="M0 128 C40 136 70 86 112 96 C154 106 176 156 214 146 C252 136 274 74 326 88 C370 100 388 156 430 124 C472 92 508 58 552 78 C590 96 614 142 640 112 L640 200 L0 200 Z" fill="url(#wdIncludedFill)"></path>
                          <path d="M0 128 C40 136 70 86 112 96 C154 106 176 156 214 146 C252 136 274 74 326 88 C370 100 388 156 430 124 C472 92 508 58 552 78 C590 96 614 142 640 112" fill="none" stroke="#d7e8ff" strokeWidth="2.4"></path>
                          <line x1="418" y1="24" x2="418" y2="188" stroke="rgba(190,214,255,0.55)" strokeDasharray="3 4"></line>
                          <circle cx="418" cy="128" r="5" fill="#fff"></circle>
                          <circle cx="418" cy="128" r="10" fill="none" stroke="rgba(255,255,255,0.45)"></circle>
                        </svg>
                        <div className="wd-included-pills">
                          <span>$2,894</span>
                          {" "}
                          <span>287</span>
                        </div>
                        <div className="wd-included-axis">
                          <span>4</span>
                          <span>8</span>
                          <span>12</span>
                          <span>16</span>
                          <span>20</span>
                          <span>24</span>
                          <span>28</span>
                          <span>31</span>
                        </div>
                      </div>
                    </div>
                    <div className="wd-included-cal">
                      <div className="wd-included-days">
                        <span></span>
                        <span>1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>5</span>
                        <span>6</span>
                        {" "}
                        <span>7</span>
                        <span>8</span>
                        <span>9</span>
                        <span>10</span>
                        <span>11</span>
                        <span>12</span>
                        <span>13</span>
                        {" "}
                        <span>14</span>
                        <span className="is-on">15</span>
                        <span className="is-on">16</span>
                        <span className="is-on">17</span>
                        <span className="is-on">18</span>
                        <span className="is-on">19</span>
                        <span>20</span>
                        {" "}
                        <span>21</span>
                        <span>22</span>
                        <span>23</span>
                        <span>24</span>
                        <span>25</span>
                        <span>26</span>
                        <span>27</span>
                        {" "}
                        <span>28</span>
                        <span>29</span>
                        <span>30</span>
                        <span>31</span>
                      </div>
                      <strong>$18,434</strong>
                    </div>
                  </div>
                </div>
                <figcaption>
                  <i className="fa-solid fa-chart-column"></i>
                  <p>Measure what matters to your business.</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="wd-section wd-section-tight wd-reporting">
          <div className="container">
            <div className="wd-reporting-panel">
              <div className="wd-reporting-copy">
                <span className="wd-kicker on-dark">Reporting</span>
                <h2>Measure what matters to your business.</h2>
                <p>
                  The report is about the result you asked for, not a pile of numbers with no decision attached.
                </p>
              </div>
              <ul className="wd-reporting-points">
                <li>
                  <i className="fa-solid fa-eye"></i>
                  <span>Reach and who actually saw the work</span>
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-heart"></i>
                  <span>Engagement, saves, and replies</span>
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-user-plus"></i>
                  <span>Profile visits and follows</span>
                </li>
                {" "}
                <li>
                  <i className="fa-solid fa-arrow-trend-up"></i>
                  <span>What to make more of next month</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="wd-section wd-linkup wd-linkup-orbit" data-orbit-section="">
          <div className="wd-linkup-inner">
            <div className="wd-linkup-orbit-layout">
              <div className="wd-linkup-copy">
                <span className="wd-linkup-pill">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13 2 4 14h7l-1 8 10-14h-7l0-6z"></path>
                  </svg>
                  {" "}Connected
                </span>
                <h2>
                  <span className="wd-social-line">
                    Connect social to
                    <br />
                    the
                  </span>
                  <br />
                  <span>bigger picture.</span>
                </h2>
                <p>Social works harder when the site, search, and the brand story agree.</p>
                <div className="wd-linkup-actions">
                  <a className="wd-btn" href="/contact">
                    Get Started{" "}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14"></path>
                      <path d="m13 6 6 6-6 6"></path>
                    </svg>
                  </a>
                  {" "}
                  <a className="wd-btn wd-btn-line" href="/contact">
                    <span className="wd-play">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M9 7.5v9l8-4.5-8-4.5z"></path>
                      </svg>
                    </span>
                    {" "}See how it works
                  </a>
                </div>
              </div>
              <div className="wd-orbit-stage">
                <svg className="wd-orbit-svg" viewBox="0 0 820 640" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="wdWireGradSocial" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7eb6ff"></stop>
                      <stop offset="100%" stopColor="#2f7bff"></stop>
                    </linearGradient>
                    <filter id="wdWireGlowSocial" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="2.2" result="b"></feGaussianBlur>
                      <feMerge>
                        <feMergeNode in="b"></feMergeNode>
                        <feMergeNode in="SourceGraphic"></feMergeNode>
                      </feMerge>
                    </filter>
                  </defs>
                  <path className="wd-orbit-spoke" data-orbit="0" d="M410 290 C410 240 410 180 410 118" stroke="url(#wdWireGradSocial)" strokeWidth="2.2" filter="url(#wdWireGlowSocial)"></path>
                  <path className="wd-orbit-spoke" data-orbit="1" d="M348 370 C270 360 200 330 150 290" stroke="url(#wdWireGradSocial)" strokeWidth="2.2" filter="url(#wdWireGlowSocial)"></path>
                  <path className="wd-orbit-spoke" data-orbit="2" d="M472 370 C550 360 620 330 670 290" stroke="url(#wdWireGradSocial)" strokeWidth="2.2" filter="url(#wdWireGlowSocial)"></path>
                  <circle className="wd-orbit-dot-core" data-orbit="0" cx="410" cy="118" r="5.5" fill="#2f7bff"></circle>
                  <circle className="wd-orbit-dot-core" data-orbit="1" cx="150" cy="290" r="5.5" fill="#2f7bff"></circle>
                  <circle className="wd-orbit-dot-core" data-orbit="2" cx="670" cy="290" r="5.5" fill="#2f7bff"></circle>
                </svg>
                <div className="wd-orbit-hub" aria-hidden="true">
                  <img src="/assets/images/service/connected-ai-hub.png" alt="" width="220" height="278" />
                </div>
                <article className="wd-orbit-card wd-orbit-search is-active" data-orbit="0">
                  <span className="wd-orbit-ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                      <path d="M8 20h8M12 16v4"></path>
                    </svg>
                  </span>
                  <div>
                    <h3>Website and landing pages</h3>
                    <p>A place for the click to land.</p>
                  </div>
                </article>
                <article className="wd-orbit-card wd-orbit-brand" data-orbit="1">
                  <span className="wd-orbit-ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="11" cy="11" r="6.5"></circle>
                      <path d="m16 16 4 4"></path>
                    </svg>
                  </span>
                  <div>
                    <h3>Search visibility</h3>
                    <p>Pages that can be found after the post.</p>
                  </div>
                </article>
                <article className="wd-orbit-card wd-orbit-market" data-orbit="2">
                  <span className="wd-orbit-ico">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 20h9"></path>
                      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3>Brand and content</h3>
                    <p>One voice across the feed, the site, and the campaigns.</p>
                  </div>
                </article>
              </div>
            </div>
            <div className="wd-orbit-bar" data-active="0">
              <div className="wd-orbit-bar-labels" role="tablist" aria-label="Connected services">
                <button type="button" className="wd-orbit-tab is-active" role="tab" aria-selected="true" data-orbit="0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                    <path d="M8 20h8M12 16v4"></path>
                  </svg>
                  {" "}
                  <span>Website and landing pages</span>
                </button>
                {" "}
                <button type="button" className="wd-orbit-tab" role="tab" aria-selected="false" data-orbit="1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="6.5"></circle>
                    <path d="m16 16 4 4"></path>
                  </svg>
                  {" "}
                  <span>Search visibility</span>
                </button>
                {" "}
                <button type="button" className="wd-orbit-tab" role="tab" aria-selected="false" data-orbit="2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
                  </svg>
                  {" "}
                  <span>Brand and content</span>
                </button>
              </div>
              <div className="wd-orbit-stepper" aria-hidden="true">
                <span className="wd-orbit-node is-current" data-orbit="0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5L20 7"></path>
                  </svg>
                </span>
                {" "}
                <span className="wd-orbit-seg" data-seg="0">
                  <span className="wd-orbit-seg-fill"></span>
                </span>
                {" "}
                <span className="wd-orbit-node" data-orbit="1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5L20 7"></path>
                  </svg>
                </span>
                {" "}
                <span className="wd-orbit-seg" data-seg="1">
                  <span className="wd-orbit-seg-fill"></span>
                </span>
                {" "}
                <span className="wd-orbit-node" data-orbit="2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5L20 7"></path>
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="wd-section wd-faq">
          <div className="container">
            <div className="wd-faq-layout">
              <div className="wd-faq-copy">
                <span className="wd-kicker">Questions</span>
                <h2>
                  Frequently asked{" "}
                  <span>questions.</span>
                </h2>
                <p>Find clear answers to the most common questions about our social media process.</p>
                <a className="wd-faq-btn" href="/contact">
                  Contact Us{" "}
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <div className="wd-faq-list">
                <details className="is-open">
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-share-nodes"></i>
                    </span>
                    {" "}
                    <span>Which platforms should we be on?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        The ones your audience already uses. We start there, instead of opening an account on every network.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-calendar"></i>
                    </span>
                    {" "}
                    <span>How often will you post?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Often enough to stay present, and not so often that the content turns thin. The cadence is part of the plan.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-video"></i>
                    </span>
                    {" "}
                    <span>Do you create the videos and the posts?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Yes. Copy, design, and short-form creative are part of the work, made for you to approve.
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-circle-check"></i>
                    </span>
                    {" "}
                    <span>Will we approve content before it goes live?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>Yes. Nothing publishes until the team has seen it.</p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-bullhorn"></i>
                    </span>
                    {" "}
                    <span>Do you manage Google Ads and Meta ads?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        Yes. We plan, launch and optimise Google Ads (Search, Performance Max, Display and YouTube), Meta ads on Facebook and Instagram, and LinkedIn and TikTok ads. Every campaign has conversion tracking and a monthly report on cost per lead and return on ad spend (ROAS).
                      </p>
                    </div>
                  </div>
                </details>
                <details>
                  <summary>
                    <span className="wd-faq-ico">
                      <i className="fa-solid fa-chart-line"></i>
                    </span>
                    {" "}
                    <span>How do you report?</span>
                    {" "}
                    <i className="fa-solid fa-chevron-down wd-faq-chevron"></i>
                  </summary>
                  <div className="wd-faq-panel">
                    <div className="wd-faq-panel-inner">
                      <p>
                        A monthly read of reach, engagement, and the next actions. The chart is there to support the decision, not replace it.
                      </p>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
