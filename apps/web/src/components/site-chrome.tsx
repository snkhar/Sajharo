"use client";

import { brand } from "@kaamsathi/shared";
import { BriefcaseBusiness, CircleUserRound, House, Plus, Search, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { trades } from "@/content/trades";
import { isPreview } from "@/data/client";

type NavItem = { href: "/" | "/workers" | "/jobs" | "/post-a-job" | "/list-yourself" | "/account"; label: string };

const headerLinks: NavItem[] = [
  { href: "/workers", label: "Find workers" },
  { href: "/jobs", label: "Jobs" },
  { href: "/post-a-job", label: "Post a job" },
];

const dockLinks: (NavItem & { icon: LucideIcon })[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/workers", label: "Workers", icon: Search },
  { href: "/post-a-job", label: "Post job", icon: Plus },
  { href: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
  { href: "/account", label: "My page", icon: CircleUserRound },
];

const footerGroups: { title: string; links: NavItem[] }[] = [
  {
    title: "Need work done",
    links: [
      { href: "/workers", label: "Find workers" },
      { href: "/post-a-job", label: "Post a job" },
    ],
  },
  {
    title: "Looking for work",
    links: [
      { href: "/list-yourself", label: "List yourself free" },
      { href: "/jobs", label: "See jobs" },
      { href: "/account", label: "My page" },
    ],
  },
];

/** Two people, one above and one below, who together make an S. */
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${brand.name} home`}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#22c55e" />
        <g fill="none" strokeWidth="5" strokeLinecap="round">
          <path stroke="#07111f" d="M21 11h-3.2a4.6 4.6 0 0 0 0 9.2H20" />
          <path stroke="#fff" d="M19 29h3.2a4.6 4.6 0 0 0 0-9.2H20" />
        </g>
        <circle cx="28" cy="11" r="2.9" fill="#07111f" />
        <circle cx="12" cy="29" r="2.9" fill="#fff" />
      </svg>
      {brand.name}
    </Link>
  );
}

function isCurrent(path: string | null, href: string): boolean {
  return path === href || (href !== "/" && Boolean(path?.startsWith(`${href}/`)));
}

function HeaderLinks({ path }: { path: string | null }) {
  return (
    <nav aria-label="Main" className="nav">
      {headerLinks.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={isCurrent(path, href) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

function DockLinks({ path }: { path: string | null }) {
  return (
    <nav aria-label="Quick menu" className="dock">
      {dockLinks.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-current={isCurrent(path, href) ? "page" : undefined}>
          <span>
            <Icon size={22} aria-hidden="true" />
          </span>
          {label}
        </Link>
      ))}
    </nav>
  );
}

/** Marks the open page. Shown unmarked first, because the address is only known in the browser on some pages. */
function WithPath({ links: Links }: { links: typeof HeaderLinks }) {
  return <Links path={usePathname()} />;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Logo />
        <Suspense fallback={<HeaderLinks path={null} />}>
          <WithPath links={HeaderLinks} />
        </Suspense>
        <Link href="/account" className="my-page">
          <CircleUserRound size={20} aria-hidden="true" />
          My page
        </Link>
        <Link href="/list-yourself" className="button small">
          List yourself free
        </Link>
      </div>
    </header>
  );
}

export function Dock() {
  return (
    <Suspense fallback={<DockLinks path={null} />}>
      <WithPath links={DockLinks} />
    </Suspense>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-brand">
          <Logo />
          <p lang="ne">काम छ? कामदार यहीँ छन्।</p>
          <p>Free for workers and customers. You deal with each other directly.</p>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
        <nav aria-label="Popular work">
          <h2>Popular work</h2>
          {trades.slice(0, 4).map((trade) => (
            <Link key={trade.id} href={`/workers?trade=${trade.id}&city=Kathmandu`}>
              {trade.plural}
            </Link>
          ))}
        </nav>
        {isPreview ? (
          <p className="preview-note">Preview. The people, photos, rates and jobs shown are samples, and nothing you add is saved yet.</p>
        ) : null}
      </div>
    </footer>
  );
}
