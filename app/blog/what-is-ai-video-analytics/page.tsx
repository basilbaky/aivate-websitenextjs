import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { VIDEO_ANALYTICS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("what-is-ai-video-analytics");

export const metadata = articleMetadata(POST, {
  title: "What Is AI Video Analytics? A Guide for CCTV",
  description:
    "AI video analytics watches your CCTV and alerts you to intrusions, missing safety gear, queues and more. How it works, uses, limits and privacy.",
  keywords: ["AI video analytics", "what is AI video analytics", "AI CCTV monitoring", "AI security cameras", "PPE detection", "video analytics Canada"],
});

/** [question, motion detection, AI video analytics] */
const COMPARE = [
  ["What sets off an alert?", "Any movement in the picture", "A specific thing, such as a person or a vehicle"],
  ["Rain, shadows, animals", "Often cause false alarms", "Can usually be told apart"],
  ["Checks for safety gear?", "No", "Yes"],
  ["What you receive", "A notice that something moved", "What happened, where, with a clip"],
];

const SECTIONS: ArticleSection[] = [
  {
    id: "how",
    title: "How AI video analytics works",
    body: (
      <>
        <ol>
          <li><strong>Your cameras send video</strong> as they do now.</li>
          <li><strong>AI software reads each feed</strong> and recognises people, vehicles and objects.</li>
          <li><strong>It checks your rules,</strong> for example &ldquo;nobody in this area after 7 pm&rdquo; or &ldquo;helmets required at the loading bay&rdquo;.</li>
          <li><strong>When a rule is broken, it alerts someone</strong> and attaches the video clip.</li>
        </ol>
        <p>The software can run in the cloud, on a computer at your site, or both.</p>
      </>
    ),
  },
  {
    id: "motion",
    title: "AI video analytics vs motion detection",
    body: (
      <table className="av-pp-table">
        <thead>
          <tr>
            <th scope="col">Question</th>
            <th scope="col">Motion detection</th>
            <th scope="col">AI video analytics</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map(([q, motion, ai]) => (
            <tr key={q}>
              <th scope="row">{q}</th>
              <td data-label="Motion detection">{motion}</td>
              <td data-label="AI video analytics">{ai}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  {
    id: "uses",
    title: "What it can detect, by type of business",
    body: (
      <>
        <h3>Warehouses and factories</h3>
        <p>Missing helmets or vests, forklifts close to people, entry into restricted areas, smoke and falls.</p>
        <h3>Shops</h3>
        <p>Long checkout queues, empty shelves and possible shoplifting.</p>
        <h3>Schools and campuses</h3>
        <p>People on site after hours, unauthorised entry and fights.</p>
        <h3>Yards and car parks</h3>
        <p>Licence plates, vehicle access at gates and crowding.</p>
      </>
    ),
  },
  {
    id: "limits",
    title: "What it cannot do",
    body: (
      <>
        <ul>
          <li>It cannot see what the camera cannot see. Poor angles, dirty lenses and darkness all reduce accuracy.</li>
          <li>It will sometimes be wrong, so a person should check the clip before acting.</li>
          <li>It does not replace a fire alarm or any other safety system that is required by law.</li>
        </ul>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Privacy when you use cameras in Canada",
    body: (
      <>
        <p>
          Video of a person who can be identified is personal information. In Canada, PIPEDA or a provincial privacy law generally
          applies to businesses that record it. As a starting point:
        </p>
        <ul>
          <li>Have a clear reason for each camera.</li>
          <li>Put up signs saying that recording is taking place, and why.</li>
          <li>Limit who can view footage, and delete it when you no longer need it.</li>
          <li>Tell staff how the system is used.</li>
        </ul>
        <p>
          This is general information, not legal advice. The <a href="https://www.priv.gc.ca/" rel="noopener" target="_blank">Office of the Privacy Commissioner of Canada</a> publishes
          guidance on video surveillance.
        </p>
      </>
    ),
  },
  {
    id: "start",
    title: "How to get started",
    body: (
      <>
        <ol>
          <li>Choose the one problem that costs you most, such as after-hours entry or missing safety gear.</li>
          <li>Check that a camera has a clear view of where it happens.</li>
          <li>Try the software on that one feed for a few weeks.</li>
          <li>Count the useful alerts and the false ones, adjust, then add more cameras.</li>
        </ol>
        <p>
          <a href="/products/riva">RIVA</a>, the AI video analytics product we offer, works with the cameras you already have.
        </p>
      </>
    ),
  },
];

export default function VideoAnalyticsArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="AI video analytics is software that watches camera footage for you and sends an alert when it sees something you have asked it to look for, such as an intruder, a worker without a helmet or a long queue. It usually works with the CCTV cameras you already have. A person still decides what to do about each alert."
      sections={SECTIONS}
      faqs={VIDEO_ANALYTICS_FAQS}
      service={{ href: "/products/riva", title: "Try it on your cameras", text: "RIVA watches your existing CCTV and sends alerts with a clip.", button: "Explore RIVA" }}
    />
  );
}
