"use client";

import React, { useEffect, createContext, useContext, useState } from "react";
import Lenis from "lenis";

interface ScrollContextType {
  scrollProgress: number;
  scrollY: number;
  lenis: Lenis | null;
}

const ScrollContext = createContext<ScrollContextType>({
  scrollProgress: 0,
  scrollY: 0,
  lenis: null,
});

export const useScrollContext = () => useContext(ScrollContext);
export const useSmoothScroll = useScrollContext;

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    // Only initialize smooth scroll on client with screen width > 768px or if supported
    const isTouch = "ontouchstart" in window && window.innerWidth < 768;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      autoResize: true,
    });

    setLenisInstance(lenis);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    lenis.on("scroll", (e: { progress: number; scroll: number }) => {
      setScrollProgress(e.progress);
      setScrollY(e.scroll);
    });

    // Native scroll fallback listener to ensure continuous sync on trackpad/scrollbar
    const handleNativeScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const progress = Math.max(0, Math.min(1, window.scrollY / scrollHeight));
        setScrollProgress(progress);
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", handleNativeScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleNativeScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollProgress, scrollY, lenis: lenisInstance }}>
      {children}
    </ScrollContext.Provider>
  );
}
