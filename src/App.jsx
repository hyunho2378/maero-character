import { useCallback, useEffect, useRef, useState } from "react";
import { asset, slides } from "./slides.jsx";

const pad = (n) => String(n).padStart(2, "0");

function indexFromHash() {
  const m = /^#s(\d+)$/.exec(window.location.hash);
  const n = m ? Number(m[1]) - 1 : 0;
  return Math.min(Math.max(n, 0), slides.length - 1);
}

export default function App() {
  const deckRef = useRef(null);
  const [cur, setCur] = useState(0);
  const [toc, setToc] = useState(false);
  const curRef = useRef(0);
  const lockRef = useRef(0);

  const go = useCallback((i, instant = false) => {
    const deck = deckRef.current;
    if (!deck) return;
    const n = Math.min(Math.max(i, 0), slides.length - 1);
    deck.scrollTo({ left: n * deck.clientWidth, behavior: instant ? "auto" : "smooth" });
  }, []);

  // 처음 열 때 해시 위치로 이동
  useEffect(() => {
    const first = indexFromHash();
    const deck = deckRef.current;
    deck.style.scrollSnapType = "none";
    deck.scrollLeft = first * deck.clientWidth;
    curRef.current = first;
    setCur(first);
    requestAnimationFrame(() => {
      deck.style.scrollSnapType = "";
    });
  }, []);

  // 스크롤 위치로 현재 장 계산
  useEffect(() => {
    const deck = deckRef.current;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const i = Math.round(deck.scrollLeft / deck.clientWidth);
        if (i !== curRef.current) {
          curRef.current = i;
          setCur(i);
          window.history.replaceState(null, "", `#s${i + 1}`);
        }
      });
    };
    deck.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => go(curRef.current, true);
    window.addEventListener("resize", onResize);
    return () => {
      deck.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [go]);

  // 키보드와 휠
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") return setToc(false);
      if (toc) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "PageDown" || (k === " " && !e.shiftKey)) {
        e.preventDefault();
        go(curRef.current + 1);
      } else if (k === "ArrowLeft" || k === "PageUp" || (k === " " && e.shiftKey)) {
        e.preventDefault();
        go(curRef.current - 1);
      } else if (k === "Home") {
        e.preventDefault();
        go(0);
      } else if (k === "End") {
        e.preventDefault();
        go(slides.length - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    const deck = deckRef.current;
    const onWheel = (e) => {
      if (toc) return;
      const slide = e.target.closest?.(".slide");
      const scrollable = slide && slide.scrollHeight > slide.clientHeight + 4;
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (horizontal) return;
      if (scrollable) {
        const atEnd = slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 2;
        const atTop = slide.scrollTop <= 0;
        if (!((e.deltaY > 0 && atEnd) || (e.deltaY < 0 && atTop))) return;
      }
      e.preventDefault();
      const now = Date.now();
      if (now - lockRef.current < 650 || Math.abs(e.deltaY) < 8) return;
      lockRef.current = now;
      go(curRef.current + (e.deltaY > 0 ? 1 : -1));
    };
    deck.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKey);
      deck.removeEventListener("wheel", onWheel);
    };
  }, [go, toc]);

  // 현재 장으로 넘어오면 안쪽 스크롤을 처음으로
  useEffect(() => {
    const el = deckRef.current?.children[cur];
    if (el) el.scrollTop = 0;
  }, [cur]);

  const tone = slides[cur].tone;
  const groups = [];
  slides.forEach((s, i) => {
    if (!groups.length || groups[groups.length - 1].label !== s.group) groups.push({ label: s.group, first: i });
  });

  return (
    <div className={`app tone-${tone}`}>
      <header className="bar">
        <a className="logo display" href="#s1" onClick={(e) => { e.preventDefault(); go(0); }}>
          <img src={asset("img/favicon.png")} width="30" height="30" alt="" />
          마에로와 삐삐로
        </a>
        <div className="bar-right">
          <span className="count" aria-live="polite">{pad(cur + 1)} / {pad(slides.length)}</span>
          <button type="button" className="btn-toc" onClick={() => setToc(true)} aria-haspopup="dialog">
            목차
          </button>
        </div>
      </header>

      <main className="deck" ref={deckRef} tabIndex={-1} aria-label="마에로와 삐삐로 장 넘기기">
        {slides.map((s, i) => (
          <section key={s.id} className={`slide tone-${s.tone}${s.bleed ? " bleed" : ""}`} aria-label={`${i + 1}번째 장`} aria-hidden={i !== cur} data-id={s.id}>
            <div className="slide-in">{s.node}</div>
          </section>
        ))}
      </main>

      <button type="button" className="nav nav-prev" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="이전 장">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <button type="button" className="nav nav-next" onClick={() => go(cur + 1)} disabled={cur === slides.length - 1} aria-label="다음 장">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>

      <div className="progress" aria-hidden="true">
        <span style={{ width: `${((cur + 1) / slides.length) * 100}%` }} />
      </div>

      {toc ? (
        <div className="toc" role="dialog" aria-modal="true" aria-label="목차" onClick={() => setToc(false)}>
          <div className="toc-in" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="btn-toc toc-close" onClick={() => setToc(false)}>닫기</button>
            <ol>
              {groups.map((g, gi) => (
                <li key={g.label}>
                  <button
                    type="button"
                    className="display"
                    onClick={() => {
                      setToc(false);
                      go(g.first, true);
                    }}
                  >
                    <span>{pad(gi + 1)}</span>
                    {g.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : null}
    </div>
  );
}
