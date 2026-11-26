// 사실과 숫자는 1R 사업계획서 및 활동보고서(PDF 쪽수)와 발표자료(PDF 쪽수)에서만 가져옴
// 사업계획서 쪽수 표기는 사업계획서 및 활동보고서 PDF 기준, 발표자료는 UX 발표자료 PDF 기준

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

function Pic({ s, w, h, alt, c = "" }) {
  return <img className={`pic ${c}`} src={asset(s)} width={w} height={h} alt={alt} loading="lazy" decoding="async" />;
}

function Fig({ s, w, h, alt, cap, c = "" }) {
  return (
    <figure className={`fig ${c}`}>
      <Pic s={s} w={w} h={h} alt={alt} />
      {cap ? <figcaption>{cap}</figcaption> : null}
    </figure>
  );
}

function Lines({ items, c = "" }) {
  return (
    <ul className={`lines ${c}`}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

const REC = [
  ["10.30", "사무국 미팅"],
  ["11.5", "상표 출원"],
  ["11.6", "시제품"],
  ["11.8", "현장 조사"],
  ["11.11", "저작권 등록"],
  ["11.13", "패널 조사"],
  ["11.16", "협약 날인"],
  ["11.18", "전공박람회"]
];

function RecBar({ at }) {
  return (
    <ol className="recbar" aria-label="활동 기록 순서">
      {REC.map(([d], i) => (
        <li key={d} className={i === at ? "on" : ""}>
          {d}
        </li>
      ))}
    </ol>
  );
}

function Rec({ at, date, title, lines, children, wide }) {
  return (
    <div className={`rec ${wide ? "rec-wide" : ""}`}>
      <div className="rec-text">
        <p className="rec-date display">{date}</p>
        <h2 className="display">{title}</h2>
        <Lines items={lines} />
      </div>
      <div className="rec-media">{children}</div>
      <RecBar at={at} />
    </div>
  );
}

/* 표지 */
function Cover() {
  return (
    <div className="cover">
      <div className="cover-copy">
        <h1 className="display">
          마에로와
          <br />
          삐삐로
        </h1>
        <p className="cover-lead">축제에 처음 온 관객을 닮은 캐릭터</p>
        <p className="cover-sub">춘천마임축제 관객 캐릭터 IP</p>
      </div>
      <div className="cover-art">
        <div className="sun" aria-hidden="true" />
        <Pic s="img/maero_blue.webp" w={900} h={818} alt="파란 가면을 쓴 블루 마에로와 삐삐로" c="cv cv-blue" />
        <Pic s="img/maero_red.webp" w={900} h={857} alt="빨간 가면을 쓴 레드 마에로와 삐삐로" c="cv cv-red" />
        <Pic s="img/maero_basic.webp" w={900} h={708} alt="꽃을 든 기본 마에로와 삐삐로" c="cv cv-basic" />
      </div>
      <p className="cover-hint">옆으로 넘기기</p>
    </div>
  );
}

/* 소개 */
function Maero() {
  return (
    <div className="duo-slide">
      <div className="duo-art">
        <Pic s="img/only_maero_basic.webp" w={500} h={560} alt="꽃을 든 기본 마에로" c="big-char" />
      </div>
      <div className="duo-text">
        <h2 className="display">마에로</h2>
        <p className="role">말하지 않는 수줍은 마임맨</p>
        <Lines items={["말 대신 몸짓과 표정으로 전하는 마음", "낯을 가리고 조용하지만 배려심 깊은 성격", "물에서 어울림을 배우고 불에서 용기를 얻는 성장", "2026년 관객의 50.5%를 차지한 첫 방문 관객을 닮은 모습"]} />
        <p className="credit">원화 주현호 대표</p>
      </div>
    </div>
  );
}

function Pipiro() {
  return (
    <div className="duo-slide duo-rev">
      <div className="duo-art pip-art">
        <Pic s="img/only_pipiro_basic.webp" w={300} h={270} alt="삐삐로 기본" c="big-pip" />
        <div className="pip-row">
          <Pic s="img/only_pipiro_blue.webp" w={300} h={270} alt="파란 가방을 멘 삐삐로" c="small-pip" />
          <Pic s="img/only_pipiro_red.webp" w={300} h={270} alt="빨간 가방을 멘 삐삐로" c="small-pip" />
        </div>
      </div>
      <div className="duo-text">
        <h2 className="display">삐삐로</h2>
        <p className="role">마음을 대신 외치는 노란 앵무새</p>
        <Lines items={["말 못 하는 마에로를 대신해 관객과 소통", "활발하고 호기심 많은 긍정 에너지", "마에로가 망설일 때 먼저 길을 여는 조수"]} />
      </div>
    </div>
  );
}

function Masks() {
  const items = [
    { k: "basic", name: "기본 마에로", when: "축제 입장", t: "가면을 쓰기 전 낯을 가리고 조용히 둘러보는 모습", s: "img/only_maero_basic.webp", w: 500, h: 560, a: "기본 마에로" },
    { k: "blue", name: "블루 마에로", when: "개막 아!水라장 낮 물놀이", t: "물에 젖으며 낯선 사람들과 어울리는 자유롭고 사교적인 모습", s: "img/only_maero_blue.webp", w: 500, h: 600, a: "블루 마에로" },
    { k: "red", name: "레드 마에로", when: "폐막 도깨비난장 밤 불놀이", t: "불 앞에서 밤새 뜨겁게 달아오르는 대담하고 열정적인 모습", s: "img/only_maero_red.webp", w: 500, h: 620, a: "레드 마에로" }
  ];
  return (
    <div className="masks">
      <h2 className="display masks-title">물을 지나면 파란 가면<br />불 앞에서 빨간 가면</h2>
      <div className="mask-strip">
        {items.map((m) => (
          <article key={m.k} className={`mask mask-${m.k}`}>
            <Pic s={m.s} w={m.w} h={m.h} alt={m.a} />
            <div>
              <h3 className="display">{m.name}</h3>
              <p className="mask-when">{m.when}</p>
              <p>{m.t}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="masks-note">관객 후기 233건에서 가장 많이 나온 말은 불(212번)과 물(190번). 그 두 말이 가면의 색이 됨</p>
    </div>
  );
}

function Design() {
  const colors = [["#F2705A", "코랄"], ["#FF7373", "분홍"], ["#FFFC9C", "연노랑"], ["#FFFFFF", "흰색"], ["#000000", "검정"]];
  return (
    <div className="design">
      <h2 className="display">어느 각도에서도 같은 캐릭터</h2>
      <Fig s="img/turnaround.webp" w={2000} h={461} alt="마에로 앞모습과 옆모습과 뒷모습 턴어라운드 도안" cap="턴어라운드 도안 앞모습 옆모습 뒷모습" c="wide-fig" />
      <Fig s="img/poses5.webp" w={2400} h={480} alt="마에로 포즈 다섯 가지" cap="마에로 포즈" c="wide-fig" />
      <div className="colors">
        {colors.map(([hex, name]) => (
          <div key={hex} className="swatch">
            <span style={{ background: hex }} />
            <b>{name}</b>
            <i>{hex}</i>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 문제와 조사 */
function Problem() {
  return (
    <div className="problem">
      <div className="problem-head">
        <h2 className="display">마스코트는 있지만 남는 굿즈는 없는 축제</h2>
        <blockquote>
          <p>끝나고 역 가는 길에 이런 게 있었으면 샀을 듯.</p>
          <footer>24세 2026년 방문</footer>
        </blockquote>
        <Lines items={["방문 경험자 18명 중 굿즈를 산 사람 0명", "7명은 판매 장소를 몰랐거나 살 때를 놓침", "공식 온라인몰 상품 7건에 가격과 구매 버튼 없음", "홍보 만족도 81.9점", "20대 재방문 의향 86.3점으로 연령 중 최저"]} />
      </div>
      <Fig s="shots/online.webp" w={1600} h={1000} alt="춘천마임축제 공식 온라인몰 화면" cap="춘천마임축제 공식 온라인몰 (2020~2022년 등록 상품 7건)" c="shot problem-shot" />
    </div>
  );
}

function Scenes() {
  return (
    <div className="scenes">
      <div className="scene">
        <Pic s="photos/fest_crowd.webp" w={900} h={599} alt="물을 맞으며 즐기는 아!水라장 관객" />
        <div className="scene-text">
          <h2 className="display">낮 물놀이 아!水라장</h2>
          <p>개막 난장</p>
        </div>
      </div>
      <div className="scene">
        <Pic s="photos/fest_night.webp" w={900} h={599} alt="불꽃이 오르는 도깨비난장의 밤" />
        <div className="scene-text">
          <h2 className="display">밤 불놀이 도깨비난장</h2>
          <p>폐막 난장</p>
        </div>
      </div>
      <p className="scenes-note">관객 후기 233건에서 '불' 212번과 '물' 190번</p>
    </div>
  );
}

function Research() {
  return (
    <div className="research">
      <h2 className="display">관객 조사 결과</h2>
      <div className="stat-grid">
        <p><b>전국 소비자 패널 603명</b>과 현장 관객 77명에게 수요를 물음</p>
        <p>축제 영상을 본 77명 중 71명(92.2%)이 축제 장면과 캐릭터가 어울린다고 답변</p>
        <p>갖고 싶은 기념품으로 키링 선택 83.1%</p>
        <p>캐릭터 기념품 구매 의향 64.9%</p>
        <p>키링이 7,900원 이상이어도 구매 58.4%</p>
        <p>물 장면 선택은 춘천 관객 21.6%와 수도권 관객 60.0%</p>
        <p>하루만 머문 관객 51.9%와 첫 방문 관객 50.5%</p>
      </div>
      <Fig s="img/postcard_fire.webp" w={1152} h={778} alt="레드 마에로와 삐삐로 엽서 시안" cap="불놀이 장면 엽서 시안" c="research-fig" />
    </div>
  );
}

function Flow() {
  const steps = [
    { l: "축제 전", t: ["춘천역과 시내 정류장에 걸린 파란 가면과 빨간 가면 마에로", "낮 물놀이와 밤 불놀이를 미리 알고 오는 관객"], s: "img/postcard_arrive.webp", w: 778, h: 1152, a: "도착 장면 엽서 시안" },
    { l: "축제 중", t: ["개막 아!水라장의 파란 가면 마에로 깃발과 판넬", "마에로 물총과 방수 타투로 함께 노는 관객"], s: "img/postcard_water.webp", w: 1152, h: 778, a: "물놀이 장면 엽서 시안" },
    { l: "축제 후", t: ["축제 사진 옆에 둔 마에로 엽서와 키링", "관객 후기와 설문 결과는 사무국에 전달"], s: "img/postcard_farewell.webp", w: 778, h: 1152, a: "작별 장면 엽서 시안" }
  ];
  return (
    <div className="flow">
      <h2 className="display">축제의 전과 중과 후로 이어지는 마에로</h2>
      <div className="flow-grid">
        {steps.map((s) => (
          <article key={s.l} className="flow-step">
            <Pic s={s.s} w={s.w} h={s.h} alt={s.a} />
            <h3 className="display">{s.l}</h3>
            <Lines items={s.t} />
          </article>
        ))}
      </div>
    </div>
  );
}

/* 굿즈와 수익 */
function Goods1() {
  return (
    <div className="goods">
      <div className="goods-text">
        <h2 className="display">장면마다 손에 남는 굿즈</h2>
        <h3 className="display">키링</h3>
        <Lines items={["1개 5,900원", "인지도 확보 후 7,900원", "기본과 블루와 레드 마에로를 모으는 컬렉션"]} />
        <p className="credit">굿즈 시안</p>
      </div>
      <Pic s="img/mock_keyring.webp" w={1400} h={1050} alt="마에로 아크릴 키링 시안 5종" c="mock" />
    </div>
  );
}

function Goods2() {
  const g = [
    { s: "img/mock_tattoo.webp", w: 1400, h: 1050, n: "타투", t: "물놀이의 방수 타투와 밤 불놀이의 야광 타투", p: "불 장면 야광 타투 1장 4,900원", a: "마에로 타투 스티커 시안" },
    { s: "img/mock_postcard.webp", w: 1400, h: 1050, n: "엽서", t: "기본 장면 세트(키링과 엽서와 스티커)", p: "7,900원이고 인지도 확보 후 9,900원", a: "마에로 엽서 시안" },
    { s: "img/mock_sticker.webp", w: 1400, h: 1050, n: "원형 스티커", t: "세트에 들어가는 구성품", p: "조사용 시제품 100개", a: "마에로 원형 스티커 시안" }
  ];
  return (
    <div className="goods2">
      <h2 className="display">타투와 엽서와 스티커</h2>
      <div className="g2-grid">
        {g.map((x) => (
          <figure key={x.n} className="g2">
            <Pic s={x.s} w={x.w} h={x.h} alt={x.a} />
            <figcaption>
              <h3 className="display">{x.n}</h3>
              <p>{x.t}</p>
              <p>{x.p}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Business() {
  const rows = [
    ["축제 운영계약", "지역당 연 3,000만 원", "굿즈 기획과 관객 설문 리포트 제공"],
    ["장면 굿즈 판매", "품목별 가격표", "물놀이와 불놀이의 키링과 타투와 엽서"],
    ["지역 업체 정산", "판매 차익의 20%", "지역 업체가 파는 장면 굿즈"],
    ["캐릭터 사용권", "업체당 연 300만 원", "가게의 상품과 포장과 간판에 마에로 사용"],
    ["확장형 리포트", "건당 1,500만 원", "현장 관객 조사를 확대한 보고서"],
    ["축제 캐릭터 플랫폼", "연 1,200만 원", "캐릭터 시안과 관객 반응 분석 도구"]
  ];
  return (
    <div className="biz">
      <div className="biz-text">
        <h2 className="display">굿즈와 계약과 사용권으로 이어지는 수익</h2>
        <dl className="ledger">
          {rows.map(([a, b, c]) => (
            <div key={a}>
              <dt className="display">{a}</dt>
              <dd>
                <b>{b}</b>
                <span>{c}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="note">2027년 춘천 매출 목표 7,286만 원</p>
        <p className="note2">사무국 운영계약 3,000만 원과 가게 5곳 사용권 1,500만 원과 굿즈 5,000건과 지역 업체 정산 2,786만 원의 합</p>
      </div>
      <Pic s="img/maero_red.webp" w={900} h={857} alt="두 팔을 든 레드 마에로와 삐삐로" c="biz-art" />
    </div>
  );
}

function Partner() {
  return (
    <div className="partner">
      <div className="partner-text">
        <h2 className="display">축제 사무국과 지역 가게와 함께</h2>
        <div className="partner-cols">
          <div>
            <h3 className="display">축제 사무국</h3>
            <Lines items={["캐릭터 권리 확인 협약 양측 날인(2026. 11. 16.)", "11. 18. 전공박람회 부스에 축제 이름과 로고 사용 허락", "공식 리플렛 지원", "축제 뒤에도 축제를 떠올리게 하는 상품을 최종 과제로 제시(10. 30.)"]} />
          </div>
          <div>
            <h3 className="display">지역 가게</h3>
            <Lines items={["2027년 춘천 가게 사용권 5곳", "지역 업체의 장면 굿즈 판매 1,000건", "가게의 포장과 간판과 판매 상품에 마에로"]} />
          </div>
          <div>
            <h3 className="display">권리</h3>
            <Lines items={["원화 4종 저작권 등록 완료(11. 11.)", "등록번호 C-2026-058672~058675", "마에로와 삐삐로 이름 상표 5건 출원(11. 5.)"]} />
          </div>
        </div>
      </div>
      <Fig s="shots/agree_pair.webp" w={1800} h={1285} alt="축제 사무국과 날인한 캐릭터 권리 확인 협약서" cap="권리 확인 협약서 양측 날인본" c="shot partner-shot" />
    </div>
  );
}

function Growth() {
  const steps = [
    ["2027년", "춘천 1곳", ["장면 굿즈 5,000건 판매", "운영계약 3,000만 원", "가게 사용권 5곳", "매출 목표 7,286만 원"]],
    ["2028년", "정선과 동해를 포함한 3곳", ["운영계약 9,000만 원", "사용권 15곳", "장면 굿즈 20,000건", "매출 목표 3억 3,745만 원"]],
    ["2029년", "강원과 다른 지역 축제 8곳", ["운영계약 2억 4,000만 원", "사용권 40곳", "장면 굿즈 60,000건", "매출 목표 11억 726만 원"]]
  ];
  return (
    <div className="growth">
      <h2 className="display">춘천에서 정선과 동해와 강원 밖까지</h2>
      <div className="growth-grid">
        {steps.map(([y, p, l]) => (
          <div key={y}>
            <h3 className="display">{y}</h3>
            <p className="role">{p}</p>
            <Lines items={l} />
          </div>
        ))}
      </div>
      <Lines c="growth-notes" items={["정선아리랑제를 주관하는 정선아리랑문화재단에 제안", "묵호 도째비페스타를 주관하는 동해문화관광재단에 제안", "장면 설계 방식과 굿즈 규격과 설문 틀은 모든 지역에 공통"]} />
      <div className="trio">
        <Pic s="img/only_maero_blue.webp" w={500} h={600} alt="블루 마에로" />
        <Pic s="img/only_maero_basic.webp" w={500} h={560} alt="기본 마에로" />
        <Pic s="img/only_maero_red.webp" w={500} h={620} alt="레드 마에로" />
      </div>
    </div>
  );
}

/* 활동 기록 */
function RecIntro() {
  const tiles = [
    ["photos/booth_1118.webp", 1400, 1050, "전공박람회 부스"],
    ["photos/seongsu_display.webp", 1400, 1050, "성수 팝업 현장 조사"],
    ["photos/key03.webp", 1200, 1600, "자유형 키링 시제품"],
    ["shots/os_analytics.webp", 1800, 1125, "전국 소비자 패널 응답 화면"],
    ["photos/meeting_office_blur.webp", 1600, 1200, "사무국 미팅"],
    ["shots/copyright_done.webp", 1800, 1125, "저작권 등록 완료 화면"]
  ];
  return (
    <div className="recintro">
      <div className="recintro-text">
        <h2 className="display">6주 동안 한 일</h2>
        <Lines items={["활동자금 1,490,800원", "저작권 4건 등록과 상표 5건 출원", "조사용 시제품 410개 제작", "전국 소비자 패널 603명과 현장 관객 77명 설문", "축제 사무국 권리 확인 협약 날인", "현장 조사 6건과 멘토링 9회"]} />
      </div>
      <div className="mosaic">
        {tiles.map(([s, w, h, a]) => (
          <Pic key={s} s={s} w={w} h={h} alt={a} />
        ))}
      </div>
    </div>
  );
}

const recSlides = [
  <Rec key="r0" at={0} date="10. 30." title="축제 사무국 미팅" lines={["시제품과 기획을 사무국 기획팀장에게 설명", "협약서 검토와 축제 로고 자료 요청", "11. 6. 로고 파일 수령"]}>
    <Fig s="photos/meeting_office_blur.webp" w={1600} h={1200} alt="사무국 기획팀장과 미팅하는 모습" cap="2026. 10. 30. 춘천마임축제 사무국 미팅" />
  </Rec>,
  <Rec key="r1" at={1} date="11. 5." title="상표 5건 출원" lines={["마에로와 삐삐로 이름을 상품 분류별로 출원", "출원번호 40-2026-0235927 외 4건"]}>
    <Fig s="shots/trademark.webp" w={1600} h={867} alt="상표 출원 납부내역 화면" cap="상표 출원 납부내역" c="shot" />
  </Rec>,
  <Rec key="r2" at={2} date="11. 6.~14." title="조사용 시제품 410개" lines={["키링 70개와 엽서 200장", "원형 스티커 100개와 타투 스티커 40장", "물놀이용 방수와 불놀이용 야광 타투"]} wide>
    <div className="collage c4">
      <Pic s="photos/key03.webp" w={1200} h={1600} alt="자유형 키링 시제품" />
      <Pic s="photos/key09.webp" w={1200} h={1600} alt="원형 키링 시제품" />
      <Pic s="photos/tattoo_water.webp" w={1400} h={1050} alt="방수 타투 스티커" />
      <Pic s="photos/tattoo_glow.webp" w={1400} h={1050} alt="야광 타투 스티커" />
    </div>
  </Rec>,
  <Rec key="r3" at={3} date="11. 8." title="성수 팝업과 졸업전시 조사" lines={["김천김밥축제 성수 팝업의 굿즈 가격대 3,000원~12,900원 확인", "그 범위 안에서 키링 출시가 5,900원 결정", "세종대 졸업전시에서 캐릭터 표현과 관객 동선 확인"]} wide>
    <div className="collage c4">
      <Pic s="photos/seongsu_display.webp" w={1400} h={1050} alt="성수 팝업 굿즈 진열대" />
      <Pic s="photos/seongsu_banner_price.webp" w={1200} h={1600} alt="김천김밥축제 굿즈 가격표 배너" />
      <Pic s="photos/seongsu_price3000.webp" w={1400} h={1050} alt="3,000원 굿즈 진열" />
      <Pic s="photos/sejong_journey.webp" w={1200} h={1600} alt="세종대 졸업전시 작품 앞" />
    </div>
  </Rec>,
  <Rec key="r4" at={4} date="11. 11." title="저작권 4건 등록" lines={["마에로 기본과 블루와 레드 그리고 삐삐로 원화 4종", "등록번호 C-2026-058672~058675"]}>
    <Fig s="shots/copyright_done.webp" w={1800} h={1125} alt="저작권 나의 등록정보 화면" cap="저작권 등록 완료 화면" c="shot" />
  </Rec>,
  <Rec key="r5" at={5} date="11. 13." title="전국 소비자 패널 603명" lines={["오픈서베이 전국 패널 만 20~59세 9문항", "키링 가격 반응과 축제 방문 의향 확인"]} wide>
    <div className="collage c2">
      <Pic s="shots/os_analytics.webp" w={1800} h={1125} alt="패널 응답 603명 분석 화면" c="shot" />
      <Pic s="shots/os_collect.webp" w={1800} h={1125} alt="패널 응답 수집 화면" c="shot" />
    </div>
  </Rec>,
  <Rec key="r6" at={6} date="11. 16." title="권리 확인 협약 날인" lines={["축제 사무국과 주현호 양측 날인", "마에로와 삐삐로 권리 보유 확인", "축제 이름과 로고는 사무국 기준"]}>
    <Fig s="shots/agree_pair.webp" w={1800} h={1285} alt="권리 확인 협약서 날인본" cap="권리 확인 협약서 양측 날인본" c="shot" />
  </Rec>,
  <Rec key="r7" at={7} date="11. 18." title="한림대 전공박람회" lines={["창업지원본부 부스와 디지털인문예술전공 부스 두 곳", "축제 영상 시청 뒤 설문과 키링 체험", "사무국 공식 리플렛 지원", "설문 77명"]} wide>
    <div className="collage c4">
      <Pic s="photos/booth_1118.webp" w={1400} h={1050} alt="전공박람회 창업지원본부 부스" />
      <Pic s="photos/banner_1118.webp" w={1200} h={1600} alt="마에로와 삐삐로 배너" />
      <Pic s="photos/panel_1118.webp" w={1200} h={1600} alt="A1 판넬" />
      <Pic s="photos/booth_survey_1118.webp" w={1400} h={1050} alt="부스에서 설문하는 관객" />
    </div>
  </Rec>
];

function Survey() {
  return (
    <div className="rec rec-wide">
      <div className="rec-text">
        <p className="rec-date display">11. 18.</p>
        <h2 className="display">설문 사이트와 응답 현황판</h2>
        <Lines items={["관객 설문 사이트를 팀이 직접 제작", "문항별 응답 수와 비율을 모으는 현황판", "11. 18. 17시 12분 기준 화면"]} />
      </div>
      <div className="rec-media">
        <div className="collage c2">
          <Pic s="shots/site_survey_maero.webp" w={1360} h={700} alt="마음에 드는 마에로를 고르는 설문 문항 화면" c="shot" />
          <Pic s="shots/site_admin_dash.webp" w={1800} h={1336} alt="설문 응답 현황판 화면" c="shot" />
        </div>
      </div>
      <RecBar at={7} />
    </div>
  );
}

function Finale() {
  return (
    <div className="finale">
      <h2 className="display">
        축제가 끝나도
        <br />
        이어지는 마에로
      </h2>
      <p className="finale-sub">축제는 8일이고 마에로는 축제 경험으로 365일 기억되는 캐릭터</p>
      <div className="trio finale-trio">
        <Pic s="img/maero_blue.webp" w={900} h={818} alt="블루 마에로와 삐삐로" />
        <Pic s="img/maero_basic.webp" w={900} h={708} alt="기본 마에로와 삐삐로" />
        <Pic s="img/maero_red.webp" w={900} h={857} alt="레드 마에로와 삐삐로" />
      </div>
      <p className="finale-foot">로컬 캐릭터 브랜딩 로캐모아 / 저작권 등록번호 C-2026-058672~058675</p>
      <p className="finale-foot">수치 출처: 2026년 2차 모두의 창업 프로젝트(로컬트랙) 1R 사업계획서 및 활동보고서</p>
    </div>
  );
}

export const slides = [
  { id: "cover", group: "표지", tone: "dark", node: <Cover /> },
  { id: "maero", group: "소개", tone: "yellow", node: <Maero /> },
  { id: "pipiro", group: "소개", tone: "blue", node: <Pipiro /> },
  { id: "masks", group: "가면", tone: "dark", bleed: true, node: <Masks /> },
  { id: "design", group: "가면", tone: "cream", node: <Design /> },
  { id: "problem", group: "문제와 조사", tone: "brown", node: <Problem /> },
  { id: "scenes", group: "문제와 조사", tone: "dark", bleed: true, node: <Scenes /> },
  { id: "research", group: "문제와 조사", tone: "blue", node: <Research /> },
  { id: "flow", group: "축제 전과 중과 후", tone: "brown", node: <Flow /> },
  { id: "goods1", group: "굿즈와 수익", tone: "cream", node: <Goods1 /> },
  { id: "goods2", group: "굿즈와 수익", tone: "cream", node: <Goods2 /> },
  { id: "biz", group: "굿즈와 수익", tone: "dark", node: <Business /> },
  { id: "partner", group: "협업과 성장", tone: "red", node: <Partner /> },
  { id: "growth", group: "협업과 성장", tone: "brown", node: <Growth /> },
  { id: "rec", group: "활동 기록", tone: "yellow", node: <RecIntro /> },
  ...recSlides.map((node, i) => ({ id: `rec${i}`, group: "활동 기록", tone: i % 2 ? "dark" : "brown", node })),
  { id: "survey", group: "활동 기록", tone: "dark", node: <Survey /> },
  { id: "finale", group: "마무리", tone: "yellow", node: <Finale /> }
];
