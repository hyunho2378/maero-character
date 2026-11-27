import { useEffect, useRef } from "react";
import { IMG } from "./images.js";

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

/* 공통 조각 */
function Pic({ n, alt, c = "" }) {
  const [p, w, h] = IMG[n];
  return <img className={`pic ${c}`} src={asset(p)} width={w} height={h} alt={alt} loading="lazy" decoding="async" />;
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      el && el.classList.add("in");
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Lines2({ title, tag = "h2" }) {
  const T = tag;
  return (
    <T className="display">
      {title.split("|").map((t, i) =>
        i === 0 ? (
          <span key={t}>{t}</span>
        ) : (
          <span key={t} className="em">
            <br />
            {t}
          </span>
        )
      )}
    </T>
  );
}

/* 구간 머리: 영문 라벨 + 두 줄 제목 + 짧은 설명 */
function Head({ label, title, desc, tag = "h2" }) {
  return (
    <Reveal className="sh">
      <p className="label">{label}</p>
      <Lines2 title={title} tag={tag} />
      {desc ? <p className="sub">{desc}</p> : null}
    </Reveal>
  );
}

function Band({ tone = "white", c = "", children }) {
  return (
    <section className={`band tone-${tone} ${c}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/* 구간 전환 띠 */
function Bridge({ tone = "blue", children }) {
  return (
    <section className={`bridge tone-${tone}`}>
      <div className="wrap">
        <Reveal>
          <p className="display">{children}</p>
        </Reveal>
      </div>
    </section>
  );
}

function Split({ tone, rev, label, title, lines, btns, media, c = "" }) {
  return (
    <Band tone={tone} c={c}>
      <div className={`split ${rev ? "rev" : ""}`}>
        <Reveal className="split-text">
          <p className="label">{label}</p>
          <Lines2 title={title} />
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          {btns ? <div className="btns">{btns}</div> : null}
        </Reveal>
        <Reveal className="split-media">{media}</Reveal>
      </div>
    </Band>
  );
}

function Btn({ to, tone = "blue", children }) {
  return (
    <a className={`btn btn-${tone}`} href={`#${to}`}>
      {children}
    </a>
  );
}

function PageTop({ tone, label, title, lines }) {
  return (
    <section className={`top tone-${tone}`}>
      <div className="wrap">
        <p className="label">{label}</p>
        <h1 className="display">{title}</h1>
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
    </section>
  );
}

/* 차트 */
function Donut({ pct, label }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg className="donut" viewBox="0 0 140 140" role="img" aria-label={`${label} ${pct}%`}>
      <circle cx="70" cy="70" r={r} fill="none" stroke="#E4E8F0" strokeWidth="18" />
      <circle cx="70" cy="70" r={r} fill="none" stroke="#3172D8" strokeWidth="18" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 70 70)" />
      <text x="70" y="76" textAnchor="middle" className="donut-t">{pct}%</text>
    </svg>
  );
}

