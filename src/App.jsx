import {
  asset,
  nav,
  hero,
  intro,
  masks,
  problem,
  research,
  flow,
  goods,
  business,
  partner,
  growth,
  record,
  footer
} from "./content.js";

function Img({ src, w, h, alt, lazy = true, className }) {
  return (
    <img
      className={className}
      src={asset(src)}
      width={w}
      height={h}
      alt={alt}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
    />
  );
}

function Cite({ children }) {
  if (!children) return null;
  return <p className="cite">{children}</p>;
}

function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="logo" href="#top">
          <img src={asset("img/favicon.png")} width="32" height="32" alt="" />
          <span>마에로와 삐삐로</span>
        </a>
        <nav className="nav" aria-label="구역 이동">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p className="hero-lead">{hero.lead}</p>
          <p className="hero-tag">{hero.tag}</p>
        </div>
        <div className="hero-art">
          <div className="stage" aria-hidden="true" />
          <Img
            className="hero-img"
            src="img/maero_basic.png"
            w={900}
            h={708}
            alt="꽃을 든 마에로와 곁에 선 삐삐로"
            lazy={false}
          />
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="band band-yellow" id="intro">
      <div className="wrap intro-grid">
        <div className="intro-art">
          <Img src="img/maero_v3.png" w={746} h={900} alt="붓과 팔레트를 든 마에로와 머리 위의 삐삐로" />
          <p className="credit">{intro.credit}</p>
        </div>
        <div className="intro-copy">
          <h2>{intro.title}</h2>
          <div className="duo">
            {[intro.maero, intro.pipiro].map((c) => (
              <div key={c.name}>
                <h3>{c.name}</h3>
                <ul>
                  {c.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="lead-line">{intro.close}</p>
          <Cite>{intro.cite}</Cite>
        </div>
      </div>
    </section>
  );
}

function Masks() {
  return (
    <section className="masks" id="masks">
      <div className="wrap masks-head">
        <h2>{masks.title}</h2>
      </div>
      <div className="mask-strip">
        {masks.items.map((m) => (
          <article key={m.key} className={`mask mask-${m.key}`}>
            <Img src={m.img} w={m.w} h={m.h} alt={m.alt} />
            <div className="mask-text">
              <h3>{m.name}</h3>
              <p className="mask-when">{m.when}</p>
              <p>{m.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap masks-foot">
        <p className="lead-line">{masks.close}</p>
        <div className="colors">
          {masks.colors.map(([hex, name]) => (
            <div key={hex} className="swatch">
              <span style={{ background: hex }} />
              <b>{name}</b>
              <i>{hex}</i>
            </div>
          ))}
        </div>
        <p className="swatch-note">{masks.colorCite}</p>
        <Cite>{masks.cite}</Cite>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="block" id="problem">
      <div className="wrap problem-grid">
        <div className="problem-copy">
          <h2>{problem.title}</h2>
          <blockquote>
            <p>{problem.quote}</p>
            <footer>{problem.quoteBy}</footer>
          </blockquote>
          <ul className="facts">
            {problem.facts.map((f) => (
              <li key={f.text}>
                <p>{f.text}</p>
                <Cite>{f.cite}</Cite>
              </li>
            ))}
          </ul>
        </div>
        <div className="problem-art">
          <Img src={problem.img} w={problem.w} h={problem.h} alt={problem.alt} />
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section className="band band-blue" id="research">
      <div className="wrap research-grid">
        <div>
          <h2>{research.title}</h2>
          <ul className="rows">
            {research.rows.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <Cite>{research.cite}</Cite>
        </div>
        <figure className="photo">
          <Img src={research.img} w={research.w} h={research.h} alt={research.alt} />
          <figcaption>{research.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Flow() {
  return (
    <section className="block block-soft" id="flow">
      <div className="wrap">
        <h2>{flow.title}</h2>
        <div className="flow-grid">
          {flow.steps.map((s) => (
            <article key={s.label} className="flow-step">
              <figure className="photo">
                <Img src={s.img} w={s.w} h={s.h} alt={s.alt} />
                <figcaption>{s.caption}</figcaption>
              </figure>
              <h3>{s.label}</h3>
              <ul>
                {s.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Cite>{flow.cite}</Cite>
      </div>
    </section>
  );
}

function Goods() {
  return (
    <section className="band band-cream" id="goods">
      <div className="wrap">
        <h2>{goods.title}</h2>
        <div className="goods-grid">
          {goods.items.map((g) => (
            <figure key={g.key} className={`good good-${g.key}`}>
              <Img src={g.img} w={g.w} h={g.h} alt={g.alt} />
              <figcaption>
                <h3>{g.name}</h3>
                {g.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="lead-line">{goods.close}</p>
        <Cite>{goods.cite}</Cite>
      </div>
    </section>
  );
}

function Business() {
  return (
    <section className="block" id="business">
      <div className="wrap business-grid">
        <div className="business-copy">
          <h2>{business.title}</h2>
          <dl className="ledger">
            {business.rows.map(([a, b, c]) => (
              <div key={a} className="ledger-row">
                <dt>{a}</dt>
                <dd>
                  <b>{b}</b>
                  <span>{c}</span>
                </dd>
              </div>
            ))}
          </dl>
          {business.sums.map((s) => (
            <p key={s} className="lead-line">
              {s}
            </p>
          ))}
          <Cite>{business.cite}</Cite>
        </div>
        <div className="business-art">
          <Img src={business.img} w={business.w} h={business.h} alt={business.alt} />
        </div>
      </div>
    </section>
  );
}

function Partner() {
  return (
    <section className="band band-red" id="partner">
      <div className="wrap">
        <h2>{partner.title}</h2>
        <div className="partner-grid">
          {partner.cols.map((c) => (
            <div key={c.name}>
              <h3>{c.name}</h3>
              <ul>
                {c.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Cite>{partner.cite}</Cite>
      </div>
    </section>
  );
}

function Growth() {
  return (
    <section className="block" id="growth">
      <div className="wrap">
        <h2>{growth.title}</h2>
        <div className="growth-grid">
          {growth.steps.map((s) => (
            <div key={s.year} className="growth-step">
              <h3>{s.year}</h3>
              <p className="place">{s.place}</p>
              <ul>
                {s.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="rows">
          {growth.rows.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Cite>{growth.cite}</Cite>
      </div>
    </section>
  );
}

function Record() {
  return (
    <section className="band band-yellow" id="record">
      <div className="wrap record-grid">
        <figure className="photo">
          <Img src={record.img} w={record.w} h={record.h} alt={record.alt} />
          <figcaption>{record.caption}</figcaption>
        </figure>
        <div>
          <h2>{record.title}</h2>
          <p className="lead-line">{record.lead}</p>
          <ol className="timeline">
            {record.timeline.map(([d, t]) => (
              <li key={d}>
                <time>{d}</time>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <Cite>{record.cite}</Cite>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <img src={asset("img/maero_basic.png")} width="96" height="76" alt="" />
        <div>
          <p className="footer-name">{footer.name}</p>
          <p>{footer.line}</p>
          <p>{footer.rights}</p>
          <p>{footer.source}</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Masks />
        <Problem />
        <Research />
        <Flow />
        <Goods />
        <Business />
        <Partner />
        <Growth />
        <Record />
      </main>
      <Footer />
    </>
  );
}
