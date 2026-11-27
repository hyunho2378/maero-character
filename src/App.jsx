import { useEffect, useState } from "react";
import { asset, pages, matchRoute } from "./pages.jsx";

const NAV = [
  ["/character", "캐릭터"],
  ["/story", "브랜드 스토리"],
  ["/goods", "굿즈"],
  ["/business", "비즈니스"],
  ["/log", "활동 기록"]
];

const REDIRECT = { "/together": "/business", "/news": "/log" };

function readPath() {
  const raw = window.location.hash.replace(/^#/, "");
  const p = raw.startsWith("/") ? raw.replace(/\/+$/, "") || "/" : "/";
  return REDIRECT[p] || p;
}

export default function App() {
  const [path, setPath] = useState(readPath());

  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, "").replace(/\/+$/, "");
    if (REDIRECT[raw]) window.location.replace(`#${REDIRECT[raw]}`);
  }, []);

  useEffect(() => {
    const onHash = () => {
      const p = readPath();
      const raw = window.location.hash.replace(/^#/, "").replace(/\/+$/, "");
      if (REDIRECT[raw]) window.location.replace(`#${p}`);
      setPath(p);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const route = matchRoute(path);
  useEffect(() => {
    document.title = route.title ? `${route.title} | 마에로와 삐삐로` : "마에로와 삐삐로 | 춘천마임축제 관객 캐릭터";
  }, [route.title]);

  const Page = route.page;
  const section = "/" + (path.split("/")[1] || "");

  return (
    <>
      <header className="head">
        <div className="head-in">
          <a className="logo display" href="#/">
            <img src={asset("img/favicon.png")} width="34" height="34" alt="" />
            마에로와 삐삐로
          </a>
          <nav className="nav" aria-label="주 메뉴">
            {NAV.map(([to, label]) => (
              <a key={to} href={`#${to}`} className={section === to ? "on" : ""} aria-current={section === to ? "page" : undefined}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main key={path} className="page">
        <Page path={path} />
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <p className="foot-logo display">마에로와 삐삐로</p>
            <p>춘천마임축제 관객 캐릭터</p>
            <p>로컬 캐릭터 브랜딩 로캐모아</p>
          </div>
          <div>
            <p>저작권 등록번호 C-2026-058672~058675</p>
            <p>수치 출처 2026년 2차 모두의 창업 프로젝트(로컬트랙) 1R 사업계획서 및 활동보고서</p>
          </div>
          <nav className="foot-nav" aria-label="바닥 메뉴">
            {NAV.map(([to, label]) => (
              <a key={to} href={`#${to}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
