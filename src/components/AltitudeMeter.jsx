import React, { useState, useEffect } from "react";

const KACKAR_HEIGHT = 3937;

export default function AltitudeMeter() {
  const [altitude, setAltitude] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      setAltitude(Math.round(KACKAR_HEIGHT * (1 - progress)));
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2 mix-blend-difference">
      <span className="font-mono text-[10px] text-white tracking-[0.2em] text-center leading-tight">
        {altitude >= KACKAR_HEIGHT ? "KAÇKAR ZİRVE" : "ALT"}
      </span>
      <div className="relative h-24 sm:h-32 w-px bg-white/30 overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 bg-white transition-all duration-150"
          style={{ height: `${(altitude / KACKAR_HEIGHT) * 100}%` }}
        />
      </div>
      <span className="font-mono text-xs text-white font-medium tabular-nums">{altitude}m</span>
    </div>
  );
}