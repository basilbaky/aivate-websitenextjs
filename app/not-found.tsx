// Must use PageShell: Next includes this page's stylesheets on every route, so the legacy SiteShell
// here would load the whole old theme CSS site-wide.
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <PageShell>
      <section className="av-page-hero">
        <div className="av-container">
          <p className="av-eyebrow">Error 404</p>
          <h1 className="av-display">Page not found</h1>
          <p className="av-lead">The page may have moved, or the address has a typo.</p>
          <div className="av-actions">
            <Button href="/">Go to the home page</Button>
            <Button href="/contact" variant="ghost">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
