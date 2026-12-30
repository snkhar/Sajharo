import Link from "next/link";
import { brand } from "@kaamsathi/shared";
import { isPreview } from "@/data/client";

const links = [
  { href: "/workers", label: "Find workers" },
  { href: "/jobs", label: "Jobs" },
  { href: "/post-a-job", label: "Post a job" },
  { href: "/account", label: "My page" },
] as const;

function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${brand.name} home`}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill="#22c55e" />
        <path d="M20 9L8.5 19H12v11h6v-7h4v7h6V19h3.5z" fill="#07111f" />
      </svg>
      {brand.name}
    </Link>
  );
}

function NavLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label} className="nav">
      {links.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Logo />
        <NavLinks label="Main" />
        <Link href="/list-yourself" className="button">
          List yourself free
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <svg viewBox="0 0 640 170" aria-hidden="true" className="mountains">
        <path d="M0 170L82 82l34 36L190 30l52 62 42-34 74 70 60-62 48 40 56-34 60 62 58-26v62z" fill="#13243a" />
      </svg>
      <div className="wrap">
        <div>
          <Logo />
          <p lang="ne">काम छ? कामदार यहीँ छन्।</p>
        </div>
        <NavLinks label="Footer" />
        {isPreview ? (
          <p className="preview-note">Preview. The people, rates and jobs shown are samples, and nothing you add is saved yet.</p>
        ) : null}
      </div>
    </footer>
  );
}
