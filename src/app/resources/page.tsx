import type { Metadata } from "next";
import Link from "next/link";
import {
  calgaryResources,
  foothillsResources,
  healthResources,
  jumpLinks,
  moreServiceLinks,
  parentLinks,
  resourcesIntro,
  urgentHelp,
  type ContactLink,
  type ServiceResource,
} from "@/lib/resources";

export const metadata: Metadata = {
  title: "2SLGBTQIA+ Safe Services: Okotoks, Foothills and Calgary",
  description:
    "Organizations, health services and support lines that welcome 2SLGBTQIA+ people and their families in Okotoks, the Foothills and Calgary.",
};

function ContactItem({ contact }: { contact: ContactLink }) {
  if (contact.external) {
    return (
      <a href={contact.href} target="_blank" rel="noopener noreferrer">
        {contact.label}
      </a>
    );
  }

  return <a href={contact.href}>{contact.label}</a>;
}

function ServiceCard({ resource }: { resource: ServiceResource }) {
  return (
    <article className="service-card" id={resource.id}>
      <h3>{resource.name}</h3>
      <p>{resource.description}</p>
      {resource.address ? <address>{resource.address}</address> : null}
      {resource.contacts.length > 0 ? (
        <ul className="service-contacts">
          {resource.contacts.map((contact) => (
            <li key={contact.href + contact.label}>
              <ContactItem contact={contact} />
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export default function ResourcesPage() {
  const introBeforeLink = resourcesIntro.replace(" Let us know.", "");

  return (
    <>
      <div className="wrap">
        <header className="page-hero">
          <p className="kicker">Resources</p>
          <h1 className="resources-title">
            2SLGBTQIA+ Safe Services: Okotoks, Foothills and Calgary
          </h1>
          <p className="lede">
            {introBeforeLink}{" "}
            <Link href="/contact">Let us know</Link>.
          </p>
          <nav className="jump-nav" aria-label="Jump to a category">
            <p className="kicker">Jump to</p>
            <ul>
              {jumpLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </header>
      </div>

      <section className="help-now ground-black" id="need-help">
        <div className="wrap">
          <p className="kicker">Urgent</p>
          <h2>Need help right now?</h2>
          <ul className="help-now-list">
            {urgentHelp.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                {item.detail ? <span>{item.detail}</span> : null}
                <span className="help-now-contacts">
                  {item.contacts.map((contact, index) => (
                    <span key={contact.href + contact.label}>
                      {index > 0 ? " · " : null}
                      <ContactItem contact={contact} />
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" id="okotoks-foothills">
        <div className="wrap">
          <h2>In Okotoks and the Foothills</h2>
          <div className="service-grid">
            {foothillsResources.map((resource) => (
              <ServiceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      <section className="band ground-blush" id="calgary-community">
        <div className="wrap">
          <h2>Calgary community organizations</h2>
          <div className="service-grid">
            {calgaryResources.map((resource) => (
              <ServiceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="health">
        <div className="wrap">
          <h2>Health and mental health</h2>
          <div className="service-grid">
            {healthResources.map((resource) => (
              <ServiceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      </section>

      <section className="band ground-coral" id="parents-families">
        <div className="wrap">
          <h2>For parents and families</h2>
          <ul className="plain-list">
            {parentLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" id="more-services">
        <div className="wrap">
          <h2>Find more welcoming businesses and services</h2>
          <ul className="plain-list">
            {moreServiceLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="updated">Last updated: December 2026</p>
        </div>
      </section>
    </>
  );
}
