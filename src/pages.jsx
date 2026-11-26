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

function Band({ tone = "white", c = "", children }) {
  return (
    <section className={`band tone-${tone} ${c}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

function Split({ tone, rev, title, lines, btns, media, c = "" }) {
  return (
    <Band tone={tone} c={c}>
      <div className={`split ${rev ? "rev" : ""}`}>
        <Reveal className="split-text">
          <h2 className="display">
            {title.split("|").map((t, i) => (
              <span key={t}>
                {i ? <br /> : null}
                {t}
              </span>
            ))}
          </h2>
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

function Panel({ tone, children, c = "" }) {
  return <div className={`panel panel-${tone} ${c}`}>{children}</div>;
}

function PageTop({ tone, title, lines }) {
  return (
    <section className={`top tone-${tone}`}>
      <div className="wrap">
        <h1 className="display">{title}</h1>
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
    </section>
  );
}

/* 홈 */
function Home() {
  const news = [
    ["11. 18.", "한림대 전공박람회", "booth_1118", "전공박람회 창업지원본부 부스"],
    ["11. 16.", "권리 확인 협약 날인", "agree_pair", "축제 사무국과 날인한 협약서"],
    ["11. 11.", "저작권 4건 등록", "copyright_done", "저작권 등록 완료 화면"]
  ];
  return (
    <>
      <section className="hero tone-yellow">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="display">
              축제에 처음 온
              <br />
              관객을 닮은 캐릭터
            </h1>
            <p>춘천마임축제 관객 캐릭터 마에로와 삐삐로</p>
            <div className="btns">
              <Btn to="/character">캐릭터 보기</Btn>
              <Btn to="/story" tone="white">
                이야기
              </Btn>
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
        <Reveal className="center">
          <h2 className="display big">말하지 않는 마임맨과
            <br />마음을 대신 외치는 앵무새</h2>
        </Reveal>
        <div className="duo">
          <Reveal>
            <a className="card" href="#/character/maero">
              <Panel tone="pale">
                <Pic n="only_maero_basic" alt="꽃을 든 기본 마에로" c="card-img" />
              </Panel>
              <h3 className="display">마에로</h3>
              <p>낯을 가리고 조용하지만 배려심 깊은 마임맨</p>
            </a>
          </Reveal>
          <Reveal>
            <a className="card" href="#/character/pipiro">
              <Panel tone="blue">
                <Pic n="only_pipiro_basic" alt="삐삐로" c="card-img" />
              </Panel>
              <h3 className="display">삐삐로</h3>
              <p>마에로가 망설일 때 먼저 길을 여는 노란 앵무새</p>
            </a>
          </Reveal>
        </div>
      </Band>

      <Split
        tone="blue"
        title="낮에는 물 밤에는 불"
        lines={["개막 아!水라장에서 젖고 폐막 도깨비난장에서 달아오르는 하루", "관객 후기 233건에서 가장 많이 나온 말도 불과 물"]}
        btns={<Btn to="/story" tone="yellow">이야기 보기</Btn>}
        media={
          <div className="pair">
            <Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="photo" />
            <Pic n="fest_night" alt="불꽃이 오르는 도깨비난장의 밤" c="photo" />
          </div>
        }
      />

      <Band>
        <Reveal className="center">
          <h2 className="display big">물을 지나면 파란 가면
            <br />불 앞에서 빨간 가면</h2>
        </Reveal>
        <div className="trio">
          {[
            ["maero", "pale", "only_maero_basic", "기본 마에로", "축제 입장"],
            ["blue", "blue", "only_maero_blue", "블루 마에로", "개막 아!水라장"],
            ["red", "red", "only_maero_red", "레드 마에로", "폐막 도깨비난장"]
          ].map(([to, tone, img, name, when]) => (
            <Reveal key={to}>
              <a className="card" href={`#/character/${to}`}>
                <Panel tone={tone}>
                  <Pic n={img} alt={name} c="card-img" />
                </Panel>
                <h3 className="display">{name}</h3>
                <p>{when}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </Band>

      <Split
        tone="yellow"
        title="장면마다 손에 남는 굿즈"
        lines={["키링과 타투와 엽서와 스티커", "축제가 끝나도 그날을 떠올리는 물건"]}
        btns={<Btn to="/goods">굿즈 보기</Btn>}
        media={<Pic n="mock_keyring" alt="마에로 아크릴 키링 시안" c="photo" />}
      />

      <Split
        rev
        title="축제 사무국과 지역 가게와 함께"
        lines={["권리 확인 협약 날인과 축제 로고 사용 허락", "축제가 끝난 뒤에도 가게의 포장과 간판에 마에로"]}
        btns={<Btn to="/together">함께하기</Btn>}
        media={<Pic n="booth_1118" alt="전공박람회 창업지원본부 부스" c="photo" />}
      />

      <Band tone="blue">
        <Reveal className="center">
          <h2 className="display big">6주 동안의 기록</h2>
        </Reveal>
        <div className="trio news-cards">
          {news.map(([d, t, img, alt]) => (
            <Reveal key={t}>
              <a className="news-card" href="#/news">
                <Pic n={img} alt={alt} c="photo" />
                <p className="date display">{d}</p>
                <h3 className="display">{t}</h3>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="center btns-center">
          <Btn to="/news" tone="yellow">기록 보기</Btn>
        </div>
      </Band>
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

function CharIndex() {
  const rows = [
    ["maero", "기본 마에로", "pale", "only_maero_basic", ["말하지 않는 수줍은 마임맨", "가면을 쓰기 전 낯을 가리고 조용히 둘러보는 모습"]],
    ["blue", "블루 마에로", "blue", "only_maero_blue", ["물에서 어울림을 배운 모습", "낯선 사람들과 어울리는 자유롭고 사교적인 낮"]],
    ["red", "레드 마에로", "red", "only_maero_red", ["불에서 용기를 얻은 모습", "밤새 뜨겁게 달아오르는 대담하고 열정적인 밤"]],
    ["pipiro", "삐삐로", "yellow", "only_pipiro_basic", ["마음을 대신 외치는 노란 앵무새", "마에로가 망설일 때 먼저 길을 여는 조수"]]
  ];
  return (
    <>
      <PageTop tone="white" title="캐릭터" lines={["말하지 않는 마임맨 마에로와", "그 마음을 대신 외치는 삐삐로"]} />
      <Band c="rows">
        {rows.map(([to, name, tone, img, lines], i) => (
          <Reveal key={to} className={`row ${i % 2 ? "rev" : ""}`}>
            <div className="row-text">
              <h2 className="display">{name}</h2>
              {lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
              <div className="btns">
                <Btn to={`/character/${to}`}>자세히</Btn>
              </div>
            </div>
            <a href={`#/character/${to}`} aria-label={`${name} 자세히`}>
              <Panel tone={tone} c="tall">
                <Pic n={img} alt={name} c="card-img" />
              </Panel>
            </a>
          </Reveal>
        ))}
      </Band>
      <Band tone="yellow">
        <Reveal>
          <h2 className="display big">어느 각도에서도 같은 캐릭터</h2>
          <Pic n="turnaround" alt="마에로 앞모습과 옆모습과 뒷모습 턴어라운드 도안" c="wide" />
          <Pic n="poses5" alt="마에로 포즈 다섯 가지" c="wide" />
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
      </Band>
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

function CharHero({ tone, name, role, img, alt }) {
  return (
    <section className={`chero tone-${tone}`}>
      <div className="wrap chero-in">
        <div>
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
      <CharHero tone="yellow" name="기본 마에로" role="말하지 않는 수줍은 마임맨" img="only_maero_basic" alt="꽃을 든 기본 마에로" />
      <Split
        title="말 대신 몸짓과 표정"
        lines={["낯을 가리고 조용하지만 배려심이 깊은 마임맨", "가면을 쓰기 전 축제에 처음 입장한 모습"]}
        media={<Pic n="maero_basic" alt="꽃을 든 마에로와 삐삐로" c="photo contain" />}
      />
      <Split
        tone="blue"
        rev
        title="축제에 처음 온|관객을 닮음"
        lines={["2026년 관객의 50.5%가 처음 온 사람", "낯설게 와서 물에 어울리고 불에 달아오르는 관객의 자화상"]}
        media={<Pic n="postcard_arrive" alt="마에로와 삐삐로가 도착하는 장면 엽서 시안" c="photo tall-photo" />}
      />
      <Band>
        <Reveal>
          <h2 className="display big">어느 각도에서도 같은 캐릭터</h2>
          <Pic n="turnaround" alt="마에로 턴어라운드 도안" c="wide" />
          <Pic n="poses5" alt="마에로 포즈 다섯 가지" c="wide" />
        </Reveal>
      </Band>
      <Split
        tone="yellow"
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
      <CharHero tone="blue" name="블루 마에로" role="물에서 어울림을 배운 모습" img="only_maero_blue" alt="파란 가면을 쓴 블루 마에로" />
      <Split
        title="개막 난장 아!水라장"
        lines={["아스팔트에 물을 뿌리고 낯선 사람들이 처음 어울리는 낮", "물에 젖으며 자유롭고 사교적으로 변한 마에로"]}
        media={<Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="photo" />}
      />
      <Split
        tone="blue"
        rev
        title="후기에서 찾은 물"
        lines={["관객 후기 233건에서 물은 190번 나온 말", "물 장면을 고른 관객은 춘천 21.6% 수도권 60.0%"]}
        media={<Pic n="postcard_water" alt="물총을 쏘는 블루 마에로 엽서 시안" c="photo" />}
      />
      <Split
        tone="yellow"
        title="물놀이에는 방수 타투"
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
      <CharHero tone="red" name="레드 마에로" role="불에서 용기를 얻은 모습" img="only_maero_red" alt="빨간 가면을 쓴 레드 마에로" />
      <Split
        title="폐막 난장 도깨비난장"
        lines={["불과 도깨비가 새벽까지 이어지는 밤샘 난장", "불 앞에서 밤새 뜨겁게 달아오른 대담하고 열정적인 마에로"]}
        media={<Pic n="fest_night" alt="불꽃이 오르는 도깨비난장의 밤" c="photo" />}
      />
      <Split
        tone="yellow"
        rev
        title="후기에서 찾은 불"
        lines={["관객 후기 233건에서 불은 212번 나온 말", "축제의 밤을 떠올리는 말"]}
        media={<Pic n="postcard_fire" alt="레드 마에로와 삐삐로 엽서 시안" c="photo" />}
      />
      <Split
        tone="blue"
        title="밤에는 야광 타투"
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
      <CharHero tone="blue" name="삐삐로" role="마음을 대신 외치는 노란 앵무새" img="only_pipiro_basic" alt="삐삐로" />
      <Split
        title="말 못 하는 마에로 대신"
        lines={["마에로가 망설일 때 먼저 길을 열어 줌", "활발하고 호기심 많은 긍정 에너지"]}
        media={<Pic n="postcard_water" alt="물총을 쏘는 마에로 곁의 삐삐로" c="photo" />}
      />
      <Split
        tone="yellow"
        rev
        title="가면을 건네는 순간"
        lines={["물놀이 앞에서 파란 가면을 건넴", "불 앞에서 빨간 가면을 건넴"]}
        media={
          <div className="pair small">
            <Panel tone="blue"><Pic n="only_pipiro_blue" alt="파란 가방을 멘 삐삐로" c="card-img" /></Panel>
            <Panel tone="red"><Pic n="only_pipiro_red" alt="빨간 가방을 멘 삐삐로" c="card-img" /></Panel>
          </div>
        }
      />
      <Split
        title="엽서와 스티커에서도 곁에"
        lines={["장면마다 마에로와 함께 등장하는 조수"]}
        btns={<Btn to="/goods">굿즈 보기</Btn>}
        media={<Pic n="mock_sticker" alt="마에로와 삐삐로 원형 스티커 시안" c="photo" />}
      />
      <CharNav at="/character/pipiro" />
    </>
  );
}

/* 이야기 */
function Story() {
  return (
    <>
      <section className="photo-hero">
        <Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="ph-img" />
        <div className="ph-copy wrap">
          <h1 className="display">물로 시작해 불로 끝나는 축제</h1>
          <p>춘천마임축제 관객의 하루</p>
        </div>
      </section>

      <Split
        title="처음 온 관객"
        lines={["2026년 관객의 절반이 처음 온 사람", "낯설게 도착해 조용히 둘러보다 물을 만남"]}
        media={<Pic n="postcard_arrive" alt="마에로와 삐삐로가 도착하는 장면 엽서 시안" c="photo tall-photo" />}
      />
      <Split
        tone="blue"
        rev
        title="낮에는 물"
        lines={["개막 난장 아!水라장", "아스팔트에 물을 뿌리고 낯선 사람들이 처음 어울리는 낮", "관객 후기에서 물은 190번 나온 말"]}
        media={<Pic n="fest_crowd" alt="물을 맞으며 즐기는 아!水라장 관객" c="photo" />}
      />
      <Split
        tone="red"
        title="밤에는 불"
        lines={["폐막 난장 도깨비난장", "불과 도깨비가 새벽까지 이어지는 밤샘 난장", "관객 후기에서 불은 212번 나온 말"]}
        media={<Pic n="fest_night" alt="불꽃이 오르는 도깨비난장의 밤" c="photo" />}
      />
      <Split
        rev
        title="빈손으로 돌아가는 길"
        lines={["“끝나고 역 가는 길에 이런 게 있었으면 샀을 듯”", "방문 경험자 18명 중 굿즈를 산 사람 0명", "공식 온라인몰에는 가격과 구매 버튼 없이 상품 7건뿐"]}
        media={<Pic n="online" alt="춘천마임축제 공식 온라인몰 화면" c="shot" />}
      />
      <Split
        tone="yellow"
        title="관객에게 물음"
        lines={["전국 소비자 패널 603명과 현장 관객 77명", "축제 영상을 본 77명 중 71명이 장면과 캐릭터가 어울린다고 답변", "갖고 싶은 기념품으로 키링 선택 83.1%"]}
        media={<Pic n="site_admin_dash" alt="설문 응답 현황판 화면" c="shot" />}
      />
      <Band>
        <Reveal className="center">
          <h2 className="display big">축제의 전과 중과 후</h2>
        </Reveal>
        <div className="flow3">
          {[
            ["postcard_arrive", "축제 전", "춘천역과 시내 정류장에 걸린 파란 가면과 빨간 가면 마에로", "도착 장면 엽서 시안"],
            ["postcard_water", "축제 중", "아!水라장 깃발과 판넬 마에로 물총과 방수 타투", "물놀이 장면 엽서 시안"],
            ["postcard_farewell", "축제 후", "사진 옆에 둔 엽서와 키링으로 그날을 다시 떠올림", "작별 장면 엽서 시안"]
          ].map(([img, t, l, alt]) => (
            <Reveal key={t}>
              <Pic n={img} alt={alt} c="photo" />
              <h3 className="display">{t}</h3>
              <p>{l}</p>
            </Reveal>
          ))}
        </div>
        <div className="center btns-center">
          <Btn to="/goods">굿즈 보기</Btn>
        </div>
      </Band>
    </>
  );
}

/* 굿즈 */
function Goods() {
  return (
    <>
      <PageTop tone="yellow" title="장면마다 손에 남는 굿즈" lines={["키링과 타투와 엽서와 스티커"]} />
      <Band tone="yellow" c="flush">
        <Reveal>
          <Pic n="mock_keyring" alt="마에로 아크릴 키링 시안 다섯 종" c="photo wide-photo" />
        </Reveal>
      </Band>
      <Split
        title="키링"
        lines={["기본과 블루와 레드 마에로를 모으는 컬렉션", "1개 5,900원 인지도 확보 후 7,900원"]}
        media={<Pic n="key03" alt="자유형 키링 시제품" c="photo tall-photo" />}
      />
      <Split
        tone="blue"
        rev
        title="타투"
        lines={["물놀이에는 방수 타투 밤 불놀이에는 야광 타투", "야광 타투 1장 4,900원"]}
        media={<Pic n="mock_tattoo" alt="마에로 타투 스티커와 팔에 붙인 모습 시안" c="photo" />}
      />
      <Split
        title="엽서와 스티커"
        lines={["기본 장면 세트는 키링과 엽서와 스티커", "7,900원이고 인지도 확보 후 9,900원"]}
        media={
          <div className="pair">
            <Pic n="mock_postcard" alt="마에로 엽서 시안" c="photo" />
            <Pic n="mock_sticker" alt="마에로 원형 스티커 시안" c="photo" />
          </div>
        }
      />
      <Band tone="yellow">
        <Reveal>
          <h2 className="display big">먼저 만들어 본 시제품</h2>
          <p className="lead">키링 70개와 엽서 200장과 원형 스티커 100개와 타투 스티커 40장</p>
          <p className="lead">조사용 시제품 410개로 관객이 고르는 장면을 확인</p>
        </Reveal>
        <div className="collage">
          <Pic n="key03" alt="자유형 키링 시제품" c="photo" />
          <Pic n="key09" alt="원형 키링 시제품" c="photo" />
          <Pic n="tattoo_water" alt="방수 타투 시제품" c="photo" />
          <Pic n="tattoo_glow" alt="야광 타투 시제품" c="photo" />
        </div>
      </Band>
      <Split
        rev
        title="가격은 현장에서 정함"
        lines={["김천김밥축제 서울 성수 팝업의 굿즈 가격대는 3,000원에서 12,900원", "그 범위 안에서 키링 출시가 5,900원"]}
        media={<Pic n="seongsu_display" alt="성수 팝업 굿즈 진열대" c="photo" />}
      />
    </>
  );
}

/* 함께하기 */
function Together() {
  return (
    <>
      <PageTop tone="blue" title="축제 사무국과 지역 가게와 함께" lines={["마에로가 축제 안팎에서 쓰이는 방법"]} />
      <Split
        title="사무국과 맺은 약속"
        lines={["2026. 11. 16. 권리 확인 협약 양측 날인", "마에로와 삐삐로의 권리는 주현호 대표가 보유", "축제 이름과 로고를 쓰기 전 시안은 사무국과 협의"]}
        media={<Pic n="agree_pair" alt="축제 사무국과 날인한 권리 확인 협약서" c="shot" />}
      />
      <Split
        tone="yellow"
        rev
        title="사무국에 생기는 변화"
        lines={["축제 이름과 로고 사용 허락과 공식 리플렛 지원", "관객 후기와 설문 결과를 해마다 받아 보는 운영계약", "축제 뒤에도 떠올리게 하는 상품을 사무국이 최종 과제로 제시"]}
        media={<Pic n="banner_1118" alt="마에로와 삐삐로 배너" c="photo tall-photo" />}
      />
      <Split
        title="가게에 생기는 변화"
        lines={["축제가 끝난 뒤에도 가게의 포장과 간판과 판매 상품에 마에로", "지역 업체가 장면 굿즈를 팔고 판매 차익의 20%를 정산", "2027년 춘천 가게 사용권 5곳이 첫 목표"]}
        media={<Pic n="seongsu_display" alt="캐릭터 굿즈 매장 진열대 현장 조사 사진" c="photo" />}
      />
      <Split
        tone="blue"
        rev
        title="굿즈에서 계약으로"
        lines={["마에로 굿즈를 먼저 팔고 그 결과로 운영계약을 제안", "운영계약은 지역당 연 3,000만 원 가게 사용권은 업체당 연 300만 원", "2027년 춘천 매출 목표는 7,286만 원"]}
        media={<Pic n="maero_red" alt="두 팔을 든 레드 마에로와 삐삐로" c="photo contain" />}
      />
      <Split
        title="춘천에서 정선과 동해로"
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
  ["11. 18.", "설문 사이트와 응답 현황판", ["관객 설문 사이트를 직접 제작", "11. 18. 17시 12분 기준 응답 현황판"], "site_admin_dash", "설문 응답 현황판 화면", true],
  ["11. 18.", "한림대 전공박람회", ["창업지원본부 부스와 디지털인문예술전공 부스 두 곳", "축제 영상 시청 뒤 설문과 키링 체험", "사무국 공식 리플렛 지원과 설문 77명"], "booth_1118", "전공박람회 창업지원본부 부스"],
  ["11. 16.", "권리 확인 협약 날인", ["축제 사무국과 주현호 양측 날인", "축제 이름과 로고는 사무국 기준"], "agree_pair", "권리 확인 협약서 날인본", true],
  ["11. 13.", "전국 소비자 패널 603명", ["오픈서베이 전국 패널 만 20~59세 9문항", "키링 가격 반응과 축제 방문 의향 확인"], "os_analytics", "패널 응답 분석 화면", true],
  ["11. 11.", "저작권 4건 등록", ["기본과 블루와 레드 마에로와 삐삐로 원화 4종", "등록번호 C-2026-058672~058675"], "copyright_done", "저작권 등록 완료 화면", true],
  ["11. 8.", "성수 팝업과 졸업전시 조사", ["김천김밥축제 성수 팝업의 굿즈 가격대 확인", "세종대 졸업전시에서 캐릭터 표현과 관객 동선 확인"], "seongsu_display", "성수 팝업 굿즈 진열대"],
  ["11. 6.~14.", "조사용 시제품 410개", ["키링 70개와 엽서 200장과 원형 스티커 100개와 타투 스티커 40장"], "key03", "자유형 키링 시제품"],
  ["11. 5.", "상표 5건 출원", ["마에로와 삐삐로 이름을 상품 분류별로 출원"], "trademark", "상표 출원 납부내역 화면", true],
  ["10. 30.", "축제 사무국 미팅", ["시제품과 기획을 사무국 기획팀장에게 설명", "협약서 검토와 축제 로고 자료 요청", "11. 6. 로고 파일 수령"], "meeting_office_blur", "사무국 기획팀장과 미팅하는 모습"]
];

function News() {
  return (
    <>
      <PageTop tone="yellow" title="기록" lines={["6주 동안 한 일", "활동자금 1,490,800원으로 시제품 410개와 저작권 4건과 상표 5건과 설문 응답 680명"]} />
      <Band c="feed">
        {NEWS.map(([d, t, lines, img, alt, shot], i) => (
          <Reveal key={d + t} className={`entry ${i % 2 ? "rev" : ""}`}>
            <div className="entry-text">
              <p className="date display">{d}</p>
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
  ["/story", Story, "이야기"],
  ["/goods", Goods, "굿즈"],
  ["/together", Together, "함께하기"],
  ["/news", News, "기록"]
];

export const pages = ROUTES;

export function matchRoute(path) {
  const hit = ROUTES.find(([p]) => p === path) || ROUTES[0];
  return { page: hit[1], title: hit[2] };
}
