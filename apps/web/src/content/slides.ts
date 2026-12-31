import type { Slide } from "@/data/types";

/** Where a slide's button can lead. */
export const slideLinks = [
  { href: "/workers", label: "Find workers" },
  { href: "/jobs", label: "Jobs" },
  { href: "/post-a-job", label: "Post a job" },
  { href: "/list-yourself", label: "List yourself" },
] as const;

/** The first slides. The database starts with the same three, and admins change them from there. */
export const defaultSlides: Slide[] = [
  {
    id: "find",
    photoUrl: "/slides/find.jpg",
    heading: "Find a worker near you.",
    highlight: "Call them directly.",
    body: "Plumbers, masons, painters and helpers in your city, with their own daily rate and phone number.",
    buttonLabel: "Find workers",
    buttonHref: "/workers",
    visible: true,
  },
  {
    id: "post",
    photoUrl: "/slides/post.jpg",
    heading: "Need more hands?",
    highlight: "Post the job.",
    body: "Say how many people you need, the day and the pay. You see who wants the work, and you choose.",
    buttonLabel: "Post a job",
    buttonHref: "/post-a-job",
    visible: true,
  },
  {
    id: "list",
    photoUrl: "/slides/list.jpg",
    heading: "Looking for work?",
    highlight: "Set your own rate.",
    body: "Put up your name, trade and phone number for free. Customers call you, and all the pay is yours.",
    buttonLabel: "List yourself free",
    buttonHref: "/list-yourself",
    visible: true,
  },
];
