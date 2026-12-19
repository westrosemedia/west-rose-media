import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donations",
  description: "Donations for Okotoks Pride are coming soon.",
};

export default function DonationsPage() {
  return (
    <div className="wrap">
      <header className="page-hero">
        <p className="kicker">Donations</p>
        <h1>Coming soon</h1>
        <p className="lede">Coming soon.</p>
        <div className="hero-actions">
          <button className="button" type="button">
            Coming soon
          </button>
        </div>
      </header>
    </div>
  );
}
