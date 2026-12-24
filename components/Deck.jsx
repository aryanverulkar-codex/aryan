"use client";

import { useRef, useState } from "react";

export default function Deck({ slides, title }) {
  const strip = useRef(null);
  const [at, setAt] = useState(0);
  const items = () => [...strip.current.children];

  const onScroll = () => {
    const left = strip.current.scrollLeft;
    const end = left + strip.current.clientWidth >= strip.current.scrollWidth - 4;
    const gaps = items().map((el) => Math.abs(el.offsetLeft - strip.current.offsetLeft - left));
    setAt(end ? slides.length - 1 : gaps.indexOf(Math.min(...gaps)));
  };
  const go = (n) => strip.current.scrollTo({ left: items()[n].offsetLeft - strip.current.offsetLeft, behavior: "smooth" });

  return (
    <div className="deck">
      <div className="deck-head">
        <h3>{title}</h3>
        <p aria-live="polite">{at + 1} of {slides.length}</p>
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
        <button type="button" onClick={() => go(at + 1)} disabled={at === slides.length - 1} aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
      </div>
      <ol ref={strip} onScroll={onScroll} tabIndex={0} aria-label={title}>
        {slides.map((alt, i) => (
          <li key={alt}><img src={`/tastemaker/deck/${String(i + 1).padStart(2, "0")}.jpg`} width="1440" height="810" alt={alt} loading={i > 2 ? "lazy" : undefined} /></li>
        ))}
      </ol>
    </div>
  );
}
