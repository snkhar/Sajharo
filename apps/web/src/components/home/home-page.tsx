"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand, type DesignConfig, type HomeContent } from "@kaamsathi/shared";
import { visualAssets } from "@/design/assets";
import {
  ArrowIcon,
  CategoryGlyph,
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  HouseIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  PinIcon,
  SearchIcon,
  SocialIcon,
  StarIcon,
} from "./icons";

type HomePageProps = {
  config: DesignConfig;
  content: HomeContent;
};

function matches(query: string, values: string[]) {
  const needle = query.trim().toLowerCase();

  if (needle.length === 0) {
    return true;
  }

  return values.join(" ").toLowerCase().includes(needle);
}

export function HomePage({ config, content }: HomePageProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState(content.hero.defaultLocation);
  const [menuOpen, setMenuOpen] = useState(false);
  const categories = content.categories.items.filter((item) =>
    matches(query, [item.label]),
  );
  const people = content.professionals.people.filter((person) =>
    matches(query, [person.name, person.role, person.experience, person.keywords]),
  );
  const visible = config.sections.filter((section) => section.visible);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  }

  return (
    <div
      className="ks-page"
      id="top"
      data-gradient={config.effects.gradientBackground ? "true" : "false"}
    >
      {visible.map((section) => {
        switch (section.id) {
          case "header":
            return (
              <SiteHeader
                key={section.id}
                config={config}
                content={content}
                location={location}
                menuOpen={menuOpen}
                onLocation={setLocation}
                onMenu={setMenuOpen}
              />
            );
          case "hero":
            return (
              <Hero
                key={section.id}
                config={config}
                content={content}
                query={query}
                location={location}
                onQuery={setQuery}
                onLocation={setLocation}
                onSearch={() => scrollTo("categories")}
              />
            );
          case "categories":
            return (
              <Categories
                key={section.id}
                config={config}
                content={content}
                items={categories}
                query={query}
              />
            );
          case "professionals":
            return (
              <Professionals
                key={section.id}
                config={config}
                content={content}
                people={people}
                query={query}
              />
            );
          case "process":
            return (
              <Process
                key={section.id}
                config={config}
                content={content}
                onStart={() => scrollTo("search")}
              />
            );
          case "footer":
            return <SiteFooter key={section.id} config={config} content={content} />;
          default:
            return null;
        }
      })}
    </div>
  );
}

