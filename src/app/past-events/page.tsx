import type { Metadata } from "next";
import { FestivalPhotos } from "@/components/festival-photos";
import { pastEvents } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Past events",
  description:
    "The 2026 Okotoks Pride festival, Be Gay Do Crafts Pride Edition, and the Okotoks Pride Book Club.",
};

export default function PastEventsPage() {
  return (
    <>
      <header className="ground-black">
        <div className="wrap page-hero">
          <p className="kicker">Past events</p>
          <h1>Look what we made</h1>
          <p className="lede">
            Festival photos, then the 2026 gatherings in Okotoks.
          </p>
        </div>
      </header>

      <section className="band">
        <div className="wrap band-intro">
          <h2>Festival photos</h2>
        </div>
        <FestivalPhotos />
      </section>

      {pastEvents.map((event, index) => (
        <section
          className={`band event-block ${index === 0 ? "ground-blush" : index === 1 ? "ground-coral" : ""}`}
          key={event.slug}
          id={event.slug}
        >
          <div className="wrap">
            <p className="kicker">{event.kicker}</p>
            <h2>{event.title}</h2>
            <p className="event-meta">
              {event.when}
              <br />
              {event.where}
            </p>
            {event.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
