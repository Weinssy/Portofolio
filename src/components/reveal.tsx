"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    setHidden(true);

    const revealIfReached = () => {
      if (node.getBoundingClientRect().top <= window.innerHeight * 1.05) {
        setHidden(false);
        observer.disconnect();
        window.removeEventListener("scroll", revealIfReached);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setHidden(false);
            observer.disconnect();
            window.removeEventListener("scroll", revealIfReached);
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "80px 0px 80px 0px" }
    );

    observer.observe(node);
    window.addEventListener("scroll", revealIfReached, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealIfReached);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={hidden ? "hidden" : "visible"}
      className={`reveal-block ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
