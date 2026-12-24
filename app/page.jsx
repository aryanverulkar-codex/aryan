import Link from "next/link";
import Deck from "@/components/Deck";
import Margin from "@/components/Margin";
import Rail from "@/components/Rail";
import { breethr, built, curiosity, experience, jd, mission, order, person, tastemaker, why } from "@/lib/content";

const tel = `tel:${person.phone.replaceAll(" ", "")}`;
const Out = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
const Tick = () => <svg className="tick" viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M3 11 L8 16 L17 4" /></svg>;
const Points = ({ items }) => <ul className="points">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

// The line from the order that this part of the page answers.
const Ask = ({ n }) => <p className="ask-line"><Tick />{n + 1} {order.asks[n].ask}</p>;

function Court() {
  return (
    <svg className="court" viewBox="0 0 500 322" aria-hidden="true">
      <path d="M1 322 V1 H499 V322 M170 0 V190 H330 V0 M190 190 A60 60 0 0 0 310 190 M30 0 V140 A237.5 237.5 0 0 0 470 140 V0 M210 40 V52 A40 40 0 0 0 290 52 V40 M220 40 H280" />
      <circle cx="250" cy="52" r="10" className="hoop" />
      <path className="shot" pathLength="1" d="M432 262 Q400 90 250 52" />
      <circle cx="432" cy="262" r="13" className="ball" />
    </svg>
  );
}

export default function Page() {
  return (
    <>
      <Rail asks={order.asks} />

      <header className="hero">
        <div className="ghost" aria-hidden="true">Fiori August One Tastemaker ANQ GrowthCap Kelp</div>
        <div className="hello">
          <h1>{person.greeting}</h1>
          <p>{person.intro}</p>
          <div className="bring">
            <h2>{person.bring.title}</h2>
            <p>{person.bring.text.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))}</p>
          </div>
          <p className="contact">
            <a href={`mailto:${person.email}`}>Email</a>
            <Out href={person.linkedin}>LinkedIn</Out>
            <a href={tel}>{person.phone}</a>
          </p>
        </div>
        <div className="printer">
          <div className="slot" />
          <div className="feed">
            <div className="slip order">
              <p className="head">{order.table}<br />{order.role}</p>
              <p className="head">From: {person.name}<br />{person.degree}</p>
              <ol>
                {order.asks.map((a, i) => (
                  <li key={a.id}><a href={`#${a.id}`}><Tick /><span>{i + 1}</span><span>{a.ask}</span></a></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="copy white">
          <div className="mission">
            <div>
              <h2>{mission.text}</h2>
              <p>{mission.line}</p>
            </div>
            <div>
              {mission.quotes.map((q) => (
                <figure key={q.by}>
                  <blockquote>“{q.text}”</blockquote>
                  <figcaption>{q.href ? <Out href={q.href}>{q.by}</Out> : q.by}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="curious">
            <div>
              <h3>{curiosity.headline}</h3>
              <p>{curiosity.text}</p>
              <dl>{curiosity.gives.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
            <Court />
          </div>
        </section>

        <section className="copy yellow" id="built">
          <Ask n={0} />
          <h2 className="work-title">{experience.headline}</h2>
          <ol className="work">
            {experience.jobs.map((j) => (
              <li key={j.where}>
                <p className="when"><b>{j.year}</b>{j.months}</p>
                <article>
                  <header>
                    <h3><Out href={j.href}>{j.where}</Out></h3>
                    <p className="what"><span>{j.what}</span></p>
                    <p className="role">{j.role}</p>
                  </header>
                  <div>
                    <p className="sub">{j.sub}</p>
                    <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="line-up">
          <h3>{jd.headline}</h3>
          <ul>
            {jd.rows.map(([want, did]) => (
              <li key={want}><div className="slip"><p className="head"><Tick />{want}</p><Points items={did} /></div></li>
            ))}
          </ul>
        </section>

        <section className="copy white">
          <div className="things">
            <h3>{built.headline}</h3>
            {built.things.map((t) => (
              <article key={t.name}>
                <img src={t.image.src} alt={t.image.alt} />
                <h4>{t.name}</h4>
                <Points items={t.points} />
              </article>
            ))}
          </div>
        </section>

        <section className="taste" id="proudest">
          <div className="taste-dark">
            <Ask n={1} />
            <div className="taste-top">
              <Deck slides={tastemaker.deck} title={tastemaker.deckTitle} />
              <div className="taste-side">
                <h2 className="brand"><span aria-hidden="true">T</span>{tastemaker.name}</h2>
                <p className="line">{tastemaker.line}</p>
                <p className="note">{tastemaker.note}</p>
              </div>
            </div>
          </div>
          <div className="taste-light">
            <h3>{tastemaker.choicesTitle}</h3>
            <ol className="choices">
              {tastemaker.choices.map((c) => (
                <li key={c.chose}>
                  <h4>{c.chose}</h4>
                  <p><b>What it was</b>{c.was}</p>
                  <p><b>What it became</b>{c.became}</p>
                  <p className="cost"><b>What it cost</b>{c.cost}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bh" id="back">
          <Ask n={2} />
          <div className="pick">
            <h2>{breethr.headline}</h2>
            <p>{breethr.text}</p>
          </div>
          <div className="bh-show">
            <figure>
              <img src={breethr.image.src} alt={breethr.image.alt} width="1031" height="578" />
              <figcaption>{breethr.image.caption}</figcaption>
            </figure>
            <dl className="readout">{breethr.readout.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <p className="view">{breethr.view}</p>
          <Margin memo={breethr.memo} readings={breethr.readings} />
          <div className="gap">
            <h3>{breethr.gap.title}</h3>
            <div>
              <p className="bar now" style={{ "--w": breethr.gap.now / breethr.gap.target }}><i />{breethr.gap.nowText}</p>
              <p className="bar" style={{ "--w": 1 }}><i />{breethr.gap.targetText}</p>
            </div>
            <Link className="pill" href="/breethr">{breethr.link}</Link>
          </div>
        </section>

        <section className="cheque" id="why">
          <div>
            <Ask n={3} />
            <h2>{why.headline}</h2>
            <p>{why.text}</p>
          </div>
          <div className="slip bill">
            <p className="head">The bill for {order.table}</p>
            <dl>{why.bill.map(([k, ...v]) => <div key={k}><dt>{k}</dt>{v.map((t) => <dd key={t}>{t}</dd>)}</div>)}</dl>
            <p className="total"><span>{why.total[0]}</span><span>{why.total[1]}</span></p>
            <a className="button" href={`mailto:${person.email}`}>Email Aryan</a>
            <p className="contact"><Out href={person.linkedin}>LinkedIn</Out><a href={tel}>{person.phone}</a></p>
            <p className="signoff">“{why.signoff}”<br /><small>{why.signoffBy}</small></p>
          </div>
        </section>
      </main>
    </>
  );
}
