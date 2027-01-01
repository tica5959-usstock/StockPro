window.NY_MARKET_DATA = {
  dateBadge: "2026.12.31 (목) 마감 기준",
  pills: [
    { text: "12/31 마감 · 다우 49,520.78(-0.88%) · S&P -0.90% · 나스닥 -0.96%", cls: "down" },
    { text: "SOX -1.60%(9,339.92) · VIX 17.69(+5.17%)", cls: "down" },
    { text: "10년물 5.20%(+14bp) · WTI 80.60(+5.6%) · 금 3,585.4(+1.5%)", cls: "" },
    { text: "달러/원 1,333.0원(12/30) · DXY 107.50(+0.47%) · 엔 162.98", cls: "" }
  ],
  indicesSub: "12/31 2026년 최종 마감 · 나스닥100 -1.06% · 러셀2000 -0.90% · 연간 S&P +6.14%·나스닥 +5.38%·다우 +3.03%",
  indices: [
    { name: "다우존스", ticker: "DJI", val: "49,520.78", chg: "🔵 -441.73 (-0.88%)", dir: "down" },
    { name: "S&P 500", ticker: "SPX", val: "7,265.61", chg: "🔵 -65.83 (-0.90%)", dir: "down" },
    { name: "나스닥 종합", ticker: "IXIC", val: "24,493.17", chg: "🔵 -236.65 (-0.96%)", dir: "down" },
    { name: "필라델피아 반도체", ticker: "SOX", val: "9,339.92", chg: "🔵 -151.43 (-1.60%)", dir: "down" },
    { name: "러셀 2000", ticker: "RUT", val: "2,621.44", chg: "🔵 -23.73 (-0.90%)", dir: "down" },
    { name: "VIX 공포지수", ticker: "VIX", val: "17.69", chg: "🔴 +0.87 (+5.17%)", dir: "up" }
  ],
  drivers: [
    { title: "이란 재타격 우려 → 유가 +5.6%·금리 5.20%", desc: "트럼프 대이란 공습 검토 보도에 WTI 80.60$ 급등·10년물 25년 만 최고." },
    { title: "구리 15% 관세·매파 연준 → 4일째 하락", desc: "S&P500 4개월 연속 하락(1941년 후 처음) · 1월 인상 확률 90%." },
    { title: "에너지(+0.1%)만 선방 · 반도체 -1.6%", desc: "대중 수출통제법 1/1 발효 앞두고 SOX 9,339.92 · 산업재 -1.49%." }
  ],
  fxSub: "12/30 서울 종가(12/31·1/1 휴장) · 12/31 뉴욕 마감",
  fx: [
    { name: "달러 / 원", ticker: "USD/KRW", val: "1,333.00원", chg: "🔴 +2.70원 (12/30)", dir: "up", meta: "연말 서울 외환시장 12/31·1/1 휴장 · 1/4 재개", left: "20%", width: "38%", min: "저 1,330.50", max: "고 1,337.50" },
    { name: "유로 / 달러", ticker: "EUR/USD", val: "1.0536", chg: "🔵 -0.0062 (-0.58%)", dir: "down", meta: "DXY 107.50(+0.47%) · 2015년 이후 달러 최고 해", left: "6%", width: "26%", min: "저 1.0530", max: "고 1.0604" },
    { name: "달러 / 엔", ticker: "USD/JPY", val: "162.98엔", chg: "🔴 +0.58엔 (+0.33%)", dir: "up", meta: "미 10년물 5.20% 급등에 엔화 다시 약세 전환", left: "58%", width: "30%", min: "저 162.25", max: "고 163.02" }
  ],
  weeklyRecapTitle: "🗓️ 2026년 연말·지난주 핵심 요약",
  weeklyRecap: [
    { title: "2026년 연간 상승 — S&P +6.14% · 나스닥 +5.38% · 다우 +3.03%", desc: "2022년 이후 최소 연간 상승폭 · S&P500 9~12월 4개월 연속 하락 마감." },
    { title: "연말 4일 연속 하락 · 미 10년물 5.20%·WTI 80.60$", desc: "12월 FOMC 매파 의사록 + 중동 유가 급등 + 정련 구리 15% 관세 겹쳐." },
    { title: "반도체 수출통제법 1/1 발효 · 달러 강세 지속", desc: "DXY 107.50 · EUR/USD 1.0536 · USD/JPY 162.98 · 1월 연준 인상 90% 반영." }
  ],
  econGroups: [
    {
      headerLeft: "✅ 지난 일정 · 발표 결과", headerRight: "12/14 ~ 1/1",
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
        { key: "evt_fomc_minutes_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/31 (목) 04:00", title: "12월 FOMC 의사록 (12/8~9 회의)", desc: "거의 전원 추가 인상 적절·일부 50bp 검토 언급(매파)" },
        { key: "evt_kr_cpi_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "12/31 (목) 08:00", title: "한국 12월·연간 소비자물가(CPI)", desc: "12월 +2.9%(이전 2.7%)·근원 +3.0% · 연간 +2.7%(3년 만 최고)" },
        { key: "evt_cn_pmi_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/31 (목) 10:30", title: "중국 12월 NBS 제조·비제조 PMI", desc: "제조 49.5(예상 49.3~49.5) · 비제조 50.0(예상 49.7)" },
        { key: "evt_us_claims_ye_past", cat: "past", imp: "med", impLabel: "발표완료", time: "12/31 (목) 22:30", title: "미국 주간 신규 실업수당", desc: "18.8만(예상 18.8~18.9만 · 수정전주 18.2만) · 연속 163.7만" },
        { key: "evt_newyear_past", cat: "past", imp: "med", impLabel: "휴장", time: "1/1 (금) 종일", title: "신정 휴장 — 한·미·일·중 증시", desc: "정규장 휴장 · 한·미 모두 1/4(월) 거래 재개" },
        { key: "evt_kr_export_dec_past", cat: "past", imp: "high", impLabel: "핵심 · 완료", time: "1/1 (금) 09:00", title: "한국 12월·연간 수출입 동향", desc: "12월 수출 1,413억$(+103%) · 연간 1조1,931억$(흑자 4,048억$)" }
      ]
    },
    {
      headerLeft: "📅 다음 주 일정 · 1/4~1/8", headerRight: "ISM · JOLTS · 미국 고용보고서",
      events: [
        { key: "evt_jan4_open", cat: "us", imp: "med", impLabel: "일정", time: "1/4 (월) 23:45 · 24:00", title: "2027년 한·미 개장 · 미 제조 PMI·건설지출", desc: "건설지출 예상 +0.5%(이전 +1.7%) · S&P 제조 PMI 확정" },
        { key: "evt_jan5_ism_jolts", cat: "us", imp: "high", impLabel: "핵심", time: "1/5 (화) 24:00", title: "미국 12월 ISM 제조업 · 11월 JOLTS", desc: "ISM 예상 55.1(이전 55.4) · JOLTS 예상 775만(774만)" },
        { key: "evt_jan6_adp", cat: "us", imp: "med", impLabel: "일정", time: "1/6 (수) 22:15", title: "미국 12월 ADP 민간고용 · 서비스 PMI", desc: "ADP 예상 4.5만(이전 7.6만) · CES 2027 개막(1/6~9)" },
        { key: "evt_jan7_ism_svc", cat: "us", imp: "high", impLabel: "핵심", time: "1/7 (목) 22:30 · 24:00", title: "미 실업수당·무역수지 · ISM 서비스업", desc: "실업수당 18.5만(18.8만) · ISM 서비스 55.3(55.8)" },
        { key: "evt_jan8_nfp", cat: "us", imp: "high", impLabel: "핵심", time: "1/8 (금) 22:30 · 24:00", title: "미국 12월 고용보고서(NFP) · 미시간 심리", desc: "NFP 예상 +7.0만(이전 -0.6만) · 실업률 4.1%(4.0%)" }
      ]
    }
  ]
};
