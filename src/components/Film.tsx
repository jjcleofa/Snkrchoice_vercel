"use client";

import { useEffect, useRef, useState } from "react";

type Props = { name: string; children: React.ReactNode; aside?: React.ReactNode; labelledBy: string; first?: boolean };
const tall = "(max-aspect-ratio: 4/5)";

// Full-screen silent campaign film. Plays only while on screen; the still underneath shows until it starts,
// and stays when the visitor prefers reduced motion.
export function Film({ name, children, aside, labelledBy, first = false }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current!;
    v.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) wanted.current = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && wanted.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current!;
    wanted.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="film" aria-labelledby={labelledBy}>
      <picture>
        <source media={tall} srcSet={`/films/${name}-tall.jpg`} />
        <img src={`/films/${name}.jpg`} alt="" fetchPriority={first ? "high" : undefined} loading={first ? "eager" : "lazy"} />
      </picture>
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source media={tall} src={`/films/${name}-tall.mp4`} type="video/mp4" />
        <source src={`/films/${name}.mp4`} type="video/mp4" />
      </video>
      <div className="grain" />
      <div className="film-text grid">
        <div className="film-copy">{children}</div>
        {aside}
        <button type="button" className="btn btn--invert film-btn" onClick={toggle}>
          {playing ? "Pause" : "Play"}
          <span className="visually-hidden"> film</span>
        </button>
      </div>
    </section>
  );
}
