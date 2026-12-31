"use client";

import { ArrowUpRight, BriefcaseBusiness, Flag, Images, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isPreview, store } from "@/data/client";
import { useLoad } from "@/data/use-load";
import { LoadFailed, Loading } from "../load-state";
import { SignIn, useUser } from "../session";
import { Logo } from "../site-chrome";

const pages = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/slider", label: "Photo slider", icon: Images },
  { href: "/admin/workers", label: "Workers", icon: Users },
  { href: "/admin/jobs", label: "Jobs", icon: BriefcaseBusiness },
  { href: "/admin/reports", label: "Reports", icon: Flag },
  { href: "/admin/team", label: "Admins", icon: ShieldCheck },
] as const;

/** Shows the panel to admins only. The database checks again on every read and change. */
export function AdminShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const user = useUser();
  const { data: allowed, failed, reload } = useLoad(user ? `admin:${user.id}` : null, () => store.admin.isAdmin());

  if (user !== null && !failed && allowed) {
    return (
      <div className="admin">
        <aside>
          <Logo />
          <nav aria-label="Admin">
            {pages.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                <Icon size={20} aria-hidden="true" />
                {label}
              </Link>
            ))}
            <Link href="/">
              <ArrowUpRight size={20} aria-hidden="true" />
              View website
            </Link>
          </nav>
        </aside>
        <main>
          {isPreview ? <p className="notice">Preview. You can try everything here, but changes go away when you reload the page.</p> : null}
          {children}
        </main>
      </div>
    );
  }
  return (
    <main className="wrap page">
      {user === null ? (
        <SignIn title="Admin panel" reason="Sign in with an admin account." />
      ) : failed ? (
        <LoadFailed what="the admin panel" retry={reload} />
      ) : allowed === false ? (
        <div className="empty">
          <h1>This page is for admins</h1>
          <p>Ask another admin to add your email, then open this page again.</p>
          <Link href="/" className="button">
            Go to the website
          </Link>
        </div>
      ) : (
        <Loading what="the admin panel" />
      )}
    </main>
  );
}
