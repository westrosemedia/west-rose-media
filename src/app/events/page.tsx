import type { Metadata } from "next";
import Link from "next/link";
import { craftNightLocation, craftNightPlace, org } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Be Gay Do Crafts meets on the first Wednesday of the month. Follow Okotoks Pride for the next dated gathering.",
};

export default function EventsPage() {
  return (
    <>
      <header className="wrap page-hero">
        <p className="kicker">Events</p>
        <h1>What&apos;s on</h1>
        <p className="lede">
          The monthly craft night is the standing gathering. Dated events are
          posted on Instagram and Facebook when they are confirmed.
        </p>
      </header>

      <section className="band ground-blush">
        <div className="wrap event-block">
          <p className="kicker">Monthly</p>
          <h2>Be Gay Do Crafts</h2>
          <p>
            Be Gay Do Crafts meets on the first Wednesday of every month from
            7 PM to 9 PM. Join us any time.
          </p>
          <p className="event-meta">
            {craftNightPlace}
            <br />
            {craftNightLocation}
          </p>
          <p>
            The June 2026 Pride Edition and book club are on{" "}
            <Link href="/past-events">Past events</Link>.
          </p>
          <div className="hero-actions">
            <a className="button" href={org.instagramUrl} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="button" href={org.volunteerUrl} target="_blank" rel="noreferrer">
              Volunteer
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
