"use client";

import { useState } from "react";

// One memo, four readings. Picking a thinker marks the line they'd stop at and writes the note beside it.
export default function Margin({ memo, readings }) {
  const [id, setId] = useState(readings[0].id);
  const now = readings.find((r) => r.id === id);

  return (
    <div className="margin">
      <fieldset className="thinkers">
        <legend>Read it with</legend>
        {readings.map((r) => (
          <label key={r.id}>
            <input type="radio" name="thinker" value={r.id} checked={r.id === id} onChange={() => setId(r.id)} />
            <span><b>{r.who}<i>{r.field}</i></b>{r.idea}</span>
          </label>
        ))}
      </fieldset>
      <div className="page-of">
        <div className="text">
          <h3>Memo: Breethr, seed round</h3>
          {memo.map((m) => <p key={m.by} data-on={m.by === id}><span>{m.text}</span></p>)}
        </div>
        <aside aria-live="polite" key={id}>
          <p className="idea">{now.idea}</p>
          <p>{now.note}</p>
          <p className="ask">I’d ask: {now.ask}</p>
        </aside>
      </div>
    </div>
  );
}
