"use client";

import { useEffect, useRef } from "react";
import type { DesignConfig } from "@kaamsathi/shared";

type NepalSceneProps = {
  config: DesignConfig;
  caption: string;
};

export function NepalScene({ config, caption }: NepalSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cinematic = config.motion.enabled && config.effects.animations;

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !cinematic) {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia(`(max-width: ${config.layout.breakpoints.lg}px)`);
    if ((config.motion.respectReducedMotion && reduce.matches) || narrow.matches) {
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const shift = Math.min(window.scrollY, 280) * 0.06;
        scene.style.setProperty("--ks-shift", `${shift}px`);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [cinematic, config.layout.breakpoints.lg, config.motion.respectReducedMotion]);

  return (
    <div className="ks-scene" ref={sceneRef}>
      <p className="ks-sr">{caption}</p>
      <svg className="ks-scene-svg" viewBox="0 0 560 460" aria-hidden="true">
        <defs>
          <linearGradient id="ks-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(120, 176, 230, 0.28)" />
            <stop offset="0.55" stopColor="rgba(18, 42, 72, 0.05)" />
            <stop offset="1" stopColor="rgba(7, 17, 31, 0)" />
          </linearGradient>
          <linearGradient id="ks-ridge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(186, 214, 232, 0.55)" />
            <stop offset="1" stopColor="rgba(47, 203, 106, 0.08)" />
          </linearGradient>
        </defs>
        <rect width="560" height="460" fill="url(#ks-sky)" />
        <path
          className="ks-ridge ks-ridge-back"
          d="M0 250 70 168 128 214 190 92 248 176 318 70 372 150 438 108 508 188 560 150 560 460 0 460Z"
        />
        <path
          className="ks-ridge"
          fill="url(#ks-ridge)"
          d="M0 310 86 230 150 268 214 176 286 250 352 168 430 246 560 190 560 460 0 460Z"
        />
        <path
          className="ks-city"
          d="M78 332h28l8-26 8 26h22v46H78Zm92 18 18-40 18 40h16l-8 28h-52Zm70-8h18v-22l10-16 10 16v22h16v54H240Zm96 10h46l10-18h18v62H336Z"
        />
        <path
          className="ks-route"
          d="M40 390 C 140 360, 180 330, 250 336 S 360 390, 470 300"
        />
        <circle className="ks-route-node" cx="40" cy="390" r="5" />
        <circle className="ks-route-node ks-route-node-end" cx="470" cy="300" r="6" />
      </svg>
      <p className="ks-float ks-float-a">Valley routes</p>
      <p className="ks-float ks-float-b">Work sites</p>
    </div>
  );
}
