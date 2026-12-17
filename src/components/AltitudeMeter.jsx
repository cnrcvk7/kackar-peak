import React, { useState, useEffect, useRef, useCallback } from "react";

const KACKAR_HEIGHT = 3937;

export default function AltitudeMeter() {
  const [altitude, setAltitude] = useState(0);
  const rafId = useRef(0);

  const onScroll = useCallback(() => {
    if (rafId.current) return;
    rafId.current = requestAnimationFrame(() => {
      rafId.current = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      const next = Math.round(KACKAR_HEIGHT * (1 - progress));
      setAltitude((prev) => (prev === next ? prev : next));
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [onScroll]);

  return (
    <div className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2">
      <span
        className="font-mono text-[10px] text-white tracking-[0.2em] text-center leading-tight"
        style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
      >
        {altitude >= KACKAR_HEIGHT ? "KAÇKAR ZİRVE" : "ALT"}
      </span>
      <div className="relative h-24 sm:h-32 w-px overflow-hidden rounded-full bg-black/30">
        <div
          className="absolute bottom-0 left-0 right-0 bg-white"
          style={{ height: `${(altitude / KACKAR_HEIGHT) * 100}%` }}
        />
      </div>
      <span
        className="font-mono text-xs text-white font-medium tabular-nums"
        style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
      >
        {altitude}m
      </span>
    </div>
  );
}
