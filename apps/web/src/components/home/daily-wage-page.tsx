"use client";

import { useState } from "react";
import Image from "next/image";
import type { DesignConfig, HomeContent, LabourPageCopy } from "@kaamsathi/shared";
import { visualAssets } from "@/design/assets";
import { LabourRequest } from "./labour-form";
import { SiteFooter, SiteHeader } from "./home-page";

type DailyWagePageProps = {
  config: DesignConfig;
  content: HomeContent;
  labour: LabourPageCopy;
};

function linkedContent(content: HomeContent): HomeContent {
  const hrefs: Record<string, string> = {
    home: "/",
    services: "/home-services",
    process: "/#process",
    about: "/#professionals",
    contact: "/#contact",
  };

  return {
    ...content,
    header: {
      ...content.header,
      links: content.header.links.map((link) => ({
        ...link,
        href: hrefs[link.id] ?? link.href,
        current: false,
      })),
    },
  };
}

export function DailyWagePage({ config, content, labour }: DailyWagePageProps) {
  const pageContent = linkedContent(content);
  const [location, setLocation] = useState(content.hero.defaultLocation);
  const [menuOpen, setMenuOpen] = useState(false);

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
            <p className="ks-kicker">{labour.eyebrow}</p>
            <h1 className="ks-display">{labour.title}</h1>
            <p className="ks-lead">{labour.description}</p>
            <p className="ks-arrange">{labour.arrangeNote}</p>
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
      <section className="ks-band" data-surface="page">
        <div className="ks-container ks-labour-wrap">
          <LabourRequest copy={labour} location={location} />
        </div>
      </section>
      <SiteFooter config={config} content={pageContent} />
    </div>
  );
}
