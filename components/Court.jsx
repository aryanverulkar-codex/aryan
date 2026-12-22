"use client";

import { useState } from "react";
import { person, spots } from "@/lib/content";

const HOOP = { x: 250, y: 52 };

// The flight of a shot, seen from above: a shallow curve from the spot to the basket.
function flight({ x, y }) {
  const bend = x <= HOOP.x ? 0.22 : -0.22;
  const cx = (x + HOOP.x) / 2 + (HOOP.y - y) * bend;
  const cy = (y + HOOP.y) / 2 + (x - HOOP.x) * bend;
  return `M${x} ${y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${HOOP.x} ${HOOP.y}`;
}

export default function Court() {
  const [id, setId] = useState(spots[0].id);
  const active = spots.find((s) => s.id === id);
  const path = flight(active);

  return (
    <main className="page">
      <header className="intro">
        <h1>{person.name}</h1>
        <p>{person.intro}</p>
      </header>

      <div className="court">
        <svg viewBox="0 0 500 470" aria-hidden="true">
          <rect className="key" x="170" y="0" width="160" height="190" />
          <g className="paint">
            <path d="M0 -900 V2000 M500 -900 V2000 M0 0 H500" />
            <path d="M170 0 V190 H330 V0" />
            <path d="M190 190 A60 60 0 0 0 310 190" />
            <path d="M30 0 V140 A237.5 237.5 0 0 0 470 140 V0" />
            <path d="M210 40 V52 A40 40 0 0 0 290 52 V40" />
            <path d="M0 470 H500 M190 470 A60 60 0 0 1 310 470" />
            <path d="M220 40 H280" strokeWidth="5" />
          </g>
          <g key={id}>
            <path className="trail" d={path} pathLength="1" />
            <circle className="ball" r="8" style={{ offsetPath: `path("${path}")` }} />
            <circle className="hoop" cx={HOOP.x} cy={HOOP.y} r="9" />
          </g>
        </svg>
        <div className="spots" role="group" aria-label="Work, nearest the basket is most recent">
          {spots.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`spot ${s.label}`}
              style={{ left: `${s.x / 5}%`, top: `${s.y / 4.7}%` }}
              aria-pressed={s.id === id}
              aria-controls="work"
              onClick={() => setId(s.id)}
            >
              <span>{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="work" id="work" aria-live="polite">
        {spots.map((s) => (
          <article key={s.id} data-on={s.id === id}>
            <h2>{s.name}</h2>
            <p className="role">{s.role}<br />{s.when}</p>
            <p>{s.text}</p>
            {s.link && <p><a href={s.link[1]}>{s.link[0]}</a></p>}
          </article>
        ))}
      </div>

      <footer className="foot">
        <p className="hint">Pick a spot on the court. The nearer the basket, the more recent the work.</p>
        <p className="contact">
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.linkedin}>LinkedIn</a>
        </p>
      </footer>
    </main>
  );
}
