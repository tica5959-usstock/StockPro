window.NY_MARKET_DATA = {
  dateBadge: "2026.12.22 (화) 마감 기준",
  pills: [
    { text: "3대 지수 5일 만에 하락 · S&P -0.42% · 나스닥 -1.08%", cls: "down" },
    { text: "SOX -4.57% · 엔비디아 -4.6%(AA- 강등)", cls: "down" },
    { text: "달러/원 1,339.3원 (+6.9) · 야간 1,337.1원", cls: "" },
    { text: "CB 신뢰 92.2 · WTI 84.34(+3.3%) · 10년물 5.01%", cls: "" }
  ],
  indicesSub: "12/22 정규장 종가 · 나스닥100 -1.33% · 러셀2000 -0.70% · 10년물 5.011%",
  indices: [
    { name: "다우존스", ticker: "DJI", val: "49,781.23", chg: "🔵 -18.60 (-0.04%)", dir: "down" },
    { name: "S&P 500", ticker: "SPX", val: "7,318.07", chg: "🔵 -31.09 (-0.42%)", dir: "down" },
    { name: "나스닥 종합", ticker: "IXIC", val: "24,745.98", chg: "🔵 -271.30 (-1.08%)", dir: "down" },
    { name: "필라델피아 반도체", ticker: "SOX", val: "9,662.64", chg: "🔵 -462.98 (-4.57%)", dir: "down" },
    { name: "러셀 2000", ticker: "RUT", val: "2,676.87", chg: "🔵 -18.79 (-0.70%)", dir: "down" },
    { name: "VIX 공포지수", ticker: "VIX", val: "17.35", chg: "🔴 +0.35 (+2.06%)", dir: "up" }
  ],
  drivers: [
    { title: "반도체 급락 (SOX -4.57%)", desc: "미 하원 대중 AI칩 수출통제 강화법 가결·S&P 엔비디아 등급 강등(AA→AA-) 여파. 엔비디아 -4.6%·AMD -5.8%·마이크론 -3.3%. 기술주(-2.1%)만 약세, 나머지 10개 업종 상승." },
    { title: "12월 CB 소비자신뢰 92.2 부진", desc: "예상(101.6~102.0) 크게 하회, 전월 대비 -10.2p. 기대지수 73.8(9.2p↓), 12개월 기대인플레 5.4%. 리치먼드 제조업 4(부합·신규주문 -3)." },
    { title: "유가 3%대 급등·금 사흘째 하락", desc: "중동 해상 공격 격화로 WTI 84.34(+3.27%)·브렌트 93.90(+3.63%). 10년물 5.011%·금 3,607.30(-0.79%). 1월 연준 인상 확률 85%, 23일 PCE 주목." }
  ],
  fxSub: "12/22 서울 종가 · 뉴욕 야간 마감",
  fx: [
    { name: "달러 / 원", ticker: "USD/KRW", val: "1,339.30원", chg: "🔴 +6.90원 (+0.52%)", dir: "up", meta: "야간 1,337.1원 · NDF 1,336.0원 · 외인 13일째 순매도(-1.14조)", left: "83%", width: "10%", min: "저 1,332.4", max: "고 1,340.6" },
    { name: "유로 / 달러", ticker: "EUR/USD", val: "1.07027", chg: "🔴 +0.00042 (+0.04%)", dir: "up", meta: "DXY 106.114(-0.08%) · 소비신뢰 부진에 달러 소폭 약세", left: "60%", width: "10%", min: "저 1.0675", max: "고 1.0720" },
    { name: "달러 / 엔", ticker: "USD/JPY", val: "161.674엔", chg: "🔵 -0.049엔 (-0.03%)", dir: "down", meta: "미 10년물 5.01%·안전통화 수요 교차 · 25일 도쿄 CPI 대기", left: "70%", width: "10%", min: "저 161.37", max: "고 161.80" }
  ],
  weeklyRecapTitle: "🗓️ 지난주(12/14~12/18) 주간 핵심 요약",
  weeklyRecap: [
    { title: "주간 반등 마감", desc: "다우 +1.19% · S&P +3.33% · 나스닥 +5.51%. VIX 17.39(11/4 이후 최저)." },
    { title: "중앙은행 슈퍼위크", desc: "ECB 2.75% 인상 · BoE 4.00% 동결 · BOJ 1.50% 인상(31년 최고). DXY 106.47(8주 연속↑)." },
    { title: "환율·유가 혼조", desc: "달러/원 서울 1,338.1원(야간 1,343.5원) · WTI 81.25달러(-0.32%) · 브렌트 90.02(+0.40%)." }
  ],
  econGroups: [
    {
      headerLeft: "✅ 지난 일정 · 발표 결과", headerRight: "12/14 ~ 12/22",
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
        { key: "evt_cb_conf", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/22 (화) 24:00", title: "미국 12월 CB 소비자신뢰", desc: "92.2 (예상 101.6~102.0) — 10.2p 급락 · 리치먼드 4(부합)" }
      ]
    },
    {
      headerLeft: "📅 이번 주 · 12/23~12/25", headerRight: "PCE · GDP 확정 · 성탄절",
      events: [
        { key: "evt_next_pce", cat: "us", imp: "high", impLabel: "핵심", time: "12/23 (수) 22:30", title: "미국 11월 PCE · 3Q GDP 확정 · 내구재 · 실업수당", desc: "PCE 연 +3.7%·근원 +3.3~3.4% · GDP +4.3% · 내구재 -0.5% · 실업수당 19만 건 예상" },
        { key: "evt_eia_home", cat: "us", imp: "med", impLabel: "중요", time: "12/24 (목) 00:00", title: "미국 신규주택판매 · EIA 원유재고", desc: "신규주택 65.5만 호 예상(전월 70.1만) · EIA 재고 00:30" },
        { key: "evt_jp_tokyo_cpi", cat: "all", imp: "med", impLabel: "중요", time: "12/25 (금) 08:30", title: "일본 12월 도쿄 CPI · 실업률", desc: "도쿄 CPI +3.0%·근원 +3.2% · 실업률 2.4% 예상" },
        { key: "evt_next_xmas", cat: "all", imp: "med", impLabel: "휴장", time: "12/24 (목) ~ 12/25 (금)", title: "성탄절 조기 마감 · 휴장", desc: "12/24 미 증시 조기 마감(13:00 ET) · 12/25 한·미·유럽 휴장(일·중 정상)" }
      ]
    },
    {
      headerLeft: "📅 연말 · 12/28~12/31", headerRight: "BOJ 요약 · FOMC 의사록 · 한국 CPI",
      events: [
        { key: "evt_boj_summary", cat: "cb", imp: "med", impLabel: "중요", time: "12/28 (월) 08:50", title: "BOJ 12월 회의 의견 요약", desc: "1.50% 인상 직후 추가 인상 논의 단서" },
        { key: "evt_next_minutes", cat: "us", imp: "med", impLabel: "중요", time: "12/31 (목) 04:00", title: "12월 FOMC 의사록 · 한국 12월 CPI", desc: "내년 추가 인상 경로 확인 · 08:00 한국 CPI · 미 증시 정상 거래" }
      ]
    }
  ]
};
