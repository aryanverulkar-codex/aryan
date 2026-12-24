import Link from "next/link";
import Radar from "@/components/Radar";
import { memo, person } from "@/lib/content";

export const metadata = { title: `${memo.title}, ${person.name}`, description: memo.call };

const List = ({ items }) => <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
const Row = ({ title, children }) => <section><h2>{title}</h2><div>{children}</div></section>;

export default function Breethr() {
  return (
    <main className="bh bh-page">
      <Link className="pill" href="/#back">Back to the application</Link>
      <h1>{memo.title}</h1>
      <p className="call">{memo.call}</p>
      <figure>
        <img src={memo.image.src} alt={memo.image.alt} width="1564" height="874" />
        <figcaption>{memo.image.caption}</figcaption>
      </figure>
      <div className="rows">
        {memo.parts.map(([title, text]) => <Row key={title} title={title}><p>{text}</p></Row>)}
      </div>
      <section className="fit">
        <h2>{memo.fit.title}</h2>
        <p className="verdict">{memo.fit.verdict}</p>
        <div className="fit-show">
          <Radar points={memo.fit.points} label={`Fit with Lightspeed’s thesis, out of 5. ${memo.fit.points.map((p) => `${p.name}: ${p.score}`).join(". ")}`} />
          <dl>{memo.fit.points.map((p) => <div key={p.name}><dt>{p.name}<b>{p.score} / 5</b></dt><dd>{p.why}</dd></div>)}</dl>
        </div>
        <p className="ask">{memo.fit.ask}</p>
        <p className="small">{memo.fit.note}</p>
      </section>
      <section className="founder">
        <h2>{memo.founder.title}</h2>
        <dl>{memo.founder.notes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <div className="rows">
        <Row title={memo.risksTitle}><List items={memo.risks} /></Row>
        <Row title={memo.mindTitle}><p>{memo.mind}</p></Row>
        <Row title={memo.asksTitle}><List items={memo.asks} /></Row>
        <Row title="Sources">
          <p>{memo.sourcesNote}</p>
          <ul>{memo.sources.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>)}</ul>
        </Row>
      </div>
    </main>
  );
}
