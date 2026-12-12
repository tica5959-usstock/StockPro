window.NY_MARKET_DATA = {
  dateBadge: "2026.12.11 (금) 마감 기준",
  pills: [
    { text: "나스닥 +1.09% · 반도체 +4.24% 반등", cls: "up" },
    { text: "다우 -0.31% (주간 -3.5%)", cls: "down" },
    { text: "달러/원 1,327.7원 · EUR/USD 1.0785 · 달러/엔 161.38", cls: "" }
  ],
  indicesSub: "12/11 정규장 종가",
  indices: [
    { name: "다우존스", ticker: "DJI", val: "48,993.88", chg: "🔵 -154.71 (-0.31%)", dir: "down" },
    { name: "S&P 500", ticker: "SPX", val: "7,066.17", chg: "🔴 +19.60 (+0.28%)", dir: "up" },
    { name: "나스닥 종합", ticker: "IXIC", val: "23,587.96", chg: "🔴 +253.62 (+1.09%)", dir: "up" },
    { name: "필라델피아 반도체", ticker: "SOX", val: "9,167.83", chg: "🔴 +372.89 (+4.24%)", dir: "up" },
    { name: "러셀 2000", ticker: "RUT", val: "2,646.16", chg: "🔵 -6.87 (-0.26%)", dir: "down" },
    { name: "VIX 공포지수", ticker: "VIX", val: "23.25", chg: "🔵 -2.98 (-11.36%)", dir: "down" }
  ],
  drivers: [
    { title: "반도체·빅테크 강한 반등", desc: "전날 급락했던 브로드컴(+8.72%), 마이크론(+6%), 메타(+6%), 앤트로픽(+4%)이 급반등하며 나스닥·SOX를 견인." },
    { title: "국제유가 급락", desc: "유가가 크게 밀리면서 인플레이션 우려를 일부 덜어내 투자심리가 진정(VIX -11.36%)." },
    { title: "매파 연준 부담 지속", desc: "12/10 연준 25bp 인상(4.00~4.25%) 및 연준 인사들의 물가 경계 발언으로 다우·중소형주는 소폭 약세." }
  ],
  fxSub: "12/11 서울·뉴욕 마감",
  fx: [
    { name: "달러 / 원", ticker: "USD/KRW", val: "1,327.70원", chg: "🔴 +6.50원 (서울 15:30)", dir: "up", meta: "뉴욕 야간 마감 · 약 1,325.0~1,325.9원", left: "20%", width: "55%", min: "종가 1,327.7", max: "시가 1,334.0" },
    { name: "유로 / 달러", ticker: "EUR/USD", val: "1.0785", chg: "🔴 +0.0022 (+0.20%)", dir: "up", meta: "유럽장 1.0850 반등 후 뉴욕장 상승폭 반납", left: "15%", width: "70%", min: "저 1.0760", max: "고 1.0850" },
    { name: "달러 / 엔", ticker: "USD/JPY", val: "161.38엔", chg: "🔵 -0.24엔 (-0.15%)", dir: "down", meta: "4거래일 만에 달러 약세·엔화 강세 전환", left: "25%", width: "65%", min: "저 160.96", max: "고 161.71" }
  ],
  weeklyRecapTitle: "🗓️ 지난주(12/7~12/11) 주간 핵심 요약",
  weeklyRecap: [
    { title: "연준 25bp 인상 & AI 인프라 흔들림", desc: "12/10 FOMC 기준금리 4.00~4.25% 인상·2027년 점도표(4.625%) 상향과 영 엔스케일 데이터센터 중단 여파로 목요일 급락(-3%대) 후 금요일 반도체(+4.24%) 중심으로 일부 되돌림." },
    { title: "물가 · 환율 흐름", desc: "11월 근원 CPI 2.9%(전월비 +0.2%), 달러/원 1,327.70원 마감. EUR/USD는 1.075대까지 밀린 뒤 1.0785로 소폭 반등, USD/JPY는 161.38엔." }
  ],
  econGroups: [
    {
      headerLeft: "✅ 이번 주 지난 일정 · 발표 결과", headerRight: "12/7 ~ 12/11",
      events: [
        { key: "evt_past_trade", cat: "past", imp: "med", impLabel: "발표완료", time: "12/08 (화)", title: "미국 10월 무역수지 · NFIB 소기업낙관지수", desc: "무역수지 실제 -$120.3B (예상 -$118.5B · 이전 -$105.0B) · NFIB 95.2 (예상 98.4)" },
        { key: "evt_fomc", cat: "past", imp: "high", impLabel: "핵심 · 발표완료", time: "12/10 (목) 새벽 KST", title: "미국 FOMC 기준금리 25bp 인상 (4.00~4.25%)", desc: "실제 4.00~4.25% (예상 부합 · 이전 3.75~4.00%) · 2027년 말 점도표 4.625%로 상향" },
        { key: "evt_past_home", cat: "past", imp: "med", impLabel: "발표완료", time: "12/10 (목) 00:00 KST", title: "미국 11월 기존주택판매", desc: "실제 349만 건 (예상 370만 건 · 이전 375만 건) — 예상 하회" },
        { key: "evt_past_cpi", cat: "past", imp: "high", impLabel: "핵심 · 발표완료", time: "12/10 (목) 22:30 KST", title: "미국 11월 소비자물가지수(CPI) · 신규 실업수당", desc: "CPI -0.1% m/m (예상 부합) · 근원 CPI +0.2% m/m (연 2.9%) · 실업수당 193K (예상 189K)" }
      ]
    },
    {
      headerLeft: "12/14 (월) ~ 12/15 (화)", headerRight: "물가·중국 실물",
      events: [
        { key: "evt_cn_act", cat: "all", imp: "med", impLabel: "중요", time: "12/15 (화) 11:00 KST", title: "중국 11월 산업생산 · 소매판매 · 투자", desc: "중국 경기 회복 속도 확인" },
        { key: "evt_us_ppi", cat: "us", imp: "high", impLabel: "핵심", time: "12/15 (화) 22:30 KST", title: "미국 11월 생산자물가지수(PPI) · 엠파이어 제조업", desc: "헤드라인 -0.2% m/m 예상 · 근원 PPI +0.2% m/m 여부 주목" }
      ]
    },
    {
      headerLeft: "12/16 (수)", headerRight: "미국 소비·글로벌 PMI",
      events: [
        { key: "evt_uk_cpi", cat: "all", imp: "med", impLabel: "중요", time: "12/16 (수) 16:00 KST", title: "영국 11월 CPI & 유로존·영국 12월 PMI 속보치", desc: "BoE·ECB 금리 결정 전날 물가·경기 선행 확인 (PMI 18:00~18:30)" },
        { key: "evt_us_retail", cat: "us", imp: "high", impLabel: "핵심", time: "12/16 (수) 22:30 KST", title: "미국 11월 소매판매 · 산업생산 · PMI 속보치", desc: "소매판매 보합(0.0% m/m) 예상 · 연말 소비 체력 확인 (PMI 23:45)" }
      ]
    },
    {
      headerLeft: "12/17 (목) · 중앙은행 슈퍼데이", headerRight: "BoE · ECB",
      events: [
        { key: "evt_boe", cat: "cb", imp: "high", impLabel: "핵심", time: "12/17 (목) 21:00 KST", title: "영국 영란은행(BoE) 금리 결정", desc: "4.00% → 4.25% (25bp 인상) 유력" },
        { key: "evt_ecb", cat: "cb", imp: "high", impLabel: "핵심", time: "12/17 (목) 22:15 KST", title: "유럽중앙은행(ECB) 금리 결정 & 라가르드 회견", desc: "25bp 인상 유력 · 향후 인상 중단 여부(EUR/USD 핵심 분수령, 22:45 회견)" },
        { key: "evt_us_philly", cat: "us", imp: "med", impLabel: "중요", time: "12/17 (목) 22:30 KST", title: "미국 필라델피아 연준 지수 · 신규 실업수당 · 주택착공", desc: "지역 제조업 체감 및 고용 흐름" }
      ]
    },
    {
      headerLeft: "12/18 (금)", headerRight: "BOJ · 네 마녀의 날",
      events: [
        { key: "evt_boj", cat: "cb", imp: "high", impLabel: "핵심", time: "12/18 (금) 낮", title: "일본은행(BOJ) 통화정책 결정", desc: "161엔대 엔저 속 추가 금리 인상 여부(달러/엔·엔캐리 변동성 주의)" },
        { key: "evt_quad", cat: "us", imp: "med", impLabel: "수급", time: "12/18 (금) 밤", title: "미국 네 마녀의 날 · 미시간대 소비심리 확정치", desc: "미국 선물·옵션 동시 만기 변동성 · 24:00 소비심리 확정치" }
      ]
    }
  ]
};
