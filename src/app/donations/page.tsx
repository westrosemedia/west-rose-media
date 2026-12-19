import type { Metadata } from "next";

const etransferEmail = "Okotoks.pride.info@gmail.com";

export const metadata: Metadata = {
  title: "Donations",
  description: `Send an e-transfer to ${etransferEmail}.`,
};

export default function DonationsPage() {
  return (
    <div className="wrap">
      <header className="page-hero">
        <p className="kicker">Donations</p>
        <h1>Support Okotoks Pride</h1>
        <p className="lede">
          The email for e-transfers is{" "}
          <a href={`mailto:${etransferEmail}`}>{etransferEmail}</a>.
        </p>
      </header>
    </div>
  );
}
