import type { ReactNode } from "react";
import type { CategoryIconName, SocialIconName } from "@kaamsathi/shared";

type IconProps = {
  className?: string;
};

function IconFrame({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className ?? "ks-icon"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function CategoryGlyph({ name }: { name: CategoryIconName }) {
  switch (name) {
    case "plumbing":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <path d="M8 3v5a4 4 0 0 0 8 0V3" />
          <path d="M6 6h3" />
          <path d="M12 12v6" />
          <path d="M8 18h8" />
        </IconFrame>
      );
    case "electrical":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="currentColor" stroke="none" />
        </IconFrame>
      );
    case "cleaning":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <path d="M9 9h5l1 10a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2L9 9Z" />
          <path d="M10 9V6h3v3" />
          <path d="M13 6h2.5" />
          <path d="M16 3.5 18 6" />
        </IconFrame>
      );
    case "carpentry":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <path d="m14.5 4 5.5 5.5" />
          <path d="m13 5.5 5.5 5.5-2 2L11 7.5l2-2Z" />
          <path d="m11 9-6 6v4h4l6-6" />
        </IconFrame>
      );
    case "painting":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <path d="M4 5h12a2 2 0 0 1 2 2v3H4V5Z" />
          <path d="M8 10v3h5" />
          <path d="M13 13v6" />
        </IconFrame>
      );
    case "appliance":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <circle cx="12" cy="13" r="3.2" />
          <path d="M8 6.5h2" />
        </IconFrame>
      );
    case "ac":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <rect x="3" y="4" width="18" height="10" rx="2" />
          <path d="M6 9h12" />
          <path d="M7 18v-2M12 19v-3M17 18v-2" />
        </IconFrame>
      );
    case "shifting":
      return (
        <IconFrame className="ks-icon ks-cat-glyph">
          <path d="M3 8h10v7H3z" />
          <path d="M13 11h4l3 3v1h-7" />
          <circle cx="7" cy="17.5" r="1.6" />
          <circle cx="16.5" cy="17.5" r="1.6" />
        </IconFrame>
      );
  }
}

export function PinIcon() {
  return (
    <IconFrame>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </IconFrame>
  );
}

export function SearchIcon() {
  return (
    <IconFrame>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-3.5-3.5" />
    </IconFrame>
  );
}

export function ArrowIcon() {
  return (
    <IconFrame>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </IconFrame>
  );
}

export function ChevronIcon() {
  return (
    <IconFrame className="ks-icon ks-icon-sm">
      <path d="m6 9 6 6 6-6" />
    </IconFrame>
  );
}

export function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ks-icon ks-star">
      <path
        fill="currentColor"
        d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.9L12 3Z"
      />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <IconFrame>
      <path d="m5 12 5 5 9-10" />
    </IconFrame>
  );
}

export function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ks-logo-icon">
      <path
        fill="currentColor"
        d="M12 3.2 3 11h2.2v8.2c0 .9.7 1.6 1.6 1.6h4.1v-5.2h2.2v5.2h4.1c.9 0 1.6-.7 1.6-1.6V11H21L12 3.2Z"
      />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <IconFrame>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconFrame>
  );
}

export function CloseIcon() {
  return (
    <IconFrame>
      <path d="m6 6 12 12M18 6 6 18" />
    </IconFrame>
  );
}

export function PhoneIcon() {
  return (
    <IconFrame>
      <path d="M7 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z" />
    </IconFrame>
  );
}

export function MailIcon() {
  return (
    <IconFrame>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </IconFrame>
  );
}

export function SocialIcon({ name }: { name: SocialIconName }) {
  switch (name) {
    case "facebook":
      return (
        <IconFrame>
          <path d="M14 8h2V4h-2c-2.2 0-4 1.8-4 4v2H8v4h2v8h4v-8h2.2l.8-4H14V8Z" />
        </IconFrame>
      );
    case "youtube":
      return (
        <IconFrame>
          <rect x="3" y="6" width="18" height="12" rx="3" />
          <path d="m11 10 5 2-5 2v-4Z" />
        </IconFrame>
      );
    case "x":
      return (
        <IconFrame>
          <path d="m5 5 14 14M19 5 5 19" />
        </IconFrame>
      );
    case "linkedin":
      return (
        <IconFrame>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 10v6M8 7h.01M12 16v-3.5a2 2 0 0 1 4 0V16" />
        </IconFrame>
      );
  }
}