export function SiteHeader({
  config,
  content,
  location,
  menuOpen,
  onLocation,
  onMenu,
}: {
  config: DesignConfig;
  content: HomeContent;
  location: string;
  menuOpen: boolean;
  onLocation: (value: string) => void;
  onMenu: (open: boolean) => void;
}) {
  const serviceLink = content.header.links.find((link) => link.id === "services");
  const links = content.header.links.filter((link) => link.id !== "services");

  return (
    <header
      className="ks-header"
      data-variant={config.header.variant}
      data-sticky={config.header.sticky ? "true" : "false"}
    >
      <div className="ks-container ks-header-bar">
        <Link className="ks-logo" href="/">
          <span className="ks-logo-mark">
            <HouseIcon />
          </span>
          <span>
            <span className="ks-logo-name">{brand.name}</span>
            <span className="ks-logo-tag">{brand.tagline}</span>
          </span>
        </Link>
        <nav className="ks-nav" aria-label="Primary">
          {links.slice(0, 1).map((link) => (
            <a
              key={link.id}
              className="ks-nav-link"
              href={link.href}
              data-current={link.current ? "true" : "false"}
            >
              {link.label}
            </a>
          ))}
          {serviceLink ? (
            <details className="ks-services">
              <summary>
                {serviceLink.label}
                <ChevronIcon />
              </summary>
              <div className="ks-services-menu">
                {content.header.serviceLinks.map((link) => (
                  <a key={link.id} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </details>
          ) : null}
          {links.slice(1).map((link) => (
            <a key={link.id} className="ks-nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ks-header-actions">
          <label className="ks-header-location">
            <PinIcon />
            <select
              aria-label="Location"
              value={location}
              onChange={(event) => onLocation(event.target.value)}
            >
              {content.hero.locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button className="ks-btn" data-style="ghost" data-size="sm" type="button">
            {content.header.loginLabel}
          </button>
          <button className="ks-btn" data-style="solid" data-size="sm" type="button">
            {content.header.signupLabel}
          </button>
          <button
            className="ks-menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => onMenu(!menuOpen)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="ks-sr">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div className="ks-mobile-panel" id="mobile-navigation">
          {content.header.links.map((link) => (
            <a key={link.id} href={link.href} onClick={() => onMenu(false)}>
              {link.label}
            </a>
          ))}
          {content.header.serviceLinks.map((link) => (
            <a key={link.id} href={link.href} onClick={() => onMenu(false)}>
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

function Hero({
  config,
  content,
  query,
  location,
  onQuery,
  onLocation,
  onSearch,
}: {
  config: DesignConfig;
  content: HomeContent;
  query: string;
  location: string;
  onQuery: (value: string) => void;
  onLocation: (value: string) => void;
  onSearch: () => void;
}) {
  return (
    <section className="ks-hero" data-variant={config.hero.variant} aria-labelledby="hero-title">
      <div className="ks-container ks-hero-grid">
        <div className="ks-hero-copy">
          <p className="ks-kicker">{content.hero.badge}</p>
          <h1 id="hero-title" className="ks-display">
            {content.hero.titleLead} <em>{content.hero.titleAccent}</em>
          </h1>
          <p className="ks-lead">{content.hero.description}</p>
          <form
            id="search"
            className="ks-search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              onSearch();
            }}
          >
            <label className="ks-search-field">
              <span className="ks-sr">{content.hero.searchPlaceholder}</span>
              <input
                value={query}
                placeholder={content.hero.searchPlaceholder}
                onChange={(event) => onQuery(event.target.value)}
              />
            </label>
            <label className="ks-search-select">
              <PinIcon />
              <span className="ks-sr">Location</span>
              <select value={location} onChange={(event) => onLocation(event.target.value)}>
                {content.hero.locations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <button className="ks-btn ks-search-button" data-style="solid" data-size="md" type="submit">
              <SearchIcon />
              {content.hero.searchButtonLabel}
            </button>
          </form>
          <div className="ks-popular">
            <span>{content.hero.popularLabel}</span>
            {content.hero.popularServices.map((service) => (
              <button
                key={service}
                className="ks-chip"
                type="button"
                onClick={() => {
                  onQuery(service);
                  onSearch();
                }}
              >
                {service}
              </button>
            ))}
          </div>
          <div className="ks-path-row">
            <a className="ks-path ks-path-labour" href={content.hero.paths.labour.href}>
              <span>{content.hero.paths.labour.kicker}</span>
              <strong>{content.hero.paths.labour.title}</strong>
              <small>{content.hero.paths.labour.description}</small>
              <em>
                {content.hero.paths.labour.action} <ArrowIcon />
              </em>
            </a>
            <a className="ks-path ks-path-home" href={content.hero.paths.home.href}>
              <span>{content.hero.paths.home.kicker}</span>
              <strong>{content.hero.paths.home.title}</strong>
              <small>{content.hero.paths.home.description}</small>
              <em>
                {content.hero.paths.home.action} <ArrowIcon />
              </em>
            </a>
          </div>
          <p className="ks-hint">{content.hero.locationHint.replace("{location}", location)}</p>
        </div>
        <div className="ks-hero-visual" data-glow={config.hero.showGlow ? "true" : "false"}>
          <Image
            src={visualAssets[config.hero.asset]}
            alt={content.hero.imageAlt}
            width={530}
            height={360}
            priority
          />
          {config.hero.showTrustBadge ? (
            <p className="ks-trust">
              <strong>{content.hero.trustValue}</strong>
              <span>{content.hero.trustLabel}</span>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Categories({
  config,
  content,
  items,
  query,
}: {
  config: DesignConfig;
  content: HomeContent;
  items: HomeContent["categories"]["items"];
  query: string;
}) {
  return (
    <section
      className="ks-band"
      id="categories"
      data-surface={config.bands.categories}
      aria-labelledby="categories-title"
    >
      <div className="ks-container">
        <div className="ks-cat-row">
          <article className="ks-cat-intro" data-card={config.card.categoryStyle}>
            <p className="ks-eyebrow">{content.categories.eyebrow}</p>
            <h2 id="categories-title">{content.categories.title}</h2>
            <p>{content.categories.description}</p>
            <a className="ks-icon-button" href="#categories" aria-label="Browse categories">
              <ArrowIcon />
            </a>
          </article>
          {items.map((item) => (
            <article
              key={item.id}
              id={`category-${item.id}`}
              className="ks-cat"
              data-card={config.card.categoryStyle}
            >
              <Image
                className="ks-cat-photo"
                src={visualAssets[item.image]}
                alt=""
                fill
                sizes="140px"
              />
              <span className="ks-cat-shade" aria-hidden="true" />
              <span className="ks-cat-icon" data-tone={item.icon}>
                <CategoryGlyph name={item.icon} />
              </span>
              <h3>{item.label}</h3>
            </article>
          ))}
        </div>
        {query.trim().length > 0 && items.length === 0 ? (
          <p className="ks-empty">{content.hero.emptyResults}</p>
        ) : null}
      </div>
    </section>
  );
}

export function Professionals({
  config,
  content,
  people,
  query,
}: {
  config: DesignConfig;
  content: HomeContent;
  people: HomeContent["professionals"]["people"];
  query: string;
}) {
  return (
    <section
      className="ks-band ks-feature"
      id="professionals"
      data-surface={config.bands.professionals}
      aria-labelledby="professionals-title"
    >
      <div className="ks-container ks-feature-grid">
        <div>
          <p className="ks-eyebrow">{content.professionals.eyebrow}</p>
          <h2 id="professionals-title">{content.professionals.title}</h2>
          <p className="ks-copy">{content.professionals.description}</p>
          <a className="ks-btn" data-style="outline" data-size="md" href="/home-services">
            {content.professionals.viewAllLabel}
            <ArrowIcon />
          </a>
        </div>
        <div className="ks-pro-row" id="professionals-list">
          {people.map((person) => (
            <article key={person.id} id={person.id} className="ks-pro" data-card={config.card.professionalStyle}>
              <Image
                src={visualAssets[person.image]}
                alt={person.name}
                width={100}
                height={108}
              />
              <div>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <p className="ks-rating">
                  <StarIcon />
                  <span>
                    {person.rating.toFixed(1)} ({person.reviews} {content.professionals.reviewsLabel})
                  </span>
                </p>
                <p className="ks-meta">{person.experience}</p>
                <div className="ks-pro-actions">
                  {person.available ? (
                    <span className="ks-available">{content.professionals.availableLabel}</span>
                  ) : null}
                  <a className="ks-btn" data-style="outline" data-size="sm" href={`/home-services#${person.id}`}>
                    {content.professionals.viewProfileLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        {query.trim().length > 0 && people.length === 0 ? (
          <p className="ks-empty">{content.hero.emptyResults}</p>
        ) : null}
      </div>
    </section>
  );
}

function Process({
  config,
  content,
  onStart,
}: {
  config: DesignConfig;
  content: HomeContent;
  onStart: () => void;
}) {
  return (
    <section
      className="ks-band"
      id="process"
      data-surface={config.bands.process}
      aria-labelledby="process-title"
    >
      <div className="ks-container ks-process-layout">
        <div>
          <p className="ks-eyebrow">{content.process.eyebrow}</p>
          <h2 id="process-title">{content.process.title}</h2>
        </div>
        <div className="ks-process-main" data-layout={config.process.layout}>
          <ol className="ks-steps">
            {content.process.steps.map((step, index) => (
              <li key={step.id} className="ks-step">
                <span
                  className="ks-step-index"
                  data-complete={
                    config.process.markLastComplete && index === content.process.steps.length - 1
                      ? "true"
                      : "false"
                  }
                >
                  {config.process.markLastComplete && index === content.process.steps.length - 1 ? (
                    <CheckIcon />
                  ) : (
                    index + 1
                  )}
                </span>
                <span>
                  <strong>{step.title}</strong>
                  <small>{step.description}</small>
                </span>
                {index < content.process.steps.length - 1 ? <ArrowIcon /> : null}
              </li>
            ))}
          </ol>
          <article className="ks-cta">
            <div>
              <h2>{content.process.ctaTitle}</h2>
              <p>{content.process.ctaDescription}</p>
              <button className="ks-btn" data-style="soft" data-size="md" type="button" onClick={onStart}>
                {content.process.ctaLabel}
                <ArrowIcon />
              </button>
            </div>
            <Image
              src={visualAssets[content.process.ctaImage]}
              alt={content.process.ctaImageAlt}
              width={210}
              height={140}
            />
          </article>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ config, content }: { config: DesignConfig; content: HomeContent }) {
  return (
    <footer
      className="ks-footer"
      id="contact"
      data-variant={config.footer.variant}
      data-mountains={config.footer.showMountains ? "true" : "false"}
    >
      <div className="ks-container ks-footer-grid">
        <Link className="ks-logo" href="/">
          <span className="ks-logo-mark">
            <HouseIcon />
          </span>
          <span>
            <span className="ks-logo-name">{brand.name}</span>
            <span className="ks-logo-tag">{brand.tagline}</span>
          </span>
        </Link>
        <div>
          <h2>{content.footer.quickLinksTitle}</h2>
          <ul>
            {content.footer.quickLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{content.footer.servicesTitle}</h2>
          <ul>
            {content.footer.services.map((link) => (
              <li key={link.id}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{content.footer.contactTitle}</h2>
          <p>
            <PhoneIcon />
            <a href={`tel:${content.footer.phone.replace(/\s/g, "")}`}>{content.footer.phone}</a>
          </p>
          <p>
            <MailIcon />
            <a href={`mailto:${content.footer.email}`}>{content.footer.email}</a>
          </p>
        </div>
        <div className="ks-social" aria-label="Social media">
          {content.footer.social.map((item) => (
            <span key={item.id} className="ks-social-icon" title={item.label}>
              <SocialIcon name={item.id} />
              <span className="ks-sr">{item.label}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="ks-container ks-copyright">
        <p>{content.footer.copyright}</p>
      </div>
      <svg className="ks-mountains" viewBox="0 0 1440 180" aria-hidden="true" preserveAspectRatio="none">
        <path
          fill="currentColor"
          d="M0 180 180 70l140 50 160-90 180 80 150-60 170 70 140-50 160 80 160-40V180Z"
        />
      </svg>
    </footer>
  );
}
