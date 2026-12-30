window.NY_MARKET_DATA = {
  dateBadge: "2026.12.30 (수) 마감 기준",
  pills: [
    { text: "12/30 마감 · 다우 49,962.51(-0.98%) · S&P -0.84% · 나스닥 -0.83%", cls: "down" },
    { text: "SOX -1.49%(9,491.35) · VIX 16.84(+8.30%)", cls: "down" },
    { text: "10년물 5.06% · WTI 76.36(-3.3%) · 금 3,533.6(-0.9%)", cls: "" },
    { text: "달러/원 1,333.0원(+2.7) · DXY 106.84(+0.37%) · 엔/달러 162.40", cls: "" }
  ],
  indicesSub: "12/30 정규장 종가 · 나스닥100 -0.72% · 러셀2000 -1.53% · 10년물 5.055% · 3거래일 연속 하락",
  indices: [
    { name: "다우존스", ticker: "DJI", val: "49,962.51", chg: "🔵 -493.43 (-0.98%)", dir: "down" },
    { name: "S&P 500", ticker: "SPX", val: "7,331.44", chg: "🔵 -61.96 (-0.84%)", dir: "down" },
    { name: "나스닥 종합", ticker: "IXIC", val: "24,729.82", chg: "🔵 -206.51 (-0.83%)", dir: "down" },
    { name: "필라델피아 반도체", ticker: "SOX", val: "9,491.35", chg: "🔵 -143.45 (-1.49%)", dir: "down" },
    { name: "러셀 2000", ticker: "RUT", val: "2,645.17", chg: "🔵 -41.16 (-1.53%)", dir: "down" },
    { name: "VIX 공포지수", ticker: "VIX", val: "16.84", chg: "🔴 +1.29 (+8.30%)", dir: "up" }
  ],
  drivers: [
    { title: "FOMC 의사록 매파 충격 → 3일째 하락", desc: "거의 전원 추가 인상 적절·일부 50bp 검토까지 드러나 다우 5만선 하회." },
    { title: "AI·반도체 약세 지속 — SOX -1.49%", desc: "오라클 157억$ 칩 조달 보도에 엔비디아 -2.46%·마이크론 -1.98%." },
    { title: "사이버보안 역주행, 빅테크 혼조", desc: "크라우드스트라이크·팔로알토 +3%대·BUG +4%↑. 알파벳 -1.23%·테슬라 +0.86%." }
  ],
  fxSub: "12/30 서울 종가(15:30) · 12/30 뉴욕 마감",
  fx: [
    { name: "달러 / 원", ticker: "USD/KRW", val: "1,333.00원", chg: "🔴 +2.70원 (+0.20%)", dir: "up", meta: "연말 배당 환전 경계에 소폭 상승 · 12/31 휴장", left: "20%", width: "38%", min: "저 1,330.50", max: "고 1,337.50" },
    { name: "유로 / 달러", ticker: "EUR/USD", val: "1.0598", chg: "🔵 -0.0028 (-0.27%)", dir: "down", meta: "DXY 106.84(+0.37%) · 52주 최저치 경신", left: "8%", width: "24%", min: "저 1.0595", max: "고 1.0633" },
    { name: "달러 / 엔", ticker: "USD/JPY", val: "162.40엔", chg: "🔵 -0.32엔 (-0.20%)", dir: "down", meta: "연말 얇은 장 속 당국 개입 경계에 엔화 반등", left: "40%", width: "30%", min: "저 162.05", max: "고 162.80" }
  ],
  weeklyRecapTitle: "🗓️ 지난주(12/21~12/24) 주간 핵심 요약",
  weeklyRecap: [
    { title: "2주 연속 상승 — S&P +1.78% · 다우 +1.95% · 나스닥 +1.20%", desc: "다우 50,539.15·S&P 7,430.93·나스닥 25,187.15. 통신서비스 +4.1%·에너지 +3.9% 선두." },
    { title: "미·중 무역휴전 6개월 연장 vs 반도체만 하락 — SOX -4.43%", desc: "수출통제법(S.6088) 가결·트럼프 서명 시사. 어플라이드 -9.4%·KLA -9.3%·엔비디아 +0.43%." },
    { title: "근원 PCE 3.4%·10년물 5.03% · 달러/원 1,335.4원", desc: "1월 인상확률 86% · DXY 106.12(-0.30%) · WTI 80.93(-0.4%) · 금 3,646.7." }
  ],
  econGroups: [
    {
      headerLeft: "✅ 지난 일정 · 발표 결과", headerRight: "12/14 ~ 12/31",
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
        { key: "evt_eia_ng", cat: "past", imp: "med", impLabel: "발표완료", time: "12/24 (목) 02:00", title: "미국 EIA 천연가스 재고", desc: "-101 Bcf (예상 -101 Bcf · 이전 -55 Bcf) — 5년 평균 -109 Bcf" },
        { key: "evt_kr_csi", cat: "past", imp: "med", impLabel: "발표완료", time: "12/24 (목) 06:00", title: "한국 12월 소비자심리지수", desc: "실제 102.0 (이전 103.1)" },
        { key: "evt_jp_services_ppi", cat: "past", imp: "med", impLabel: "발표완료", time: "12/24 (목) 08:50", title: "일본 11월 기업서비스물가 · 10월 경기지수", desc: "+3.7% (예상 +4.0% · 이전 +4.2%) · 선행 117.1 · 동행 118.8" },
        { key: "evt_ueda", cat: "past", imp: "med", impLabel: "발표완료", time: "12/24 (목) 오후", title: "우에다 BOJ 총재 게이단렌 강연", desc: "경제·물가 맞춰 추가 인상 방침 재확인 · AI 동향이 인상 시기·속도 변수" },
        { key: "evt_jp_tokyo_cpi", cat: "past", imp: "med", impLabel: "발표완료", time: "12/25 (금) 08:30", title: "일본 12월 도쿄 CPI · 11월 실업률", desc: "근원 +3.1%(예상 3.2%) · 실업률 2.5% · 구인배율 1.20배" },
        { key: "evt_next_xmas", cat: "past", imp: "med", impLabel: "휴장", time: "12/25 (금) 종일", title: "성탄절 휴장 — 한·미·유럽·홍콩 증시", desc: "미·한·유럽 전일 휴장 · 뉴욕 정규장 12/28(월) 재개" },
        { key: "evt_boj_summary", cat: "past", imp: "med", impLabel: "발표완료", time: "12/28 (월) 08:50", title: "BOJ 12월 회의 '주요 의견'", desc: "엔저 물가압력 경고 vs 소비·AI 경계(일부 인하 가능성 언급)" },
        { key: "evt_jp_indprod_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/28 (월) 08:50", title: "일본 11월 산업생산 · 소매판매", desc: "산업생산 +0.2% m/m(예상 1.3%) · 소매 -0.9% m/m(예상 -0.3%)" },
        { key: "evt_us_trade_inv", cat: "past", imp: "med", impLabel: "발표완료", time: "12/28 (월) 22:30", title: "미국 11월 상품무역수지 · 도소매재고", desc: "무역적자 -1,627억$(사상 최대, 예상 -1,460억) · 도매재고 +0.2%" },
        { key: "evt_us_dallas_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/29 (화) 00:30", title: "미국 12월 댈러스 연은 제조업지수", desc: "실제 -1.9 (예상 6.5 · 이전 6.8) — 예상 대폭 하회" },
        { key: "evt_us_auction_2y5y", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/29 (화) 01:30 · 03:00", title: "미 국채 2년물(690억$)·5년물(700억$) 입찰", desc: "2년 4.864%(응찰 2.47) · 5년 4.888%(응찰 2.26) — 수요 부진" },
        { key: "evt_kr_exdiv", cat: "past", imp: "med", impLabel: "발표완료", time: "12/29 (화) 종일", title: "한국 증시 배당락일", desc: "배당락 소화하며 코스피 5,238.44(+1.93%)·코스닥 +3.27%" },
        { key: "evt_us_housing_tue", cat: "past", imp: "med", impLabel: "발표완료", time: "12/29 (화) 23:00", title: "미국 10월 케이스-실러 · FHFA 주택가격", desc: "CS 20도시 +2.45% y/y(예상 2.4%) · FHFA -0.6% m/m(예상 +0.1%)" },
        { key: "evt_us_auction_7y", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/30 (수) 03:00", title: "미 국채 7년물(440억$) 입찰", desc: "낙찰 4.985%(응찰 2.30 · 테일 1.5bp · 간접 50.5%) — 수요 부진" },
        { key: "evt_kr_indprod_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/30 (수) 08:00 · 15:30", title: "한국 11월 산업활동동향 · 2026년 폐장", desc: "생산 +0.6%·소매 -1.8%·투자 -1.3% · 코스피 5,177.80(-1.16%)" },
        { key: "evt_us_chicago_pmi_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/30 (수) 23:45", title: "미국 12월 시카고 PMI", desc: "실제 53.9 (예상 56.2 · 이전 57.4) — 확장세 둔화" },
        { key: "evt_fomc_minutes_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/31 (목) 04:00", title: "12월 FOMC 의사록 (12/8~9 회의)", desc: "거의 전원 추가 인상 적절·일부 50bp 검토 언급(매파)" }
      ]
    },
    {
      headerLeft: "📅 연말·신년 · 12/31~1/1", headerRight: "한국 CPI · 중국 PMI · 신년 휴장",
      events: [
        { key: "evt_kr_cpi_cn_pmi", cat: "all", imp: "high", impLabel: "핵심", time: "12/31 (목) 08:00 · 10:30", title: "한국 12월 CPI · 중국 12월 NBS 제조업·비제조업 PMI", desc: "한국 CPI 이전 2.7% · 중국 제조업 PMI 이전 49.4 · 한국·日·獨 휴장" },
        { key: "evt_us_claims_ye", cat: "us", imp: "med", impLabel: "일정", time: "12/31 (목) 22:30", title: "미국 주간 신규 실업수당 · 연말 거래시간", desc: "예상 18.5~19만(전주 18.1만) · 美 주식 정상·채권 14시 조기 마감" },
        { key: "evt_newyear", cat: "all", imp: "med", impLabel: "휴장", time: "1/1 (금) 종일", title: "신정 휴장 — 미·한·일·중 증시 · 한국 12월 수출입", desc: "美 1/4(월) 재개 · 한국 1/4(월) 10시 개장 · 12월 수출입 발표" }
      ]
    }
  ]
};
