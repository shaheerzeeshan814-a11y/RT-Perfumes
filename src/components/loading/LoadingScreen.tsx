"use strict";

import * as React from "react";
import { useEffect, useState, useCallback, useRef } from "react";
import { gsap } from "gsap";
import { Emblem } from "@/components/layout/Emblem";
import { cn } from "@/lib/utils";

const LOADING_SEEN_KEY = "rt-perfumes-loading-seen";

export function LoadingScreen({
  children,
  autoEnter = true,
}: {
  children: React.ReactNode;
  autoEnter?: boolean;
}) {
  const [stage, setStage] = useState<1 | 2 | 3 | "done">(1);
  const [skipped, setSkipped] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDone = stage === "done";

  const hasSeen =
    typeof window !== "undefined" &&
    localStorage.getItem(LOADING_SEEN_KEY) === "1";

  const enterSite = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    setSkipped(true);
    localStorage.setItem(LOADING_SEEN_KEY, "1");
    setStage("done");
  }, []);

  const finishLoading = useCallback(() => {
    localStorage.setItem(LOADING_SEEN_KEY, "1");
    setStage("done");
  }, []);

  useEffect(() => {
    // Session-aware: returning visitors skip the intro
    if (hasSeen) {
      setStage("done");
      return;
    }

    const tl = gsap.timeline({ onComplete: finishLoading });
    tlRef.current = tl;

    tl.to(containerRef.current, { opacity: 1, duration: 0.6 });

    tl.to(
      ".rt-loading-emblem",
      { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" as any },
      "+=0.6"
    );
    tl.to(
      ".rt-loading-wordmark",
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" as any },
      "-=0.9"
    );
    tl.to(
      ".rt-loading-bottle",
      { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: "power2.out" as any },
      "-=0.7"
    );
    tl.to(
      [".rt-loading-emblem", ".rt-loading-wordmark", ".rt-loading-bottle"],
      { opacity: 0, duration: 0.9, ease: "power2.in" as any },
      "+=1.2"
    );
    tl.to(containerRef.current, { opacity: 0, duration: 0.8 }, "+=0.2");
  }, [hasSeen, finishLoading]);

  useEffect(() => {
    if (stage === "done" && autoEnter) {
      const t = setTimeout(() => {
        setStage("done");
      }, 100);
      return () => clearTimeout(t);
    }
  }, [stage, autoEnter]);

  // Returning visitor or skip: render children immediately
  if ((hasSeen || skipped) && stage !== "done") {
    return <>{children}</>;
  }

  if (stage === "done") {
    return <>{children}</>;
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed inset-0 z-[200] bg-obsidian text-ivory flex flex-col items-center justify-center transition-opacity duration-1000",
        isDone ? "opacity-0 pointer-events-none" : "opacity-1"
      )}
      style={{ opacity: isDone ? 0 : 1 }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-[20%] -left-[20%] w-[60vw] h-[60vw] rounded-full bg-rose-gold/10 blur-[120px] animate-pulse"
          style={{ animationDuration: "8s" }}
        ></div>
        <div
          className="absolute -bottom-[15%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-champagne/10 blur-[100px] animate-pulse"
          style={{ animationDelay: "-2s", animationDuration: "10s" }}
        ></div>
      </div>

      <div className="rt-loading-emblem mb-4 opacity-0 scale-90 transition-all duration-700">
        <Emblem size={72} fill="#B98C73" />
      </div>

      <div
        className="rt-loading-wordmark font-display font-semibold tracking-tight text-sm md:text-base opacity-0 translate-y-4 transition-all duration-700"
      >
        RT PERFUMES
      </div>

      <div
        className="rt-loading-bottle mt-10 opacity-0 scale-95 translate-y-4 transition-all duration-800"
      >
        <svg
          width={110}
          height={110}
          viewBox="0 0 32 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 8c1.5 0 4 0 6 2l2 2 2 6c0 6 0 10-4 12-2 1-4 1-6 1s-4 0-6-1c-4-2-4-6-4-12l2-6 2-2c2-2 4.5-2 6-2Z"
            stroke="#B98C73"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M12 8c1 0 3 0 4 1l1 1 1 4c0 3 0 5-2 6s-3 1-4 1-3 0-4-1c-2-1-2-5-2-6l1-4 1-1c1-1 2-1 3-1Z"
            stroke="#D7BEA2"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M13 20c1.5 0 3 0 4-1s2-1 2-2 0-2-1-2-2 0-3 1c-1 1-2 2-2 2s0 2 1 2 2 1 3 1Z"
            stroke="#B98C73"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.7"
          />
        </svg>
        <p className="mt-4 text-[0.7rem] font-body uppercase tracking-[0.3em] text-champagne/60 opacity-70">
          Experience Emerging
        </p>
      </div>

      <button
        onClick={enterSite}
        className="mt-12 text-xs font-body uppercase tracking-widest text-champagne/50 hover:text-rose-gold transition-colors underline decoration-1px decoration-champagne/20 hover:decoration-rose-gold underline-offset-4 focus:outline-none"
        aria-label="Skip introduction"
      >
        Skip Introduction
      </button>
    </div>
  );
}
