"use client";

import { useState } from "react";
import Image from "next/image";
import type { DesignConfig, HomeContent } from "@kaamsathi/shared";
import { visualAssets } from "@/design/assets";
import { PinIcon, SearchIcon } from "./icons";
import { Categories, Professionals, SiteFooter, SiteHeader } from "./home-page";

type HomeServicesPageProps = {
  config: DesignConfig;
  content: HomeContent;
};

function matches(query: string, values: string[]) {
  const needle = query.trim().toLowerCase();
  return needle.length === 0 || values.join(" ").toLowerCase().includes(needle);
}

export function HomeServicesPage({ config, content }: HomeServicesPageProps) {
  const hrefs: Record<string, string> = {
    home: "/",
    services: "/home-services",
    process: "/#process",
    about: "/#professionals",
    contact: "/#contact",
  };
  const pageContent: HomeContent = {
    ...content,
    header: {
      ...content.header,
      links: content.header.links.map((link) => ({
        ...link,
        href: hrefs[link.id] ?? link.href,
        current: link.id === "services",
      })),
    },
  };
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState(content.hero.defaultLocation);
  const [menuOpen, setMenuOpen] = useState(false);
  const categories = content.categories.items.filter((item) => matches(query, [item.label]));
  const people = content.professionals.people.filter((person) =>
    matches(query, [person.name, person.role, person.experience, person.keywords]),
  );

  return (
    <div className="ks-page" data-gradient={config.effects.gradientBackground ? "true" : "false"}>
      <SiteHeader
        config={config}
        content={pageContent}
        location={location}
        menuOpen={menuOpen}
        onLocation={setLocation}
        onMenu={setMenuOpen}
      />
      <section className="ks-hero ks-hero-page" data-variant={config.hero.variant}>
        <div className="ks-container ks-hero-grid">
          <div className="ks-hero-copy">
            <p className="ks-kicker">Home services</p>
            <h1 className="ks-display">
              Choose a <em>professional.</em>
            </h1>
            <p className="ks-lead">
              Plumbing, electrical, carpentry, painting, repair, and specialist cleaning. This flow is separate from daily-wage labour.
            </p>
            <form
              className="ks-search"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                document.getElementById("professionals")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <label className="ks-search-field">
                <span className="ks-sr">{content.hero.searchPlaceholder}</span>
                <input
                  value={query}
                  placeholder={content.hero.searchPlaceholder}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label className="ks-search-select">
                <PinIcon />
                <span className="ks-sr">Location</span>
                <select value={location} onChange={(event) => setLocation(event.target.value)}>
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
          </div>
        </div>
      </section>
      <Categories config={config} content={content} items={categories} query={query} />
      <Professionals config={config} content={content} people={people} query={query} />
      <SiteFooter config={config} content={pageContent} />
    </div>
  );
}