function Bars({ rows, max = 100, unit = "%" }) {
  return (
    <div className="bars">
      {rows.map(([name, v]) => (
        <div key={name} className="bar-row">
          <span className="bar-name">{name}</span>
          <span className="bar-track">
            <span className="bar-fill" style={{ width: `${Math.min(100, (v / max) * 100)}%` }} />
          </span>
          <span className="bar-val">
            {v}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

/* 홈 */
function Proof() {
  const items = [
    ["rep_office", "photo", "축제 사무국과 마주 앉은 날", "시제품과 기획을 사무국 기획팀장에게 설명", "사무국 기획팀장과 마주 앉은 주현호 대표"],
    ["agree_pair", "shot", "사무국과 도장을 찍은 날", "권리 확인 협약 양측 날인", "권리 확인 협약서"],
    ["rep_kdm", "photo", "디자이너 앞에 키링을 펼친 날", "KDM+ 디자이너에게 키링과 엽서 시제품 의견을 들음", "디자이너에게 엽서를 보여 주는 주현호 대표"],
    ["rep_wall", "photo", "성수 팝업 키링 벽 앞에서", "김천김밥축제 팝업의 굿즈 진열과 가격대 확인", "성수 팝업 키링 진열벽 앞의 주현호 대표"],
    ["rep_shin", "photo", "교수와 키링 가격을 따져 본 오후", "한양대 신현상 교수에게 가격 의견을 들음", "신현상 교수와 멘토링하는 주현호 대표"],
    ["copyright_done", "shot", "저작권 등록증이 나온 날", "원화 4종 등록 완료와 상표 5건 출원", "저작권 등록 완료 화면"]
  ];
  return (
    <Band tone="soft">
      <Head label="ACTIVITY" title="마에로를 만든|사람과 장면" desc="사무국과 마주 앉고 키링을 들고 현장을 걷던 날들" />
      <div className="proof-grid">
        {items.map(([img, kind, t, l, alt]) => (
          <Reveal key={t}>
            <Pic n={img} alt={alt} c={`proof-img ${kind}`} />
            <h3 className="display">{t}</h3>
            <p>{l}</p>
          </Reveal>
        ))}
      </div>
      <div className="btns btns-center">
        <Btn to="/log">활동 기록</Btn>
      </div>
    </Band>
  );
}

function Home() {
  return (
    <>
      <section className="hero tone-yellow">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display two-lines">
              <span>축제에 처음 온</span>
              <span>관객을 닮은 캐릭터</span>
            </h1>
            <p>춘천마임축제 관객 캐릭터 마에로와 삐삐로</p>
            <div className="btns">
              <Btn to="/character">캐릭터 보기</Btn>
              <Btn to="/story" tone="white">브랜드 스토리</Btn>
            </div>
            <div className="meta">
              <p><b>PROJECT</b>춘천마임축제 관객 캐릭터 IP</p>
              <p><b>BRAND</b>로캐모아</p>
            </div>
          </div>
          <div className="hero-art">
            <div className="disc" aria-hidden="true" />
            <Pic n="maero_blue" alt="파란 가면을 쓴 블루 마에로와 삐삐로" c="h-blue" />
            <Pic n="maero_red" alt="빨간 가면을 쓴 레드 마에로와 삐삐로" c="h-red" />
            <Pic n="maero_basic" alt="꽃을 든 기본 마에로와 삐삐로" c="h-basic" />
          </div>
        </div>
      </section>

      <Band>
        <Head label="OVERVIEW" title="말하지 않는 마임맨과|마음을 대신 외치는 앵무새" desc="관객이 기억하는 축제 장면으로 캐릭터를 설계하고 굿즈와 지역 협업으로 잇는 로컬 캐릭터 브랜딩" />
        <div className="figs two">
          <Reveal>
            <a className="fig" href="#/character/maero">
              <Pic n="only_maero_basic" alt="꽃을 든 기본 마에로" c="fig-img" />
              <h3 className="display">마에로</h3>
              <p>낯을 가리고 조용하지만 배려심 깊은 마임맨</p>
            </a>
          </Reveal>
          <Reveal>
            <a className="fig" href="#/character/pipiro">
              <Pic n="only_pipiro_basic" alt="삐삐로" c="fig-img small" />
              <h3 className="display">삐삐로</h3>
              <p>마에로가 망설일 때 먼저 길을 여는 노란 앵무새</p>
            </a>
          </Reveal>
        </div>
      </Band>

      <Proof />

      <Bridge>BUT 축제에 다녀온 관객의 손에는 굿즈가 없었음</Bridge>

      <Band>
        <Head label="CHARACTER" title="물을 지나면 파란 가면|불 앞에서 빨간 가면" desc="관객 후기 233건에서 가장 많이 나온 말은 불과 물" />
        <div className="figs three">
          {[
            ["maero", "only_maero_basic", "기본 마에로", "축제 입장"],
            ["blue", "only_maero_blue", "블루 마에로", "개막 아!水라장"],
            ["red", "only_maero_red", "레드 마에로", "폐막 도깨비난장"]
          ].map(([to, img, name, when]) => (
            <Reveal key={to}>
              <a className="fig" href={`#/character/${to}`}>
                <Pic n={img} alt={name} c="fig-img" />
                <h3 className="display">{name}</h3>
                <p>{when}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </Band>

      <Split
        tone="soft"
        label="BRAND STORY"
        title="낮에는 물|밤에는 불"
        lines={["개막 아!水라장에서 젖고 폐막 도깨비난장에서 달아오르는 하루"]}
        btns={<Btn to="/story">브랜드 스토리</Btn>}
        media={
          <div className="pair">
            <Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="photo" />
            <Pic n="fest_night" alt="불꽃이 오르는 도깨비난장의 밤" c="photo" />
          </div>
        }
      />

      <Bridge tone="yellow">축제가 끝나도 그날이 손에 남도록</Bridge>

      <Split
        label="GOODS"
        title="장면마다|손에 남는 굿즈"
        lines={["키링과 타투와 엽서와 스티커"]}
        btns={<Btn to="/goods">굿즈 보기</Btn>}
        media={<Pic n="mock_keyring" alt="마에로 아크릴 키링 시안" c="photo" />}
      />

      <Split
        tone="soft"
        rev
        label="BUSINESS"
        title="파트너십과|라이선스"
        lines={["권리 확인 협약 날인과 축제 로고 사용 허락", "축제가 끝난 뒤에도 가게의 포장과 간판에 마에로"]}
        btns={<Btn to="/business">비즈니스 모델</Btn>}
        media={<Pic n="rep_selfie" alt="성수 팝업 매장 앞에 선 주현호 대표" c="photo" />}
      />
    </>
  );
}

/* 캐릭터 */
const TABS = [
  ["/character/maero", "기본 마에로"],
  ["/character/blue", "블루 마에로"],
  ["/character/red", "레드 마에로"],
  ["/character/pipiro", "삐삐로"]
];

function VisualSystem() {
  return (
    <Band tone="soft">
      <Head label="VISUAL SYSTEM" title="한눈에 알아보는|캐릭터 시스템" desc="색과 서체와 턴어라운드" />
      <div className="vs">
        <Reveal>
          <p className="label">COLOR</p>
          <div className="swatches">
            {[["#F4C418", "노랑"], ["#3172D8", "파랑"], ["#FF7373", "빨강"], ["#FFFB9C", "연노랑"]].map(([hex, name]) => (
              <div key={hex} className="swatch">
                <span style={{ background: hex }} />
                <b>{name}</b>
                <i>{hex}</i>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <p className="label">TYPOGRAPHY</p>
          <p className="type-title display">마에로와 삐삐로</p>
          <p className="type-note">제목 Do Hyeon</p>
          <p className="type-body">축제에 처음 온 관객을 닮은 캐릭터</p>
          <p className="type-note">본문 IBM Plex Sans KR</p>
        </Reveal>
      </div>
      <Reveal>
        <p className="label vs-label">TURNAROUND</p>
        <Pic n="turnaround" alt="마에로 앞모습과 옆모습과 뒷모습 턴어라운드 도안" c="wide" />
        <Pic n="poses5" alt="마에로 포즈 다섯 가지" c="wide" />
      </Reveal>
    </Band>
  );
}

function CharIndex() {
  const rows = [
    ["maero", "기본 마에로", "pale", "only_maero_basic", "CHARACTER 01", ["말하지 않는 수줍은 마임맨", "가면을 쓰기 전 낯을 가리고 조용히 둘러보는 모습"]],
    ["blue", "블루 마에로", "blue", "only_maero_blue", "CHARACTER 02", ["물에서 어울림을 배운 모습", "낯선 사람들과 어울리는 자유롭고 사교적인 낮"]],
    ["red", "레드 마에로", "red", "only_maero_red", "CHARACTER 03", ["불에서 용기를 얻은 모습", "밤새 뜨겁게 달아오르는 대담하고 열정적인 밤"]],
    ["pipiro", "삐삐로", "yellow", "only_pipiro_basic", "CHARACTER 04", ["마음을 대신 외치는 노란 앵무새", "마에로가 망설일 때 먼저 길을 여는 조수"]]
  ];
  return (
    <>
      <PageTop tone="white" label="CHARACTER" title="캐릭터" lines={["말하지 않는 마임맨 마에로와", "그 마음을 대신 외치는 삐삐로"]} />
      {rows.map(([to, name, tone, img, label, lines], i) => (
        <Band key={to} tone={tone} c="rowband">
          <Reveal className={`row ${i % 2 ? "rev" : ""}`}>
            <div className="row-text">
              <p className="label">{label}</p>
              <h2 className="display">{name}</h2>
              {lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
              <div className="btns">
                <Btn to={`/character/${to}`} tone={tone === "blue" ? "yellow" : "blue"}>자세히</Btn>
              </div>
            </div>
            <a href={`#/character/${to}`} aria-label={`${name} 자세히`}>
              <Pic n={img} alt={name} c="row-img" />
            </a>
          </Reveal>
        </Band>
      ))}
      <VisualSystem />
    </>
  );
}

function CharNav({ at }) {
  const i = TABS.findIndex(([to]) => to === at);
  const next = TABS[(i + 1) % TABS.length];
  const prev = TABS[(i + TABS.length - 1) % TABS.length];
  return (
    <Band tone="white" c="charnav">
      <div className="charnav-in">
        <a href={`#${prev[0]}`} className="display">이전 {prev[1]}</a>
        <a href={`#${next[0]}`} className="display">다음 {next[1]}</a>
      </div>
    </Band>
  );
}

function Tabs({ at }) {
  return (
    <nav className="tabs" aria-label="캐릭터 메뉴">
      <div className="wrap tabs-in">
        {TABS.map(([to, label]) => (
          <a key={to} href={`#${to}`} className={to === at ? "on" : ""}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function CharHero({ tone, label, name, role, img, alt }) {
  return (
    <section className={`chero tone-${tone}`}>
      <div className="wrap chero-in">
        <div>
          <p className="label">{label}</p>
          <h1 className="display">{name}</h1>
          <p className="role">{role}</p>
        </div>
        <div className="chero-art">
          <div className="disc" aria-hidden="true" />
          <Pic n={img} alt={alt} c="chero-img" />
        </div>
      </div>
    </section>
  );
}

function Maero() {
  return (
    <>
      <Tabs at="/character/maero" />
      <CharHero tone="yellow" label="CHARACTER 01" name="기본 마에로" role="말하지 않는 수줍은 마임맨" img="only_maero_basic" alt="꽃을 든 기본 마에로" />
      <Split
        label="PERSONALITY"
        title="말 대신|몸짓과 표정"
        lines={["낯을 가리고 조용하지만 배려심이 깊은 마임맨", "가면을 쓰기 전 축제에 처음 입장한 모습"]}
        media={<Pic n="maero_basic" alt="꽃을 든 마에로와 삐삐로" c="photo contain" />}
      />
      <Split
        tone="blue"
        rev
        label="AUDIENCE"
        title="축제에 처음 온|관객을 닮음"
        lines={["2026년 관객의 50.5%가 처음 온 사람", "낯설게 와서 물에 어울리고 불에 달아오르는 관객의 자화상"]}
        media={<Pic n="postcard_arrive" alt="마에로와 삐삐로가 도착하는 장면 엽서 시안" c="photo tall-photo" />}
      />
      <Band tone="soft">
        <Head label="TURNAROUND" title="어느 각도에서도|같은 캐릭터" desc="앞과 옆과 뒤 모습 그리고 포즈 다섯 가지" />
        <Reveal>
          <Pic n="turnaround" alt="마에로 턴어라운드 도안" c="wide" />
          <Pic n="poses5" alt="마에로 포즈 다섯 가지" c="wide" />
        </Reveal>
      </Band>
      <Split
        tone="yellow"
        label="GROWTH"
        title="물을 지나면 파란 가면|불 앞에서 빨간 가면"
        lines={["물에서 어울림을 배우고 불에서 용기를 얻는 성장"]}
        btns={
          <>
            <Btn to="/character/blue">블루 마에로</Btn>
            <Btn to="/character/red" tone="white">레드 마에로</Btn>
          </>
        }
        media={
          <div className="pair small">
            <Pic n="only_maero_blue" alt="블루 마에로" c="photo contain" />
            <Pic n="only_maero_red" alt="레드 마에로" c="photo contain" />
          </div>
        }
      />
      <CharNav at="/character/maero" />
    </>
  );
}

function Blue() {
  return (
    <>
      <Tabs at="/character/blue" />
      <CharHero tone="blue" label="CHARACTER 02" name="블루 마에로" role="물에서 어울림을 배운 모습" img="only_maero_blue" alt="파란 가면을 쓴 블루 마에로" />
      <Split
        label="SCENE"
        title="개막 난장|아!水라장"
        lines={["아스팔트에 물을 뿌리고 낯선 사람들이 처음 어울리는 낮", "물에 젖으며 자유롭고 사교적으로 변한 마에로"]}
        media={<Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="photo" />}
      />
      <Split
        tone="blue"
        rev
        label="INSIGHT"
        title="후기에서 찾은|물"
        lines={["관객 후기 233건에서 물은 190번 나온 말", "물 장면을 고른 관객은 춘천 21.6% 수도권 60.0%"]}
        media={<Pic n="postcard_water" alt="물총을 쏘는 블루 마에로 엽서 시안" c="photo" />}
      />
      <Split
        tone="yellow"
        label="GOODS"
        title="물놀이에는|방수 타투"
        lines={["물에 젖어도 남는 마에로", "아!水라장 현장에서 마에로 물총과 방수 타투로 함께 놀기"]}
        btns={<Btn to="/goods">굿즈 보기</Btn>}
        media={<Pic n="tattoo_water" alt="방수 타투 스티커 시제품" c="photo" />}
      />
      <CharNav at="/character/blue" />
    </>
  );
}

function Red() {
  return (
    <>
      <Tabs at="/character/red" />
      <CharHero tone="red" label="CHARACTER 03" name="레드 마에로" role="불에서 용기를 얻은 모습" img="only_maero_red" alt="빨간 가면을 쓴 레드 마에로" />
      <Split
        label="SCENE"
        title="폐막 난장|도깨비난장"
        lines={["불과 도깨비가 새벽까지 이어지는 밤샘 난장", "불 앞에서 밤새 뜨겁게 달아오른 대담하고 열정적인 마에로"]}
        media={<Pic n="fest_night" alt="불꽃이 오르는 도깨비난장의 밤" c="photo" />}
      />
      <Split
        tone="yellow"
        rev
        label="INSIGHT"
        title="후기에서 찾은|불"
        lines={["관객 후기 233건에서 불은 212번 나온 말", "축제의 밤을 떠올리는 말"]}
        media={<Pic n="postcard_fire" alt="레드 마에로와 삐삐로 엽서 시안" c="photo" />}
      />
      <Split
        tone="blue"
        label="GOODS"
        title="밤에는|야광 타투"
        lines={["어둠 속에서 빛나는 마에로", "야광 타투 1장 4,900원으로 출시 예정"]}
        btns={<Btn to="/goods" tone="yellow">굿즈 보기</Btn>}
        media={<Pic n="tattoo_glow" alt="야광 타투 스티커 시제품" c="photo" />}
      />
      <CharNav at="/character/red" />
    </>
  );
}

function Pipiro() {
  return (
    <>
      <Tabs at="/character/pipiro" />
      <CharHero tone="blue" label="CHARACTER 04" name="삐삐로" role="마음을 대신 외치는 노란 앵무새" img="only_pipiro_basic" alt="삐삐로" />
      <Split
        label="ROLE"
        title="말 못 하는|마에로 대신"
        lines={["마에로가 망설일 때 먼저 길을 열어 줌", "활발하고 호기심 많은 긍정 에너지"]}
        media={<Pic n="postcard_water" alt="물총을 쏘는 마에로 곁의 삐삐로" c="photo" />}
      />
      <Split
        tone="yellow"
        rev
        label="MOMENT"
        title="가면을|건네는 순간"
        lines={["물놀이 앞에서 파란 가면을 건넴", "불 앞에서 빨간 가면을 건넴"]}
        media={
          <div className="pair small">
            <Pic n="only_pipiro_blue" alt="파란 가방을 멘 삐삐로" c="photo contain" />
            <Pic n="only_pipiro_red" alt="빨간 가방을 멘 삐삐로" c="photo contain" />
          </div>
        }
      />
      <Split
        label="GOODS"
        title="엽서와 스티커에서도|곁에"
        lines={["장면마다 마에로와 함께 등장하는 조수"]}
        btns={<Btn to="/goods">굿즈 보기</Btn>}
        media={<Pic n="mock_sticker" alt="마에로와 삐삐로 원형 스티커 시안" c="photo" />}
      />
      <CharNav at="/character/pipiro" />
    </>
  );
}

/* 브랜드 스토리 */
function Research() {
  return (
    <Band tone="soft">
      <Head label="RESEARCH" title="고객 조사|관객 설문 결과" desc="소비자 패널과 현장 관객에게 물은 결과" />
      <div className="charts">
        <Reveal className="chart">
          <h3 className="display">후기에서 가장 많이 나온 말</h3>
          <Bars rows={[["불", 212], ["물", 190]]} max={233} unit="번" />
          <p className="insight">관객 후기 233건 속 불과 물</p>
        </Reveal>
        <Reveal className="chart">
          <h3 className="display">캐릭터와 축제 장면</h3>
          <Donut pct={92.2} label="장면과 캐릭터가 어울린다고 답한 관객" />
          <p className="insight">축제 영상을 본 77명 중 71명이 어울린다고 답변</p>
        </Reveal>
        <Reveal className="chart">
          <h3 className="display">기념품 반응</h3>
          <Bars rows={[["키링 선택", 83.1], ["구매 의향", 64.9], ["7,900원 이상 구매", 58.4]]} />
          <p className="insight">갖고 싶은 기념품으로 키링 선택</p>
        </Reveal>
        <Reveal className="chart">
          <h3 className="display">물 장면을 고른 관객</h3>
          <Bars rows={[["춘천 관객", 21.6], ["수도권 관객", 60.0]]} />
          <p className="insight">사는 곳에 따라 고르는 장면이 다름</p>
        </Reveal>
      </div>
    </Band>
  );
}

function Story() {
  return (
    <>
      <section className="photo-hero">
        <Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="ph-img" />
        <div className="ph-copy wrap">
          <p className="label">BRAND STORY</p>
          <Lines2 title="물로 시작해|불로 끝나는 축제" tag="h1" />
          <p>춘천마임축제 관객의 하루</p>
        </div>
      </section>

      <Split
        label="TARGET"
        title="타깃 고객|축제에 처음 온 관객"
        lines={["2026년 관객의 절반이 처음 온 사람", "낯설게 도착해 조용히 둘러보다 물을 만남"]}
        media={<Pic n="postcard_arrive" alt="마에로와 삐삐로가 도착하는 장면 엽서 시안" c="photo tall-photo" />}
      />
      <Split
        tone="blue"
        rev
        label="DAY"
        title="낮에는|물"
        lines={["개막 난장 아!水라장", "아스팔트에 물을 뿌리고 낯선 사람들이 처음 어울리는 낮"]}
        media={<Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="photo" />}
      />
      <Split
        tone="red"
        label="NIGHT"
        title="밤에는|불"
        lines={["폐막 난장 도깨비난장", "불과 도깨비가 새벽까지 이어지는 밤샘 난장"]}
        media={<Pic n="fest_night" alt="불꽃이 오르는 도깨비난장의 밤" c="photo" />}
      />

      <Bridge>BUT 굿즈를 산 사람은 한 명도 없었음</Bridge>

      <Split
        rev
        label="PROBLEM"
        title="빈손으로|돌아가는 길"
        lines={["“끝나고 역 가는 길에 이런 게 있었으면 샀을 듯”", "공식 온라인몰에는 가격과 구매 버튼 없이 상품 7건뿐"]}
        media={<Pic n="online" alt="춘천마임축제 공식 온라인몰 화면" c="shot" />}
      />

      <Research />
      <Bridge>KEY INSIGHT 관객은 물과 불의 하루를 기억하고 키링을 갖고 싶어 함</Bridge>

      <Band>
        <Head label="CUSTOMER JOURNEY" title="고객 여정|축제 전과 중과 후" desc="관객이 도착해서 떠날 때까지" />
        <div className="flow3">
          {[
            ["postcard_arrive", "BEFORE", "축제 전", "춘천역과 시내 정류장에 걸린 파란 가면과 빨간 가면 마에로", "도착 장면 엽서 시안"],
            ["postcard_water", "DURING", "축제 중", "아!水라장 깃발과 판넬 마에로 물총과 방수 타투", "물놀이 장면 엽서 시안"],
            ["postcard_farewell", "AFTER", "축제 후", "사진 옆에 둔 엽서와 키링으로 그날을 다시 떠올림", "작별 장면 엽서 시안"]
          ].map(([img, tag, t, l, alt]) => (
            <Reveal key={t}>
              <Pic n={img} alt={alt} c="photo" />
              <p className="label">{tag}</p>
              <h3 className="display">{t}</h3>
              <p>{l}</p>
            </Reveal>
          ))}
        </div>
        <div className="btns btns-center">
          <Btn to="/goods">굿즈 보기</Btn>
        </div>
      </Band>
    </>
  );
}

/* 굿즈 */
function Goods() {
  const steps = [
    ["only_maero_basic", "원화", "대표가 그린 원화 4종", "step-art"],
    ["mock_keyring", "시안", "키링과 타투와 엽서와 스티커 시안", ""],
    ["key03", "시제품", "조사용 시제품 410개 제작", ""],
    ["rep_wall", "현장 확인", "성수 팝업 키링 진열벽 앞에서 진열 방식 확인", ""],
    ["rep_kodari", "가격 결정", "팝업 가격대를 보고 키링 5,900원 결정", ""]
  ];
  return (
    <>
      <PageTop tone="yellow" label="GOODS" title="장면마다 손에 남는 굿즈" lines={["키링과 타투와 엽서와 스티커"]} />
      <Split
        label="KEYRING"
        title="기본과 블루와 레드를|모으는 키링"
        lines={["1개 5,900원 인지도 확보 후 7,900원"]}
        media={<Pic n="mock_keyring" alt="마에로 아크릴 키링 시안 다섯 종" c="photo" />}
      />
      <Split
        tone="blue"
        rev
        label="TATTOO"
        title="물놀이에는 방수|밤 불놀이에는 야광"
        lines={["야광 타투 1장 4,900원"]}
        media={<Pic n="mock_tattoo" alt="마에로 타투 스티커와 팔에 붙인 모습 시안" c="photo" />}
      />
      <Split
        label="POSTCARD AND STICKER"
        title="엽서와 스티커로|이어지는 세트"
        lines={["기본 장면 세트는 키링과 엽서와 스티커", "7,900원이고 인지도 확보 후 9,900원"]}
        media={
          <div className="pair">
            <Pic n="mock_postcard" alt="마에로 엽서 시안" c="photo" />
            <Pic n="mock_sticker" alt="마에로 원형 스티커 시안" c="photo" />
          </div>
        }
      />
      <Bridge tone="yellow">그림이 손에 쥘 물건이 되는 다섯 장면</Bridge>
      <Band tone="soft">
        <Head label="PRODUCT DEVELOPMENT" title="굿즈 개발 과정|원화에서 출시가까지" desc="먼저 만들어 보고 현장에서 확인" />
        <div className="steps">
          {steps.map(([img, t, l, c], i) => (
            <Reveal key={t}>
              <p className="label">STEP {i + 1}</p>
              <Pic n={img} alt={t} c={`step-img ${c}`} />
              <h3 className="display">{t}</h3>
              <p>{l}</p>
            </Reveal>
          ))}
        </div>
      </Band>
    </>
  );
}

/* 비즈니스 */
function Together() {
  const process = [
    ["01", "굿즈 판매", "마에로 굿즈를 먼저 팔고", "지자체 승인을 기다리지 않음"],
    ["02", "운영계약", "그 결과로 사무국에 제안", "지역당 연 3,000만 원"],
    ["03", "가게 사용권", "가게의 상품과 포장과 간판", "업체당 연 300만 원"]
  ];
  return (
    <>
      <PageTop tone="blue" label="BUSINESS" title="비즈니스 모델" lines={["캐릭터 IP로 만드는 파트너십과 라이선스와 수익"]} />
      <Split
        label="PARTNERSHIP"
        title="파트너십|권리 확인 협약"
        lines={["2026. 11. 16. 권리 확인 협약 양측 날인", "마에로와 삐삐로의 권리는 주현호 대표가 보유", "축제 이름과 로고를 쓰기 전 시안은 사무국과 협의"]}
        media={<Pic n="agree_pair" alt="축제 사무국과 날인한 권리 확인 협약서" c="shot" />}
      />
      <Split
        tone="yellow"
        rev
        label="PARTNERSHIP"
        title="운영 계약|축제 사무국"
        lines={["축제 이름과 로고 사용 허락과 공식 리플렛 지원", "관객 후기와 설문 결과를 해마다 받아 보는 운영계약", "축제 뒤에도 떠올리게 하는 상품을 사무국이 최종 과제로 제시"]}
        media={<Pic n="rep_office" alt="사무국 기획팀장과 마주 앉은 주현호 대표" c="photo" />}
      />
      <Split
        label="LICENSE"
        title="라이선스|지역 가게 사용권"
        lines={["축제가 끝난 뒤에도 가게의 포장과 간판과 판매 상품에 마에로", "지역 업체가 장면 굿즈를 팔고 판매 차익의 20%를 정산", "2027년 춘천 가게 사용권 5곳이 첫 목표"]}
        media={<Pic n="rep_wall" alt="캐릭터 굿즈 매장 키링 진열벽 앞의 주현호 대표" c="photo tall-photo" />}
      />
      <Bridge>하나의 캐릭터 IP가 세 갈래 수익으로 이어짐</Bridge>
      <Band tone="soft">
        <Head label="REVENUE MODEL" title="수익 구조|굿즈에서 계약까지" desc="2027년 춘천 매출 목표는 7,286만 원" />
        <div className="process">
          {process.map(([n, t, a, b]) => (
            <Reveal key={n}>
              <p className="step-n display">{n}</p>
              <h3 className="display">{t}</h3>
              <p>{a}</p>
              <p>{b}</p>
            </Reveal>
          ))}
        </div>
      </Band>
      <Split
        label="EXPANSION"
        title="사업 확장|정선과 동해"
        lines={["정선아리랑제를 여는 정선아리랑문화재단에 제안", "묵호 도째비페스타를 여는 동해문화관광재단에 제안", "같은 방식으로 2029년 축제 8곳에서 매출 11억 726만 원 목표"]}
        media={
          <div className="pair small">
            <Pic n="only_maero_blue" alt="블루 마에로" c="photo contain" />
            <Pic n="only_maero_basic" alt="기본 마에로" c="photo contain" />
            <Pic n="only_maero_red" alt="레드 마에로" c="photo contain" />
          </div>
        }
      />
    </>
  );
}

/* 기록 */
const NEWS = [
  ["11. 18.", "관객이 마에로를 골라 보던 설문", ["한림대 전공박람회 부스 두 곳에서 축제 영상을 본 관객이 설문", "사무국 공식 리플렛 지원과 관객 설문 77명"], "site_survey_maero", "마음에 드는 마에로를 고르는 설문 문항 화면", true],
  ["11. 18.", "답이 숫자로 모이던 현황판", ["관객 설문 사이트를 직접 제작", "11. 18. 17시 12분 기준 응답 현황판"], "site_admin_dash", "설문 응답 현황판 화면", true],
  ["11. 16.", "축제 사무국과 도장을 찍은 날", ["축제 사무국과 주현호 양측 날인", "축제 이름과 로고는 사무국 기준"], "agree_pair", "권리 확인 협약서 날인본", true],
  ["11. 14.", "디자이너 앞에 키링을 펼친 날", ["KDM+ 디자이너에게 키링과 엽서 시제품 의견을 들음", "키링 속 마에로와 삐삐로 사이 간격과 멀리서도 보이는 표현"], "rep_kdm", "디자이너에게 엽서를 보여 주는 주현호 대표"],
  ["11. 13.", "패널의 답이 도착한 날", ["오픈서베이 전국 패널 만 20~59세 9문항", "키링 가격 반응과 축제 방문 의향 확인"], "os_analytics", "패널 응답 분석 화면", true],
  ["11. 11.", "저작권 등록증이 나온 날", ["기본과 블루와 레드 마에로와 삐삐로 원화 4종", "등록번호 C-2026-058672~058675"], "copyright_done", "저작권 등록 완료 화면", true],
  ["11. 8.", "교수와 키링 가격을 따져 본 오후", ["루트임팩트 백현지 매니저와 한양대 신현상 교수 멘토링", "김천김밥축제 팝업 가격대 안에서 키링 출시가를 정함"], "rep_shin", "신현상 교수와 멘토링하는 주현호 대표"],
  ["11. 8.", "성수 팝업 키링 벽 앞에서", ["김천김밥축제 성수 팝업의 굿즈 진열과 가격대 확인", "키링 진열 방식을 눈으로 확인"], "rep_wall", "성수 팝업 키링 진열벽 앞의 주현호 대표"],
  ["11. 8.", "세종대 졸업전시 작품 앞에서", ["졸업전시에서 캐릭터 표현과 관객 동선 확인"], "rep_sejong", "세종대 졸업전시 작품 앞의 주현호 대표"],
  ["11. 6.", "관객의 하루를 다시 그린 날", ["이은솔 교수 CX 자문", "캐릭터 소개 중심 설계를 관객이 도착해서 떠날 때까지의 경험으로 변경"], "rep_eun", "이은솔 교수 자문을 받는 주현호 대표"],
  ["11. 6.~14.", "시제품 상자를 열던 날들", ["키링 70개와 엽서 200장과 원형 스티커 100개와 타투 스티커 40장"], "key03", "자유형 키링 시제품"],
  ["11. 5.", "마에로라는 이름을 출원한 날", ["마에로와 삐삐로 이름을 상품 분류별로 출원"], "trademark", "상표 출원 납부내역 화면", true],
  ["11. 3.", "교수와 마에로를 펼친 아침", ["신동주 교수 자문", "키링 두께 보강과 두 캐릭터가 함께하는 이야기 제안"], "rep_dong", "신동주 교수와 함께 화면을 보는 주현호 대표"],
  ["10. 30.", "축제 사무국과 마주 앉은 날", ["시제품과 기획을 사무국 기획팀장에게 설명", "협약서 검토와 축제 로고 자료 요청", "11. 6. 로고 파일 수령"], "rep_office", "사무국 기획팀장과 마주 앉은 주현호 대표"]
];

function News() {
  return (
    <>
      <PageTop tone="yellow" label="ACTIVITY LOG" title="활동 기록" lines={["사람을 만나고 현장을 걷고 손으로 만든 날들"]} />
      <Band c="feed">
        {NEWS.map(([d, t, lines, img, alt, shot], i) => (
          <Reveal key={d + t} className={`entry ${i % 2 ? "rev" : ""}`}>
            <div className="entry-text">
              <p className="label">{d}</p>
              <h2 className="display">{t}</h2>
              {lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <Pic n={img} alt={alt} c={shot ? "shot" : "photo"} />
          </Reveal>
        ))}
      </Band>
    </>
  );
}

/* 길 찾기 */
const ROUTES = [
  ["/", Home, ""],
  ["/character", CharIndex, "캐릭터"],
  ["/character/maero", Maero, "기본 마에로"],
  ["/character/blue", Blue, "블루 마에로"],
  ["/character/red", Red, "레드 마에로"],
  ["/character/pipiro", Pipiro, "삐삐로"],
  ["/story", Story, "브랜드 스토리"],
  ["/goods", Goods, "굿즈"],
  ["/business", Together, "비즈니스"],
  ["/log", News, "활동 기록"]
];

export const pages = ROUTES;

export function matchRoute(path) {
  const hit = ROUTES.find(([p]) => p === path) || ROUTES[0];
  return { page: hit[1], title: hit[2] };
}
