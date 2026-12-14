window.NY_MARKET_DATA = {
  dateBadge: "2026.12.14 (월) 마감 기준",
  pills: [
    { text: "3대 지수 동반 -1%대 · SOX -3.07%", cls: "down" },
    { text: "S&P500 7,000선 붕괴 · 다우 4거래일째↓", cls: "down" },
    { text: "달러/원 1,322.3원(서울) · 야간 1,324.7원", cls: "" },
    { text: "달러/엔 161.76엔 · 4개월 최고", cls: "" }
  ],
  indicesSub: "12/14 정규장 종가 · 나스닥100 -1.37%",
  indices: [
    { name: "다우존스", ticker: "DJI", val: "48,499.55", chg: "🔵 -494.33 (-1.01%)", dir: "down" },
    { name: "S&P 500", ticker: "SPX", val: "6,984.58", chg: "🔵 -81.59 (-1.15%)", dir: "down" },
    { name: "나스닥 종합", ticker: "IXIC", val: "23,308.75", chg: "🔵 -279.21 (-1.18%)", dir: "down" },
    { name: "필라델피아 반도체", ticker: "SOX", val: "8,886.08", chg: "🔵 -281.76 (-3.07%)", dir: "down" },
    { name: "러셀 2000", ticker: "RUT", val: "2,620.58", chg: "🔵 -25.57 (-0.97%)", dir: "down" },
    { name: "VIX 공포지수", ticker: "VIX", val: "24.61", chg: "🔴 +1.36 (+5.85%)", dir: "up" }
  ],
  drivers: [
    { title: "AI 인프라 자금조달 불안 재점화", desc: "엔스케일 데이터센터 건설 중단 여파가 이어지며 엔비디아(-3.07%)·TSMC ADR(-2.35%)·SK하이닉스 ADR(-3.66%)이 동반 급락, SOX는 9,000선을 다시 내줬다. 메타도 -4.03%로 지난주 급등분을 반납." },
    { title: "오라클 실적 경계 + 연준 매파 발언", desc: "장 마감 후 오라클 실적(데이터센터 자금조달·재무건전성)을 앞두고 경계감이 커졌고, 무살렘 세인트루이스 총재의 \"봄까지 몇 차례 추가 인상 필요\" 발언에 장 초반 상승분(나스닥 +1.38%까지)을 전부 반납." },
    { title: "금융주 약세 · 채권으로 자금 이동", desc: "글로벌 금융시스템 사이버 공격 우려에 JP모건(-2.91%)·뱅크오브아메리카(-2.36%)·웰스파고(-2.18%) 하락. 10년물 금리는 4.85%로 내리고 VIX는 24.61(+5.85%)로 상승." }
  ],
  fxSub: "12/14 서울·뉴욕 마감",
  fx: [
    { name: "달러 / 원", ticker: "USD/KRW", val: "1,322.30원", chg: "🔵 -5.40원 (서울 15:30)", dir: "down", meta: "뉴욕 야간 마감 1,324.70원 (서울 종가 대비 +2.40원)", left: "58%", width: "10%", min: "저 1,318.5", max: "고 1,328.5" },
    { name: "유로 / 달러", ticker: "EUR/USD", val: "1.07437", chg: "🔵 -0.00386 (-0.36%)", dir: "down", meta: "장중 1.07달러 초반까지 밀려 2025년 3월 이후 21개월 최저", left: "42%", width: "10%", min: "저 1.0710", max: "고 1.0782" },
    { name: "달러 / 엔", ticker: "USD/JPY", val: "161.760엔", chg: "🔴 +0.366엔 (+0.23%)", dir: "up", meta: "4개월 만의 최고치 · 일본 당국 실개입 경계가 상단 제한", left: "61%", width: "10%", min: "저 161.39", max: "고 161.95" }
  ],
  weeklyRecapTitle: "🗓️ 지난주(12/7~12/11) 주간 핵심 요약",
  weeklyRecap: [
    { title: "연준 25bp 인상 & AI 인프라 흔들림", desc: "12/10 FOMC 기준금리 4.00~4.25% 인상·2027년 점도표(4.625%) 상향과 영 엔스케일 데이터센터 중단 여파로 목요일 급락(-3%대) 후 금요일 반도체(+4.24%) 중심으로 일부 되돌림." },
    { title: "물가 · 환율 흐름", desc: "11월 근원 CPI 2.9%(전월비 +0.2%), 달러/원 1,327.70원 마감. EUR/USD는 1.075대까지 밀린 뒤 1.0785로 소폭 반등, USD/JPY는 161.38엔." }
  ],
  econGroups: [
    {
      headerLeft: "✅ 지난 일정 · 발표 결과", headerRight: "12/8 ~ 12/14",
      events: [
        { key: "evt_past_trade", cat: "past", imp: "med", impLabel: "발표완료", time: "12/08 (화)", title: "미국 10월 무역수지 · NFIB 소기업낙관지수", desc: "무역수지 실제 -$120.3B (예상 -$119.4B · 이전 -$104.5B) · NFIB 95.2 (예상 98.4)" },
        { key: "evt_fomc", cat: "past", imp: "high", impLabel: "핵심 · 발표완료", time: "12/10 (목) 새벽 KST", title: "미국 FOMC 기준금리 25bp 인상 (4.00~4.25%)", desc: "실제 4.00~4.25% (예상 부합 · 이전 3.75~4.00%) · 2027년 말 점도표 4.625%로 상향" },
        { key: "evt_past_home", cat: "past", imp: "med", impLabel: "발표완료", time: "12/10 (목) 00:00 KST", title: "미국 11월 기존주택판매", desc: "실제 349만 건 (예상 365만 건 · 이전 372만 건) — 예상 하회" },
        { key: "evt_past_cpi", cat: "past", imp: "high", impLabel: "핵심 · 발표완료", time: "12/10 (목) 22:30 KST", title: "미국 11월 소비자물가지수(CPI) · 신규 실업수당", desc: "CPI -0.1% m/m (예상 -0.1% · 이전 +0.4%) · 근원 CPI +0.2% (연 2.9%) · 실업수당 193K (예상 191K)" },
        { key: "evt_past_tankan", cat: "past", imp: "med", impLabel: "발표완료", time: "12/14 (월) 08:50 KST", title: "일본 4분기 단칸 대형 제조업 지수", desc: "실제 27 (예상 26 · 이전 24) — 예상 상회, BOJ 인상 여건 강화" }
      ]
    },
    {
      headerLeft: "12/15 (화) · 오늘", headerRight: "중국 실물 · 미국 PPI",
      events: [
        { key: "evt_cn_act", cat: "all", imp: "med", impLabel: "중요", time: "12/15 (화) 11:00 KST", title: "중국 11월 산업생산 · 소매판매 · 투자", desc: "산업생산 +5.0% · 소매판매 +0.7% 예상 — 중국 경기 회복 속도 확인" },
        { key: "evt_us_ppi", cat: "us", imp: "high", impLabel: "핵심", time: "12/15 (화) 22:30 KST", title: "미국 11월 생산자물가지수(PPI) · 엠파이어 제조업", desc: "헤드라인 -0.2% m/m · 근원 PPI +0.2% m/m 예상 · 엠파이어 9.5 예상(이전 7.8)" },
        { key: "evt_g20", cat: "all", imp: "med", impLabel: "중요", time: "12/15 (화) 밤 (현지)", title: "G20 정상회의(마이애미) · 트럼프-시진핑 만찬", desc: "무역·기술 관련 헤드라인 주시 (환율·반도체 수급 변수)" }
      ]
    },
    {
      headerLeft: "12/16 (수)", headerRight: "미국 소비·글로벌 PMI",
      events: [
        { key: "evt_uk_cpi", cat: "all", imp: "med", impLabel: "중요", time: "12/16 (수) 16:00 KST", title: "영국 11월 CPI & 유로존·영국 12월 PMI 속보치", desc: "영국 CPI 연 3.7%·근원 -0.1% m/m 예상 (PMI 17:30~18:30)" },
        { key: "evt_us_retail", cat: "us", imp: "high", impLabel: "핵심", time: "12/16 (수) 22:30 KST", title: "미국 11월 소매판매 · 산업생산 · PMI 속보치", desc: "소매판매 보합(0.0% m/m) 예상 · 산업생산 +0.1% (23:15) — 연말 소비 체력 확인 (PMI 23:45)" }
      ]
    },
    {
      headerLeft: "12/17 (목) · 중앙은행 슈퍼데이", headerRight: "BoE · ECB",
      events: [
        { key: "evt_boe", cat: "cb", imp: "high", impLabel: "핵심", time: "12/17 (목) 21:00 KST", title: "영국 영란은행(BoE) 금리 결정", desc: "4.00% → 4.25% (25bp 인상) 유력 · 동결 가능성도 일부 열려 있음" },
        { key: "evt_ecb", cat: "cb", imp: "high", impLabel: "핵심", time: "12/17 (목) 22:15 KST", title: "유럽중앙은행(ECB) 금리 결정 & 라가르드 회견", desc: "예금금리 2.75% 예상 · 내년 가이던스가 EUR/USD 핵심 분수령 (22:45 회견)" },
        { key: "evt_us_philly", cat: "us", imp: "med", impLabel: "중요", time: "12/17 (목) 22:30 KST", title: "미국 필라델피아 연준 지수 · 신규 실업수당 · 주택착공", desc: "필라 12 예상(이전 6.3) · 실업수당 194K · 주택착공 125.3만 건" }
      ]
    },
    {
      headerLeft: "12/18 (금)", headerRight: "BOJ · 네 마녀의 날",
      events: [
        { key: "evt_boj", cat: "cb", imp: "high", impLabel: "핵심", time: "12/18 (금) 낮", title: "일본은행(BOJ) 통화정책 결정", desc: "161엔대 엔저·단칸 서프라이즈 속 추가 금리 인상 여부(달러/엔·엔캐리 변동성 주의)" },
        { key: "evt_quad", cat: "us", imp: "med", impLabel: "수급", time: "12/18 (금) 밤", title: "미국 네 마녀의 날 · 미시간대 소비심리 확정치", desc: "미국 선물·옵션 동시 만기 변동성 · 24:00 소비심리 확정치 55.8 예상" }
      ]
    }
  ]
};
