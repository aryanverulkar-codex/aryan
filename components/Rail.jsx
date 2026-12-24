"use client";

import { useEffect, useState } from "react";

// The order stays in view: one slip per ask. The slip you're on hangs lower, the ones already served are ticked.
export default function Rail({ asks }) {
  const [at, setAt] = useState(-1);

  useEffect(() => {
    const sections = asks.map((a) => document.getElementById(a.id));
    let queued = false;
    const read = () => {
      queued = false;
      const line = window.innerHeight * 0.4;
      setAt(sections.reduce((found, s, i) => (s.getBoundingClientRect().top <= line ? i : found), -1));
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [asks]);

  return (
    <nav className="rail" data-out={at >= 0} aria-label="What you asked for">
      <ul>
        {asks.map((a, i) => (
          <li key={a.id} className={a.id} data-state={i < at ? "done" : i === at ? "now" : "next"}>
            <a href={`#${a.id}`} aria-current={i === at ? "true" : undefined}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M3 11 L8 16 L17 4" /></svg>
              {a.short}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
