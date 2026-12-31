"use client";
/* eslint-disable @next/next/no-img-element -- admins upload slides already sized for the web, and previews are blob: URLs */

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { defaultSlides } from "@/content/slides";
import { store } from "@/data/client";
import type { Slide } from "@/data/types";
import { useLoad } from "@/data/use-load";

const slideTime = 6000;

/** One photo with its text on top. Also used as the preview in the admin panel. */
export function SlideView({ slide, main = false }: { slide: Omit<Slide, "id" | "visible">; main?: boolean }) {
  const Title = main ? "h1" : "h2";
  return (
    <div className="slide">
      {slide.photoUrl ? <img src={slide.photoUrl} alt="" fetchPriority={main ? "high" : "auto"} /> : null}
      <div className="wrap">
        <Title>
          {slide.heading} {slide.highlight ? <span>{slide.highlight}</span> : null}
        </Title>
        {slide.body ? <p>{slide.body}</p> : null}
        <Link href={slide.buttonHref} className="button">
          {slide.buttonLabel}
        </Link>
      </div>
    </div>
  );
}

export function HeroSlider({ initial }: { initial: Slide[] }) {
  const { data } = useLoad("slides", () => store.slides());
  const loaded = data ?? initial;
  const slides = loaded.length > 0 ? loaded : defaultSlides;
  // Starts again from the first photo when an admin adds, removes or reorders slides.
  return <Slides key={slides.map((slide) => slide.id).join()} slides={slides} />;
}

function Slides({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const count = slides.length;

  function show(index: number) {
    const element = track.current;
    if (!element) {
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: ((index + count) % count) * element.clientWidth, behavior: still ? "auto" : "smooth" });
  }

  // Restarts after every change, so a slide the visitor chose gets its full time.
  useEffect(() => {
    if (count < 2 || !playing || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setTimeout(() => {
      const element = track.current;
      element?.scrollTo({ left: ((current + 1) % count) * element.clientWidth, behavior: "smooth" });
    }, slideTime);
    return () => clearTimeout(timer);
  }, [count, current, playing, held]);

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
        {slides.map((slide, index) => (
          <div key={slide.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`} inert={index !== current}>
            <SlideView slide={slide} main={index === 0} />
          </div>
        ))}
      </div>
      {count > 1 ? (
        <>
          <button type="button" className="slider-button previous" aria-label="Previous slide" onClick={() => show(current - 1)}>
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button type="button" className="slider-button next" aria-label="Next slide" onClick={() => show(current + 1)}>
            <ChevronRight size={24} aria-hidden="true" />
          </button>
          <div className="dots">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Slide ${index + 1}: ${slide.heading}`}
                aria-current={index === current ? "true" : undefined}
                onClick={() => show(index)}
              />
            ))}
            <button type="button" className="stop" aria-label={playing ? "Stop the slides" : "Play the slides"} onClick={() => setPlaying(!playing)}>
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
