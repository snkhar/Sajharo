"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { findTrade, type TradeId } from "@/content/trades";
import { TradeIcon } from "./trade-icon";

type Slide = {
  title: string;
  highlight: string;
  body: string;
  href: "/workers" | "/post-a-job" | "/list-yourself";
  action: string;
  photos: { trade: TradeId; alt: string }[];
};

const slides: Slide[] = [
  {
    title: "Find a worker near you.",
    highlight: "Call them directly.",
    body: "Plumbers, masons, painters and helpers in your city, with their own daily rate and phone number.",
    href: "/workers",
    action: "Find workers",
    photos: [
      { trade: "plumbing", alt: "A plumber tightening a pipe under a sink" },
      { trade: "electrical", alt: "An electrician wiring a wall socket" },
    ],
  },
  {
    title: "Need more hands?",
    highlight: "Post the job.",
    body: "Say how many people you need, the day and the pay. You see who wants the work, and you choose.",
    href: "/post-a-job",
    action: "Post a job",
    photos: [
      { trade: "carpentry", alt: "A carpenter planing a plank" },
      { trade: "ac", alt: "A technician opening an air conditioner" },
    ],
  },
  {
    title: "Looking for work?",
    highlight: "Set your own rate.",
    body: "Put up your name, trade and phone number for free. Customers call you, and all the pay is yours.",
    href: "/list-yourself",
    action: "List yourself free",
    photos: [
      { trade: "cleaning", alt: "A cleaner wiping a kitchen counter" },
      { trade: "appliance", alt: "A technician repairing a washing machine" },
    ],
  },
];

const slideTime = 6000;

export function HeroSlider() {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  function show(index: number) {
    const element = track.current;
    if (!element) {
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: ((index + slides.length) % slides.length) * element.clientWidth, behavior: still ? "auto" : "smooth" });
  }

  // Restarts after every change, so a slide the visitor chose gets its full time.
  useEffect(() => {
    if (!playing || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setTimeout(() => show(current + 1), slideTime);
    return () => clearTimeout(timer);
  }, [current, playing, held]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="What you can do on Sajharo"
      className="slider"
      onPointerEnter={(event) => setHeld(event.pointerType === "mouse")}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        ref={track}
        className="slides"
        onScroll={(event) => setCurrent(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
      >
        {slides.map((slide, index) => {
          const Title = index === 0 ? "h1" : "h2";
          return (
            <div key={slide.href} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`} inert={index !== current}>
              <div className="wrap slide">
                <div>
                  <Title>
                    {slide.title} <span>{slide.highlight}</span>
                  </Title>
                  <p className="lead">{slide.body}</p>
                  <Link href={slide.href} className="button">
                    {slide.action}
                  </Link>
                </div>
                <ul className="slide-photos">
                  {slide.photos.map(({ trade, alt }) => (
                    <li key={trade}>
                      <Image src={`/photos/${trade}.jpg`} alt={alt} fill sizes="(max-width: 860px) 46vw, 290px" priority={index === 0} />
                      <span>
                        <TradeIcon trade={trade} size={16} />
                        {findTrade(trade)?.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
      <div className="wrap slider-controls">
        <button type="button" aria-label={playing ? "Stop the slides" : "Play the slides"} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <div className="dots">
          {slides.map((slide, index) => (
            <button
              key={slide.href}
              type="button"
              aria-label={`Slide ${index + 1}: ${slide.title}`}
              aria-current={index === current ? "true" : undefined}
              onClick={() => show(index)}
            />
          ))}
        </div>
        <button type="button" aria-label="Previous slide" onClick={() => show(current - 1)}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => show(current + 1)}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
