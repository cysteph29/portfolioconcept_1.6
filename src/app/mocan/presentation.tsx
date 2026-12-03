"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import styles from "./presentation.module.css";

export function Presentation({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, video, [contenteditable=true]"))) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      setIndex((current) => Math.max(0, Math.min(count - 1, current + (event.key === "ArrowRight" ? 1 : -1))));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count]);

  return (
    <div className={styles.presentation}>
      {slides[index]}
      <nav className={styles.controls} aria-label="Slide navigation">
        <button type="button" aria-label="Previous slide" disabled={index === 0} onClick={() => setIndex(index - 1)}>←</button>
        <span aria-live="polite" aria-atomic="true">{index + 1} / {count}</span>
        <button type="button" aria-label="Next slide" disabled={index === count - 1} onClick={() => setIndex(index + 1)}>→</button>
      </nav>
    </div>
  );
}
