"use client";

import { useEffect, useRef, useState } from "react";

// Type moment: the words light up once when the section scrolls into view.
export function Statement({ words, accent }: { words: string[]; accent: number }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`statement ${inView ? "is-in" : ""}`} aria-label="About Snkrchoice">
      <div className="wrap">
        <p>
          {words.map((w, i) => (
            <span key={i} className="word">
              {i === accent ? <span>{w}</span> : w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
