window.NY_MARKET_DATA = {
  dateBadge: "2026.12.23 (수) 마감 기준",
  pills: [
    { text: "3대 지수 반등 · 다우 5만선 회복 · S&P +0.82% · 나스닥 +1.14%", cls: "up" },
    { text: "SOX +1.75% · 엔비디아 +4.36% · 미·중 무역휴전 6개월 연장", cls: "up" },
    { text: "달러/원 1,338.9원 (-0.40) · 야간 1,337.1원", cls: "" },
    { text: "근원 PCE 3.4%(3년 최고) · 1월 인상확률 85% · WTI 81.29(-3.62%)", cls: "" }
  ],
  indicesSub: "12/23 정규장 종가 · 나스닥100 +1.22% · 러셀2000 +0.45% · 10년물 5.028%",
  indices: [
    { name: "다우존스", ticker: "DJI", val: "50,106.46", chg: "🔴 +325.23 (+0.65%)", dir: "up" },
    { name: "S&P 500", ticker: "SPX", val: "7,378.44", chg: "🔴 +60.37 (+0.82%)", dir: "up" },
    { name: "나스닥 종합", ticker: "IXIC", val: "25,028.96", chg: "🔴 +282.98 (+1.14%)", dir: "up" },
    { name: "필라델피아 반도체", ticker: "SOX", val: "9,831.27", chg: "🔴 +168.63 (+1.75%)", dir: "up" },
    { name: "러셀 2000", ticker: "RUT", val: "2,688.78", chg: "🔴 +11.91 (+0.45%)", dir: "up" },
    { name: "VIX 공포지수", ticker: "VIX", val: "15.68", chg: "🔵 -1.67 (-9.63%)", dir: "down" }
  ],
  drivers: [
    { title: "반도체 반등·다우 5만선 회복", desc: "트럼프 칩 수출통제법 거부권 시사에 엔비디아 +4.36%·SOX +1.75%. 11개 업종 모두 상승." },
    { title: "미·중 무역휴전 6개월 연장", desc: "베선트·그리어, 내년 1월 10일 만료 휴전을 7월 10일까지 연장 발표. 장 막판 상승 가세." },
    { title: "근원 PCE 3.4% 3년 만 최고", desc: "헤드라인 3.8%(예상 3.7%)·3Q GDP 확정 4.3%. 1월 인상확률 85%, WTI 81.29(-3.62%)." }
  ],
  fxSub: "12/23 서울 종가 · 뉴욕 마감",
  fx: [
    { name: "달러 / 원", ticker: "USD/KRW", val: "1,338.90원", chg: "🔵 -0.40원 (-0.03%)", dir: "down", meta: "야간 1,337.1원 · NDF 1,336.5원 · 외국인 14거래일 만 순매수 전환", left: "70%", width: "10%", min: "저 1,334.7", max: "고 1,340.3" },
    { name: "유로 / 달러", ticker: "EUR/USD", val: "1.06749", chg: "🔵 -0.00278 (-0.26%)", dir: "down", meta: "DXY 106.348(+0.22%) · PCE·GDP에 달러 강세, 장중 상승분 반납", left: "23%", width: "10%", min: "저 1.0664", max: "고 1.0704" },
    { name: "달러 / 엔", ticker: "USD/JPY", val: "161.843엔", chg: "🔴 +0.169엔 (+0.10%)", dir: "up", meta: "PCE에 161.95엔까지 올랐다가 개입 경계·주택부진에 반락", left: "71%", width: "10%", min: "저 161.51", max: "고 161.95" }
  ],
  weeklyRecapTitle: "🗓️ 지난주(12/14~12/18) 주간 핵심 요약",
  weeklyRecap: [
    { title: "주간 반등 마감", desc: "다우 +1.19% · S&P +3.33% · 나스닥 +5.51%. VIX 17.39(11/4 이후 최저)." },
    { title: "중앙은행 슈퍼위크", desc: "ECB 2.75% 인상 · BoE 4.00% 동결 · BOJ 1.50% 인상(31년 최고). DXY 106.47(8주 연속↑)." },
    { title: "환율·유가 혼조", desc: "달러/원 서울 1,338.1원(야간 1,343.5원) · WTI 81.25달러(-0.32%) · 브렌트 90.02(+0.40%)." }
  ],
  econGroups: [
    {
      headerLeft: "✅ 지난 일정 · 발표 결과", headerRight: "12/14 ~ 12/24",
      events: [
        { key: "evt_past_tankan", cat: "past", imp: "med", impLabel: "발표완료", time: "12/14 (월) 08:50", title: "일본 4Q 단칸 대형 제조업", desc: "실제 27 (예상 26 · 이전 24) — 상회" },
        { key: "evt_cn_act", cat: "past", imp: "med", impLabel: "발표완료", time: "12/15 (화) 11:00", title: "중국 11월 실물지표", desc: "산업 +4.6%(예상 5.0%) · 소매 +0.5%(0.7%) · 투자 -8.9%" },
        { key: "evt_past_zew", cat: "past", imp: "med", impLabel: "발표완료", time: "12/15 (화) 19:00", title: "독일 12월 ZEW · 유로존 산업생산", desc: "ZEW 24.0 (예상 31.0) · 산업생산 +0.2% m/m" },
        { key: "evt_us_ppi", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/15 (화) 22:30", title: "미국 11월 PPI", desc: "헤드라인 -0.1%(연 5.7%) · 근원 +0.4%(예상 +0.2%)" },
        { key: "evt_g20", cat: "past", imp: "med", impLabel: "발표완료", time: "12/15 (화) 밤", title: "G20 트럼프-시진핑 만찬", desc: "AI 대화 채널 구축 언급 · 새 관세 합의 없음" },
        { key: "evt_jp_trade_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/16 (수) 08:50", title: "일본 11월 무역수지", desc: "-1조 2,166억엔 (예상 -5,809억) · 7개월 연속 적자" },
        { key: "evt_uk_cpi_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/16 (수) 16:00", title: "영국 11월 CPI", desc: "연 +3.6% (예상 3.8%) — 예상 하회" },
        { key: "evt_us_retail_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/16 (수) 22:30", title: "미국 11월 소매판매", desc: "0.0% m/m(부합) · 통제그룹 +0.7% · 연 +6.3%" },
        { key: "evt_us_indprod_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/16 (수) 23:15", title: "미국 11월 산업생산", desc: "-0.1% m/m (예상 +0.1%) · 가동률 76.7%" },
        { key: "evt_us_pmi_flash_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/16 (수) 23:45", title: "미국 12월 S&P PMI 속보", desc: "합성 51.3 (예상 54.9) · 제조 52.2 · 서비스 51.7" },
        { key: "evt_nahb_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/17 (목) 00:00", title: "미국 12월 NAHB 주택지수", desc: "실제 24 (예상 25) — 2012년 이후 최저" },
        { key: "evt_eia_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/17 (목) 00:30", title: "미국 EIA 원유재고", desc: "-210만 배럴 (예상 +86만)" },
        { key: "evt_boe", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/17 (목) 21:00", title: "영국 BoE 금리 결정", desc: "4.00% 동결 (5대4) — 깜짝 동결" },
        { key: "evt_ecb", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/17 (목) 22:15", title: "ECB 금리 결정", desc: "예금금리 2.75% (+25bp, 예상 부합)" },
        { key: "evt_us_philly", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/17 (목) 22:30", title: "필라 연은·주택착공·실업수당", desc: "필라 2.3(예상 12.0) · 착공 119.1만 · 실업수당 181K" },
        { key: "evt_lutnick", cat: "past", imp: "med", impLabel: "발표완료", time: "12/17 (목) 23:00", title: "러트닉 상무장관 청문회", desc: "대중 수출통제 추가 확대 없이 종료" },
        { key: "evt_pending_home", cat: "past", imp: "med", impLabel: "발표완료", time: "12/17 (목) 24:00", title: "미국 11월 잠정주택판매", desc: "지수 62.7 — 사상 최저" },
        { key: "evt_micron_er", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/18 (금) 06:00", title: "마이크론 FY27 1Q 실적", desc: "매출 636.1억·EPS 39.93달러(상회) · 가이던스 부담에 -6.22%" },
        { key: "evt_jp_cpi", cat: "past", imp: "med", impLabel: "발표완료", time: "12/18 (금) 08:30", title: "일본 11월 전국 CPI", desc: "근원 +2.6% (부합) · 전체 +2.5%" },
        { key: "evt_boj", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/18 (금) 12:00경", title: "일본 BOJ 금리 결정", desc: "1.50% (+25bp, 7대2) — 31년 만 최고" },
        { key: "evt_eu_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/18 (금) 16:00", title: "영국 소매판매 · 독일 PPI", desc: "영 소매 +0.3%(예상 -0.3%) · 독 PPI 연 +8.5%" },
        { key: "evt_us_ca", cat: "past", imp: "med", impLabel: "발표완료", time: "12/18 (금) 22:30", title: "미국 3Q 경상수지", desc: "-3,614억 달러 (예상 -3,280억)" },
        { key: "evt_us_mich_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/19 (토) 00:00", title: "미시간 소비심리 · CB 선행지수", desc: "미시간 56.4(예상 55.7) · 기대인플레 1년 3.5% · 선행지수 -0.5%" },
        { key: "evt_quad", cat: "past", imp: "med", impLabel: "발표완료", time: "12/19 (토) 00:00", title: "미국 네 마녀의 날", desc: "역대 최대 옵션 만기 무난 소화 · VIX 17.39(-14.7%)" },
        { key: "evt_next_lpr", cat: "past", imp: "med", impLabel: "발표완료", time: "12/21 (월) 10:00", title: "중국 12월 LPR", desc: "1년 3.00% · 5년 3.50% 동결 (19개월째)" },
        { key: "evt_cfnai", cat: "past", imp: "med", impLabel: "발표완료", time: "12/21 (월) 22:30", title: "시카고 연은 CFNAI", desc: "-0.15 (예상 0.01 · 이전 0.00)" },
        { key: "evt_eu_conf", cat: "past", imp: "med", impLabel: "발표완료", time: "12/21 (월) 24:00", title: "유로존 12월 소비자신뢰 속보", desc: "-16.1 (예상 -17.0 · 이전 -16.9)" },
        { key: "evt_uk_gdp_final", cat: "past", imp: "med", impLabel: "발표완료", time: "12/22 (화) 16:00", title: "영국 3Q GDP 확정 · RBA 의사록", desc: "영 GDP +0.6% q/q(하향) · RBA 동결 기조 시사" },
        { key: "evt_cb_conf", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/22 (화) 24:00", title: "미국 12월 CB 소비자신뢰", desc: "92.2 (예상 101.6~102.0) — 10.2p 급락 · 리치먼드 4(부합)" },
        { key: "evt_boj_minutes_oct", cat: "past", imp: "med", impLabel: "발표완료", time: "12/23 (수) 08:50", title: "BOJ 10월 회의 의사 요약", desc: "전원 추가 인상 공감대 · 일부 '조기 중립금리' 주장" },
        { key: "evt_pce_nov", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/23 (수) 22:30", title: "미국 11월 PCE · 3Q GDP 확정", desc: "PCE +3.8%(예상 3.7%) · 근원 +3.4%(3년 최고) · GDP +4.3%(부합)" },
        { key: "evt_us_durable", cat: "past", imp: "med", impLabel: "발표완료", time: "12/23 (수) 22:30", title: "미국 11월 내구재 · 실업수당", desc: "내구재 -1.6%(예상 -0.6%) · 근원자본재 -1.5% · 실업수당 18.1만" },
        { key: "evt_us_newhome", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/24 (목) 00:00", title: "미국 11월 신규주택판매 · 건축허가", desc: "신규주택 56.2만(예상 65.5만) — 2022년 9월 이후 최저 · 허가 121.4만" },
        { key: "evt_eia_nov", cat: "past", imp: "med", impLabel: "발표완료", time: "12/24 (목) 00:30", title: "미국 EIA 원유재고", desc: "+82.8만 배럴 (예상 -30만~-90만) — 한 주 만에 증가" },
        { key: "evt_kr_csi", cat: "past", imp: "med", impLabel: "발표완료", time: "12/24 (목) 06:00", title: "한국 12월 소비자심리지수", desc: "실제 102.0 (이전 103.1)" }
      ]
    },
    {
      headerLeft: "📅 이번 주 · 12/24~12/25", headerRight: "성탄절 이브 조기 마감 · 도쿄 CPI",
      events: [
        { key: "evt_next_xmas", cat: "all", imp: "med", impLabel: "휴장", time: "12/24 (목) ~ 12/25 (금)", title: "성탄절 조기 마감 · 휴장", desc: "12/24 미 증시 13:00 ET 마감(12/25 03:00 KST) · 12/25 한·미·유럽 휴장" },
        { key: "evt_ueda", cat: "cb", imp: "med", impLabel: "중요", time: "12/24 (목) 시간 미정", title: "우에다 BOJ 총재 발언 · 일본 서비스물가", desc: "11월 기업서비스물가 +4.0% 예상(이전 4.2%) · 우에다 총재 발언 예정" },
        { key: "evt_jp_tokyo_cpi", cat: "all", imp: "med", impLabel: "중요", time: "12/25 (금) 08:30", title: "일본 12월 도쿄 CPI · 실업률", desc: "도쿄 CPI +3.0%·근원 +3.2%(이전 2.9%) · 실업률 2.4% · 유효구인 1.19 예상" }
      ]
    },
    {
      headerLeft: "📅 연말 · 12/28~12/31", headerRight: "BOJ 요약 · 미 증시 재개 · FOMC 의사록 · 한국 CPI",
      events: [
        { key: "evt_boj_summary", cat: "cb", imp: "med", impLabel: "중요", time: "12/28 (월) 08:50", title: "BOJ 12월 회의 의견 요약 · 미 증시 재개", desc: "1.50% 인상 직후 추가 인상 논의 단서 · 뉴욕증시 28일 거래 재개" },
        { key: "evt_next_minutes", cat: "us", imp: "med", impLabel: "중요", time: "12/31 (목) 04:00", title: "12월 FOMC 의사록 · 한국 12월 CPI", desc: "내년 추가 인상 경로 확인 · 08:00 한국 CPI · 미 증시 정상 거래" }
      ]
    }
  ]
};
