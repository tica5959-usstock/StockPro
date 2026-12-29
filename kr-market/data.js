window.KR_MARKET_DATA = {
  headerDate: "2026.12.29 (화) 마감 · 10월~누적",
  topStocksTime: "12/29 15:54 기준",
  kpis: [
    { label: "코스피 (KOSPI)", val: "5,238.44", sub: "🔴 +1.93% (+99.35p)", cls: "up" },
    { label: "코스닥 (KOSDAQ)", val: "761.80", sub: "🔴 +3.27% (+24.10p)", cls: "up" },
    { label: "코스피 수급", val: "개인 +5,249억", valCls: "up", sub: "외인 -4,151억 · 기관 -918억", cls: "" },
    { label: "시장 모드", val: "코스피 +1.93%·코스닥 +3.27% · 제논 상한가 · 제약·바이오 신규 초입", sub: "코스피 12.4조 · 코스닥 8.3조 · 상한가 6개", cls: "" }
  ]
};

const MONTHS = [
  {
    id: '2026-12',
    label: '2026년 12월',
    daysCountText: '20거래일 (진행 중)',
    summary: '20거래일 내내 정보보안 상위권, 12/23 전력·원전·수소 신규 초입, 12/29 제약·바이오 신규 초입(92/95↑), 12/24 제논 +185.6% 상장, 12/28 -2.05%→12/29 +1.93%.',
    themeStats: [
      { name: '🔐 정보보안 · 양자보안', days: 20, metric: '20일 / 20일', leadStocks: '엔키화이트햇, 안랩, 지니언스, 이글루, 다우데이타, 드림시큐리티, 윈스테크넷, 엑스게이트, 페스카로, 우리넷, 한컴위드, 라온시큐어' },
      { name: '🤖 피지컬 AI · 로봇·휴머노이드', days: 14, metric: '14일 / 20일', leadStocks: '현대차, 현대오토에버, 현대모비스, LG전자, LG이노텍, 한국피아이엠, 에이엘로봇, 레인보우로보틱스, 빅웨이브로보틱스, 삼현, 기아, 로보티즈, KH바텍' },
      { name: '🔋 2차전지 · 소재', days: 12, metric: '12일 / 20일', leadStocks: '현대차, 삼성전기, 삼성SDI, LG에너지솔루션, LG화학, 이수스페셜티케미컬, 현대모비스, 기아, 서진시스템' },
      { name: '🧩 반도체 기판 (PCB)', days: 11, metric: '11일 / 20일', leadStocks: '삼성전기, 심텍, 대덕전자, LG이노텍, 이수페타시스, 티엘비, 비에이치' },
      { name: '🏦 밸류업 · 지주 · 은행', days: 9, metric: '9일 / 20일', leadStocks: '현대차, 현대모비스, SK스퀘어, LG전자, LG이노텍, 한화에어로스페이스, KB금융, 하나금융지주, 다우데이타, 기아, 삼성에피스홀딩스, LIG디펜스앤에어로스페이스, LS에코에너지, 셀트리온, OCI홀딩스, 한화시스템, 효성중공업' },
      { name: '💻 AI · 클라우드/SW', days: 9, metric: '9일 / 20일', leadStocks: '제논, 인터엑스, 안랩, 삼성에스디에스, LG씨엔에스, LG전자, 다비오, 매드업, 노타, 인텔리빅스, 두산에너빌리티, 한화에어로스페이스, 로보티즈' },
      { name: '💾 AI 반도체 · 메모리', days: 5, metric: '5일 / 20일', leadStocks: 'SK하이닉스, 삼성전자, 한미반도체' },
      { name: '⚡ 전력·원전·수소·에너지', days: 4, metric: '4일 / 20일', leadStocks: 'LS에코에너지, 두산에너빌리티, 한텍, 데스틴파워, 한전기술, 강원에너지, 현대건설, 비에이치아이, OCI홀딩스, POSCO홀딩스, 한화솔루션, 서진시스템, HD현대에너지솔루션' },
      { name: '🚗 자동차 · 부품·타이어', days: 4, metric: '4일 / 20일', leadStocks: '현대차, 현대모비스, 기아, 삼미금속, LG이노텍, HL만도, 화신정공, 서연이화, 삼현, 한라캐스트' },
      { name: '⚡ 전력기기 · 전선', days: 3, metric: '3일 / 20일', leadStocks: 'LS ELECTRIC, 가온전선, 대원전선, HD현대일렉트릭, 효성중공업' },
      { name: '💳 핀테크 · 전자결제', days: 3, metric: '3일 / 20일', leadStocks: '코나아이, 쿠콘, NAVER, 카카오페이, 한국정보통신, 웹케시, 한컴위드' },
      { name: '🚀 우주항공 · 방산', days: 2, metric: '2일 / 20일', leadStocks: '하나에어로, AP위성, LIG디펜스앤에어로스페이스, 한화에어로스페이스, 한국항공우주, 인텔리안테크' },
      { name: '🧬 제약 · 바이오', days: 2, metric: '2일 / 20일', leadStocks: '스피어, 삼천당제약, 보로노이, 펩트론, 올릭스, 셀트리온, 삼성바이오로직스' },
      { name: '📱 스마트폰 · 카메라부품', days: 1, metric: '1일 / 20일', leadStocks: '삼성전기, 삼성SDI, KH바텍, 서진시스템, LG이노텍, LG화학' },
      { name: '🏦 은행 · 금융지주', days: 1, metric: '1일 / 20일', leadStocks: 'KB금융, 하나금융지주, 우리금융지주, 신한지주, 기업은행' }
    ]
  },
  {
    id: '2026-11',
    label: '2026년 11월',
    daysCountText: '21거래일 (전체 마감)',
    summary: '한 달 내내 반도체 밸류체인(64.8조)과 전자부품·기판(9.2조)이 중심을 잡았고, 하순(11/23~30)에는 젠슨 황 복귀·증안펀드 기대 속에 로봇(휴림로봇·레인보우로보틱스)과 보안주(안랩·지니언스)가 급등했습니다.',
    themeStats: [
      { name: '💾 반도체 (메모리·장비·HBM)', days: 17, metric: '64.8조 · 17일', leadStocks: 'SK하이닉스, 삼성전자, 주성엔지니어링, 한미반도체' },
      { name: '🧩 전자부품 · 반도체 기판', days: 18, metric: '9.2조 · 18일', leadStocks: '삼성전기, 이수페타시스, 코리아써키트, 심텍, LG이노텍' },
      { name: '🔐 소프트웨어 · 정보보안', days: 21, metric: '7.1조 · 21일', leadStocks: '지니언스, 안랩, 라온시큐어, 삼성에스디에스, LG씨엔에스' },
      { name: '🧬 제약 · 바이오', days: 21, metric: '6.2조 · 21일', leadStocks: '한미약품, 에이비엘바이오, 셀트리온, 삼성바이오로직스' },
      { name: '🔋 2차전지 · ESS', days: 11, metric: '5.0조 · 11일', leadStocks: '삼성SDI, 에코프로, 에코프로비엠, 금양그린파워' },
      { name: '🤖 AI로봇 · 휴머노이드', days: 15, metric: '3.8조 · 15일', leadStocks: '빅웨이브로보틱스, 삼현, 로보티즈, 레인보우로보틱스' },
      { name: '⚡ 전력 · 에너지장비', days: 14, metric: '3.4조 · 14일', leadStocks: '효성중공업, HD현대일렉트릭, LS ELECTRIC, 가온전선' }
    ]
  },
  {
    id: '2026-10',
    label: '2026년 10월',
    daysCountText: '20거래일 (전체 마감)',
    summary: '10월 20거래일 동안 거래대금 합계 1위는 반도체(61.0조·19일 등장)였고, 전자부품·2차전지·제약바이오·소프트웨어가 뒤를 이었습니다. 월중 10/15 급락(-7.57%) 후 하순에는 반도체·제약바이오 중심으로 회복했습니다.',
    themeStats: [
      { name: '💾 반도체', days: 19, metric: '61.0조 · 19일', leadStocks: '삼성전자, SK하이닉스, 한미반도체 (74종목)' },
      { name: '🧩 전자부품 · 기판', days: 16, metric: '8.2조 · 16일', leadStocks: '삼성전기, 금호전기, 성호전자, 이수페타시스, 코리아써키트' },
      { name: '🔋 2차전지', days: 16, metric: '7.4조 · 16일', leadStocks: '삼성SDI, LG에너지솔루션, 에코프로, 에코프로비엠' },
      { name: '🧬 제약 · 바이오', days: 19, metric: '5.9조 · 19일', leadStocks: '한미약품, 로킷헬스케어, 메쥬' },
      { name: '💻 소프트웨어', days: 19, metric: '5.6조 · 19일', leadStocks: '보안·AI 소프트웨어 주요주' },
      { name: '🤖 AI로봇', days: 12, metric: '3.3조 · 12일', leadStocks: '로봇·자동화 주요주' },
      { name: '🏗️ 건설 · 건자재', days: 13, metric: '3.2조 · 13일', leadStocks: '삼성E&A, 삼표시멘트, 금호건설, 현대건설' }
    ]
  }
];

const WEEKS = [
  {
    id: '2026-12-W4',
    month: '2026-12',
    label: '12월 4주 (12/28~31)',
    kospiRange: '5,246.43 → 5,238.44 (-0.15%)',
    kosdaqRange: '737.23 → 761.80 (+3.33%)',
    summary: '12/28 -2.05%→12/29 +1.93%(5,238)·코스닥 +3.27%. 전력·원전·수소 1위(104/99↑), 제약·바이오 신규 초입(95/92↑), 제논 상한가·인터엑스 +26.8% IPO 합류.',
    themeStats: [
      { name: '💻 AI · 클라우드/SW', days: 2, leadStocks: '안랩, 제논, 인터엑스, 로보티즈, LG씨엔에스, 삼성에스디에스, 다비오' },
      { name: '🏦 밸류업 · 지주 · 은행', days: 2, leadStocks: 'LS에코에너지, 현대모비스, OCI홀딩스, 한화에어로스페이스, 한화시스템, 셀트리온, 삼성에피스홀딩스' },
      { name: '🔐 정보보안 · 양자보안', days: 2, leadStocks: '안랩, 엔키화이트햇, 지니언스, 엑스게이트, 한컴위드, 페스카로' },
      { name: '⚡ 전력·원전·수소·에너지', days: 2, leadStocks: 'LS에코에너지, 두산에너빌리티, 삼성SDI, 한화솔루션, 서진시스템, 데스틴파워, OCI홀딩스' },
      { name: '🧩 반도체 기판 · PCB · MLCC', days: 2, leadStocks: '삼성전기, LG이노텍, 비에이치, 심텍, 대덕전자, 이수페타시스' },
      { name: '📱 스마트폰 · 카메라부품', days: 1, leadStocks: '삼성전기, 삼성SDI, KH바텍, 서진시스템, LG이노텍, LG화학' },
      { name: '🔋 2차전지 · 전기차', days: 1, leadStocks: '삼성SDI, 현대차, 서진시스템, LG에너지솔루션, 에코프로' },
      { name: '🚗 자동차 · 부품·타이어', days: 1, leadStocks: '현대차, 현대모비스, 기아, 알멕, 삼현, 한라캐스트' },
      { name: '🤖 로봇 · 피지컬AI', days: 1, leadStocks: '로보티즈, KH바텍, 레인보우로보틱스, 클로봇, 삼현, 한라캐스트' },
      { name: '🧬 제약 · 바이오 🚨신규', days: 1, leadStocks: '스피어, 삼천당제약, 보로노이, 펩트론, 올릭스, 삼성바이오로직스' }
    ]
  },
  {
    id: '2026-12-W3',
    month: '2026-12',
    label: '12월 3주 (12/21~25)',
    kospiRange: '5,150.48 → 5,246.43 (+1.86%)',
    kosdaqRange: '746.92 → 737.23 (-1.30%)',
    summary: '12/21 +2.72%→12/22 -2.21%→12/23 +0.97%→12/24 +0.44%. 전력·원전·수소 신규 초입(LS에코 상한가), 우주항공·방산 3일차, 정보보안 후발 순환, IPO 제논 +185.6%.',
    themeStats: [
      { name: '💻 AI · 클라우드/SW', days: 4, leadStocks: '제논, 안랩, 인터엑스, 다비오, 삼성에스디에스, LG전자, LG씨엔에스, 두산에너빌리티, 한화에어로스페이스' },
      { name: '🏦 밸류업 · 지주 · 은행', days: 4, leadStocks: '현대차, 현대모비스, LG전자, SK스퀘어, LG이노텍, 한화에어로스페이스, 기아, 삼성에피스홀딩스, LIG디펜스앤에어로스페이스, 셀트리온, 고려아연, 포스코인터내셔널' },
      { name: '🔋 2차전지 · 전기차', days: 4, leadStocks: '현대차, 삼성전기, 현대모비스, LG전자, 삼성SDI, 기아, LG에너지솔루션' },
      { name: '🔐 정보보안 · 양자보안', days: 4, leadStocks: '엔키화이트햇, 지니언스, 이글루, 드림시큐리티, 엑스게이트, 페스카로, 윈스테크넷, 우리넷, 안랩, 한컴위드, 라온시큐어' },
      { name: '🤖 로봇 · 피지컬AI', days: 3, leadStocks: '현대차, 현대모비스, LG전자, 현대오토에버, 레인보우로보틱스, 기아, LG이노텍, 에이엘로봇, LIG디펜스앤에어로스페이스' },
      { name: '🚗 자동차 · 부품·타이어', days: 3, leadStocks: '현대차, 현대모비스, 기아, 삼미금속, LG이노텍, 서연이화, HL만도, 화신정공' },
      { name: '🚀 우주항공 · 방산', days: 2, leadStocks: '하나에어로, AP위성, LIG디펜스앤에어로스페이스, 한화에어로스페이스, 한국항공우주, 인텔리안테크, 삼현, RFHIC, 그린광학' },
      { name: '⚡ 전력·원전·수소·에너지', days: 2, leadStocks: 'LS에코에너지, 두산에너빌리티, 한텍, 데스틴파워, 한전기술, 강원에너지, 현대건설, 비에이치아이' },
      { name: '🧩 반도체 기판 · PCB · MLCC', days: 1, leadStocks: '삼성전기, 비에이치, 심텍, LG이노텍, 대덕전자, 티엘비' }
    ]
  },
  {
    id: '2026-12-W2',
    month: '2026-12',
    label: '12월 2주 (12/14~18)',
    kospiRange: '5,064.32 → 5,150.48 (+1.70%)',
    kosdaqRange: '707.88 → 746.92 (+5.52%)',
    summary: '주초 5,000선 공방 뒤 12/17 기관 매수(+8,374억)로 5,150선을 회복했습니다. 해킹 확산 속 정보보안 33종 전원 상승·후발주 순환, 신규주 다비오(+180%) 합류가 핵심이었습니다.',
    themeStats: [
      { name: '🔐 정보보안 · 양자보안', days: 5, leadStocks: '엔키화이트햇, 안랩, 다우데이타, 지니언스, 윈스테크넷, 라온시큐어, 우리넷' },
      { name: '🔋 2차전지 · 전기차', days: 5, leadStocks: '삼성전기, 삼성SDI, 이수스페셜티케미컬, 현대모비스, 현대차, LG에너지솔루션' },
      { name: '🧩 반도체 기판 (PCB)', days: 4, leadStocks: '삼성전기, 심텍, LG이노텍, 대덕전자, 티엘비' },
      { name: '💻 AI · 클라우드/SW', days: 3, leadStocks: '안랩, 다비오, 삼성에스디에스, LG씨엔에스, 매드업, 노타' },
      { name: '🤖 로봇 · 피지컬AI', days: 3, leadStocks: '현대모비스, 한국피아이엠, 빅웨이브로보틱스, 레인보우로보틱스, 에이엘로봇, 삼현' },
      { name: '🏦 밸류업 · 지주 · 은행', days: 3, leadStocks: '현대모비스, SK스퀘어, 현대차, LG전자, KB금융, 하나금융지주, 다우데이타' },
      { name: '💳 핀테크 · 스테이블코인', days: 3, leadStocks: 'LG씨엔에스, 코나아이, 쿠콘, NAVER, 한국정보통신, 웹케시' },
      { name: '🏦 은행 · 금융지주', days: 1, leadStocks: '하나금융지주, KB금융, 신한지주, 우리금융지주' },
      { name: '🧬 제약 · 바이오', days: 1, leadStocks: '셀트리온, 알테오젠, 지투지바이오, 넥스아이, 에이비엘바이오, 삼성바이오로직스' },
      { name: '🖥️ 온디바이스 AI', days: 1, leadStocks: '에이디테크놀로지, 가온칩스, HPSP' }
    ]
  },
  {
    id: '2026-12-W1',
    month: '2026-12',
    label: '12월 1주 (12/07~11)',
    kospiRange: '5,223.94 → 5,064.32 (-3.06%)',
    kosdaqRange: '707.27 → 707.88 (+0.09%)',
    summary: '목요일(12/10)까지 FOMC를 소화하며 반등했으나, 금요일(12/11) 미 엔스케일 AI 데이터센터 자금난 여파로 외국인 -2.69조 투매가 나오며 매도 사이드카가 발동했습니다. 주간 주도 축은 정보보안(5일 연속 등장)·로봇·2차전지 순환매였습니다.',
    themeStats: [
      { name: '🔐 정보보안 · 양자보안', days: 5, leadStocks: '지니언스, 아톤, 안랩, 엔키화이트햇, 한국정보인증' },
      { name: '🤖 로봇 · 휴머노이드', days: 3, leadStocks: '에이엘로봇, 한국피아이엠, 로보티즈, 레인보우로보틱스' },
      { name: '🔋 2차전지 · 소재', days: 2, leadStocks: '삼성SDI, LG에너지솔루션, 포스코퓨처엠' },
      { name: '💾 AI 반도체 · 메모리', days: 2, leadStocks: '삼성전자, SK하이닉스' }
    ]
  },
  {
    id: '2026-11-W5',
    month: '2026-12',
    label: '11월 5주 (11/30~12/04)',
    kospiRange: '5,221.17 → 5,241.55 (+0.39%)',
    kosdaqRange: '736.55 → 711.39 (-3.42%)',
    summary: '11/30 외국인 +2.89조 매수로 5,500선까지 올랐으나 12/04 오픈AI 쇼크(-5.01%)로 방어모드로 전환했습니다. 정보보안(엑스게이트 상한가)·로봇·전력기기(BAAJA 법안·구글 협의)가 주도했습니다.',
    themeStats: [
      { name: '🔐 정보보안 · 양자보안', days: 5, leadStocks: '엑스게이트, 안랩, 지니언스, 아이씨티케이' },
      { name: '🤖 로봇 · 휴머노이드', days: 5, leadStocks: '레인보우로보틱스, 로보티즈, 삼현, 클로봇' },
      { name: '⚡ 전력기기 · 전선', days: 4, leadStocks: 'LS ELECTRIC, 대원전선, 가온전선, 효성중공업' },
      { name: '🧩 반도체 기판 · 소부장', days: 3, leadStocks: '삼성전기, 심텍, 주성엔지니어링' },
      { name: '🔥 연료전지 · SOFC', days: 2, leadStocks: '비나텍, 두산퓨얼셀' }
    ]
  },
  {
    id: '2026-11-W4',
    month: '2026-11',
    label: '11월 4주 (11/23~27)',
    kospiRange: '4,708.54 → 4,915.68 (+4.40%)',
    kosdaqRange: '635.45 → 708.99 (+11.57%)',
    summary: '엔비디아 젠슨 황 복귀(+6.32%)와 증안펀드 기대(+4.34%), 미 반도체 급락(-6.16%)으로 사이드카가 세 차례 발동한 변동성 주간입니다. 로봇·지주(한진칼)·정보보안·K뷰티가 강세였습니다.',
    themeStats: [
      { name: '🤖 로봇 · 휴머노이드', days: 5, leadStocks: '휴림로봇, 레인보우로보틱스, 로보티즈, 빅웨이브로보틱스' },
      { name: '🏛️ 지주 · 지배구조', days: 5, leadStocks: '한진칼, 한진칼우' },
      { name: '🔐 정보보안 · 양자보안', days: 4, leadStocks: '안랩, 지니언스, 라온시큐어, 파수AI' },
      { name: '💄 K뷰티 · 화장품', days: 3, leadStocks: '에이피알, 코스맥스, 마녀공장' },
      { name: '🧩 반도체 기판 · 소부장', days: 2, leadStocks: '삼성전기, 심텍, SFA반도체' }
    ]
  },
  {
    id: '2026-11-W3',
    month: '2026-11',
    label: '11월 3주 (11/16~20)',
    kospiRange: '주간 기록 (KOSTOCK 기준)',
    kosdaqRange: '전자부품·반도체·AI로봇 순환매',
    summary: '전자부품(11/16)·반도체(11/17, 19)·AI로봇(11/18)·운송물류(11/20)가 번갈아 주도했습니다. 11/19에는 화장품(본느·삐아)도 +16.8% 급등했습니다.',
    themeStats: [
      { name: '💾 반도체 · 소부장', days: 3, leadStocks: '삼성전자, SK하이닉스, 반도체 장비' },
      { name: '🧩 전자부품 · 기판', days: 2, leadStocks: '삼성전기, 이수페타시스, 덕산하이메탈' },
      { name: '🤖 AI로봇', days: 2, leadStocks: '로봇 자동화 관련주' },
      { name: '🚢 운송 · 물류', days: 1, leadStocks: '해운·물류 주요주' }
    ]
  },
  {
    id: '2026-11-W2',
    month: '2026-11',
    label: '11월 2주 (11/09~13)',
    kospiRange: '주간 기록 (KOSTOCK 기준)',
    kosdaqRange: '11/11 반도체 기판·HBM 월중 최고 강세',
    summary: '11/11 코어위브·앤트로픽 훈풍으로 SK하이닉스(4.3조)·삼성전자(3.29조)와 반도체 기판(코리아써키트 +25.6%, 이수페타시스 +19.4%, 심텍 +14.1%)이 월중 최대 강세를 보였습니다.',
    themeStats: [
      { name: '💾 반도체 · HBM · 장비', days: 4, leadStocks: 'SK하이닉스, 삼성전자, 주성엔지니어링, 디아이, 테크윙' },
      { name: '🧩 반도체 기판 (SOCAMM/PCB)', days: 3, leadStocks: '코리아써키트, 심텍, 이수페타시스, 대덕전자' },
      { name: '🧬 제약 · 바이오', days: 2, leadStocks: '한미약품 등 바이오' },
      { name: '💻 소프트웨어 · 보안', days: 2, leadStocks: '안랩 등 소프트웨어' }
    ]
  },
  {
    id: '2026-11-W1',
    month: '2026-11',
    label: '11월 1주 (11/02~06)',
    kospiRange: '11/02 코스피 5,859.08 (+2.24%)',
    kosdaqRange: '기관 1.2조 매수 · 반도체·조선·전력 반등',
    summary: '인텔 쇼크를 딛고 기관 매수세로 반등한 첫 주입니다. 반도체·소프트웨어·2차전지·제약바이오·운송물류가 하루씩 순환하며 시장을 받쳤습니다.',
    themeStats: [
      { name: '💾 반도체 · 전력기기', days: 2, leadStocks: 'SK하이닉스, 삼성전자, LS일렉트릭, 효성중공업' },
      { name: '💻 소프트웨어', days: 1, leadStocks: '소프트웨어 주요주' },
      { name: '🔋 2차전지', days: 1, leadStocks: '2차전지 주요주' },
      { name: '🧬 제약 · 바이오', days: 1, leadStocks: '바이오 주요주' },
      { name: '🚢 운송 · 조선', days: 2, leadStocks: '조선·해운·항공' }
    ]
  },
  {
    id: '2026-10-W5',
    month: '2026-10',
    label: '10월 5주 (10/26~30)',
    kospiRange: '10/29 코스피 5,937.66 (-1.24%)',
    kosdaqRange: '10/28 135종목 (10월 최다 활발일)',
    summary: '반도체(10/27~28)에 135종목이 몰리며 10월 중 가장 활발한 장세를 보였고, 제약·바이오(10/26, 29)와 소프트웨어(10/30)가 뒤를 이었습니다.',
    themeStats: [
      { name: '💾 반도체', days: 3, leadStocks: '삼성전자, SK하이닉스' },
      { name: '🧬 제약 · 바이오', days: 2, leadStocks: '로킷헬스케어, 메쥬, 한미약품' },
      { name: '💻 소프트웨어', days: 1, leadStocks: '소프트웨어 주요주' }
    ]
  },
  {
    id: '2026-10-W4',
    month: '2026-10',
    label: '10월 4주 (10/19~23)',
    kospiRange: '주간 기록 (KOSTOCK 기준)',
    kosdaqRange: '2차전지·반도체·전자부품 순환',
    summary: '주초 2차전지(83종목) 강세 이후 제약바이오·반도체(87종목)·소프트웨어·전자부품이 고르게 움직였습니다.',
    themeStats: [
      { name: '🔋 2차전지', days: 1, leadStocks: 'LG에너지솔루션, 삼성SDI, 에코프로' },
      { name: '💾 반도체', days: 1, leadStocks: '반도체 주요주' },
      { name: '🧩 전자부품', days: 1, leadStocks: '삼성전기, 이수페타시스' },
      { name: '🧬 제약 · 바이오', days: 1, leadStocks: '바이오 주요주' },
      { name: '💻 소프트웨어', days: 1, leadStocks: '소프트웨어 주요주' }
    ]
  },
  {
    id: '2026-10-W3',
    month: '2026-10',
    label: '10월 3주 (10/12~16)',
    kospiRange: '10/15 코스피 5,554.22 (-7.57%)',
    kosdaqRange: '급락일 바이오·유통 방어 후 10/16 반도체 반등',
    summary: '10/15 급락(-7.57%) 당시 제약·바이오와 유통·소비재가 버틴 뒤, 금요일(10/16) 반도체 111종목이 급반등하며 거래대금을 끌어올렸습니다.',
    themeStats: [
      { name: '🧬 제약 · 바이오', days: 2, leadStocks: '제약·바이오 주요주' },
      { name: '💾 반도체', days: 1, leadStocks: '반도체 111종목 반등' },
      { name: '🏗️ 건설 · 건자재', days: 1, leadStocks: '삼성E&A, 현대건설' },
      { name: '🚢 운송 · 물류', days: 1, leadStocks: '팬오션, HMM' }
    ]
  },
  {
    id: '2026-10-W2',
    month: '2026-10',
    label: '10월 2주 (10/06~08)',
    kospiRange: '한글날(10/09) 휴장 · 3거래일',
    kosdaqRange: '소프트웨어 · 제약바이오 · 2차전지',
    summary: '연휴 사이 3거래일 동안 소프트웨어(95종목)·제약바이오·2차전지가 하루씩 주도 테마를 맡았습니다.',
    themeStats: [
      { name: '💻 소프트웨어', days: 1, leadStocks: '소프트웨어 95종목' },
      { name: '🧬 제약 · 바이오', days: 1, leadStocks: '바이오 주요주' },
      { name: '🔋 2차전지', days: 1, leadStocks: '2차전지 주요주' }
    ]
  },
  {
    id: '2026-10-W1',
    month: '2026-10',
    label: '10월 1주 (10/01~02)',
    kospiRange: '개천절 연휴 전 2거래일',
    kosdaqRange: '반도체 · 통신장비',
    summary: '10월 첫 두 거래일은 반도체(105종목)와 통신장비(76종목)에 자금이 집중됐습니다.',
    themeStats: [
      { name: '💾 반도체', days: 1, leadStocks: '반도체 105종목' },
      { name: '📡 통신장비', days: 1, leadStocks: '통신장비 76종목' }
    ]
  }
];

const DAILY_DATA = [
  // === 2026-12 (12/29~) ===
  {
    date: '2026-12-29', month: '2026-12', week: '2026-12-W4', label: '12/29(화)',
    kospi: '5,238.44', kospiPct: 1.93, kosdaq: '761.80', kosdaqPct: 3.27,
    supply: '개인 +5,249억 · 외인 -4,151억 · 기관 -918억 (네이버 잠정)',
    note: '※ 삼전·하이닉스 제외(15:54 마감). 🚨 제약·바이오 신규 초입 95/92↑(스피어·삼천당제약·펩트론). 전력·원전·수소 1위(104/99↑, 한화솔루션·서진시스템 순환), 제논 상한가·인터엑스 IPO 합류.',
    themes: [
      {
        rank: '1위', name: '⚡ 전력·원전·수소·에너지', vol: '3조 1,434억',
        stocks: [
          { name: '삼성SDI', vol: '5,040억', chg: '+11.89%', dir: 'up' },
          { name: 'LS에코에너지', vol: '3,566억', chg: '+4.38%', dir: 'up' },
          { name: '한화솔루션', vol: '2,919억', chg: '+19.82%', dir: 'up' },
          { name: '서진시스템', vol: '2,346억', chg: '+29.94%', dir: 'up' },
          { name: '데스틴파워', vol: '2,162억', chg: '+23.89%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🏦 밸류업 · 지주 · 은행', vol: '2조 9,921억',
        stocks: [
          { name: 'LS에코에너지', vol: '3,566억', chg: '+4.38%', dir: 'up' },
          { name: '현대모비스', vol: '1,874억', chg: '+2.77%', dir: 'up' },
          { name: 'OCI홀딩스', vol: '1,552억', chg: '+17.82%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,353억', chg: '+5.71%', dir: 'up' },
          { name: '한화시스템', vol: '1,242억', chg: '+13.12%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '💻 AI · 클라우드 · SW', vol: '2조 6,131억',
        stocks: [
          { name: '제논', vol: '5,918억', chg: '+29.97%', dir: 'up' },
          { name: '인터엑스', vol: '2,781억', chg: '+26.80%', dir: 'up' },
          { name: '두산에너빌리티', vol: '1,981억', chg: '+4.88%', dir: 'up' },
          { name: '다비오', vol: '1,452억', chg: '+11.66%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,353억', chg: '+5.71%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '📱 스마트폰·카메라부품', vol: '1조 9,713억',
        stocks: [
          { name: '삼성전기', vol: '6,672억', chg: '+0.44%', dir: 'up' },
          { name: '삼성SDI', vol: '5,040억', chg: '+11.89%', dir: 'up' },
          { name: 'KH바텍', vol: '2,553억', chg: '+10.78%', dir: 'up' },
          { name: '서진시스템', vol: '2,346억', chg: '+29.94%', dir: 'up' },
          { name: 'LG이노텍', vol: '899억', chg: '+3.31%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🔋 2차전지 · 전기차', vol: '1조 9,176억',
        stocks: [
          { name: '삼성SDI', vol: '5,040억', chg: '+11.89%', dir: 'up' },
          { name: '현대차', vol: '4,406억', chg: '+2.25%', dir: 'up' },
          { name: '서진시스템', vol: '2,346억', chg: '+29.94%', dir: 'up' },
          { name: 'LG에너지솔루션', vol: '836억', chg: '+3.65%', dir: 'up' },
          { name: '에코프로', vol: '751억', chg: '+7.60%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🔐 정보보안 · 양자보안', vol: '1조 3,660억',
        stocks: [
          { name: '엔키화이트햇', vol: '7,288억', chg: '+4.09%', dir: 'up' },
          { name: '엑스게이트', vol: '1,663억', chg: '+2.07%', dir: 'up' },
          { name: '지니언스', vol: '1,111억', chg: '-0.13%', dir: 'down' },
          { name: '드림시큐리티', vol: '758억', chg: '-2.87%', dir: 'down' },
          { name: '페스카로', vol: '538억', chg: '+0.08%', dir: 'up' }
        ]
      },
      {
        rank: '7위', name: '🧩 반도체 기판 · PCB · MLCC', vol: '1조 2,089억',
        stocks: [
          { name: '삼성전기', vol: '6,672억', chg: '+0.44%', dir: 'up' },
          { name: 'LG이노텍', vol: '899억', chg: '+3.31%', dir: 'up' },
          { name: '심텍', vol: '581억', chg: '+1.93%', dir: 'up' },
          { name: '대주전자재료', vol: '510억', chg: '+8.59%', dir: 'up' },
          { name: '대덕전자', vol: '406억', chg: '+4.00%', dir: 'up' }
        ]
      },
      {
        rank: '10위', name: '🧬 제약 · 바이오 🚨신규', vol: '9,984억',
        stocks: [
          { name: '스피어', vol: '1,273억', chg: '+22.07%', dir: 'up' },
          { name: '삼천당제약', vol: '972억', chg: '+20.29%', dir: 'up' },
          { name: '삼성바이오로직스', vol: '784억', chg: '+0.20%', dir: 'up' },
          { name: '보로노이', vol: '766억', chg: '+11.40%', dir: 'up' },
          { name: '올릭스', vol: '733억', chg: '+5.81%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/28) ===
  {
    date: '2026-12-28', month: '2026-12', week: '2026-12-W4', label: '12/28(월)',
    kospi: '5,139.09', kospiPct: -2.05, kosdaq: '737.70', kosdaqPct: 0.06,
    supply: '기관 +1조 7,013억 · 외인 +5,503억 · 개인 -2조 1,802억 (네이버 잠정)',
    note: '※ 삼전·하이닉스 제외(15:58 마감). 안랩 +14.5%(5,033억) 대장 교체 AI·SW 1위. 밸류업 67/77↑·제약·바이오 83/89↑ 군집, 로봇 KH바텍 +15.1% 순환. 신규주 제논 상한가.',
    themes: [
      {
        rank: '1위', name: '💻 AI · 클라우드 · SW', vol: '2조 2,165억',
        stocks: [
          { name: '안랩', vol: '5,033억', chg: '+14.53%', dir: 'up' },
          { name: '로보티즈', vol: '2,790억', chg: '+7.91%', dir: 'up' },
          { name: '제논', vol: '2,365억', chg: '+29.98%', dir: 'up' },
          { name: 'LG씨엔에스', vol: '2,151억', chg: '+1.24%', dir: 'up' },
          { name: '삼성에스디에스', vol: '1,932억', chg: '-0.82%', dir: 'down' }
        ]
      },
      {
        rank: '2위', name: '🏦 밸류업 · 지주 · 은행', vol: '1조 8,844억',
        stocks: [
          { name: 'LS에코에너지', vol: '4,210억', chg: '+21.78%', dir: 'up' },
          { name: '셀트리온', vol: '2,506억', chg: '+4.72%', dir: 'up' },
          { name: '삼성에피스홀딩스', vol: '1,530억', chg: '+9.11%', dir: 'up' },
          { name: 'OCI홀딩스', vol: '930억', chg: '+8.23%', dir: 'up' },
          { name: 'KB금융', vol: '829억', chg: '+0.00%', dir: '' }
        ]
      },
      {
        rank: '3위', name: '🔐 정보보안 · 양자보안', vol: '1조 7,278억',
        stocks: [
          { name: '안랩', vol: '5,033억', chg: '+14.53%', dir: 'up' },
          { name: '엔키화이트햇', vol: '4,753억', chg: '+4.26%', dir: 'up' },
          { name: '지니언스', vol: '1,124억', chg: '+3.47%', dir: 'up' },
          { name: '한컴위드', vol: '880억', chg: '+6.65%', dir: 'up' },
          { name: '페스카로', vol: '858억', chg: '+23.33%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '⚡ 전력·원전·수소·에너지', vol: '1조 7,105억',
        stocks: [
          { name: 'LS에코에너지', vol: '4,210억', chg: '+21.78%', dir: 'up' },
          { name: '두산에너빌리티', vol: '1,712억', chg: '-2.91%', dir: 'down' },
          { name: 'OCI홀딩스', vol: '930억', chg: '+8.23%', dir: 'up' },
          { name: 'LG에너지솔루션', vol: '704억', chg: '+1.03%', dir: 'up' },
          { name: 'POSCO홀딩스', vol: '638억', chg: '-0.36%', dir: 'down' }
        ]
      },
      {
        rank: '5위', name: '🧩 반도체 기판 · PCB · MLCC', vol: '1조 2,138억',
        stocks: [
          { name: '삼성전기', vol: '6,100억', chg: '-2.45%', dir: 'down' },
          { name: '비에이치', vol: '1,063억', chg: '+1.51%', dir: 'up' },
          { name: 'LG이노텍', vol: '979억', chg: '-5.96%', dir: 'down' },
          { name: '심텍', vol: '643억', chg: '-2.57%', dir: 'down' },
          { name: '대덕전자', vol: '428억', chg: '-2.64%', dir: 'down' }
        ]
      },
      {
        rank: '6위', name: '🚗 자동차 · 부품 · 타이어', vol: '1조 1,558억',
        stocks: [
          { name: '현대차', vol: '4,951억', chg: '-4.75%', dir: 'down' },
          { name: '현대모비스', vol: '2,068억', chg: '-2.17%', dir: 'down' },
          { name: '삼현', vol: '1,115억', chg: '+2.57%', dir: 'up' },
          { name: '한라캐스트', vol: '860억', chg: '+3.19%', dir: 'up' },
          { name: '기아', vol: '681억', chg: '-2.33%', dir: 'down' }
        ]
      },
      {
        rank: '7위', name: '🤖 로봇 · 피지컬AI', vol: '1조 1,187억',
        stocks: [
          { name: '로보티즈', vol: '2,790억', chg: '+7.91%', dir: 'up' },
          { name: 'KH바텍', vol: '1,715억', chg: '+15.12%', dir: 'up' },
          { name: '레인보우로보틱스', vol: '1,380억', chg: '+0.56%', dir: 'up' },
          { name: '삼현', vol: '1,115억', chg: '+2.57%', dir: 'up' },
          { name: '한라캐스트', vol: '860억', chg: '+3.19%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/24) ===
  {
    date: '2026-12-24', month: '2026-12', week: '2026-12-W3', label: '12/24(목)',
    kospi: '5,246.43', kospiPct: 0.44, kosdaq: '737.23', kosdaqPct: -0.45,
    supply: '기관 +1조 5,424억 · 외인 -4,075억 · 개인 -1조 1,798억 (네이버 잠정)',
    note: '※ 삼전·하이닉스 제외(15:52 마감). 신규주 제논 +185.6%(1조 5,102억)로 AI·SW 1위(제외 2조 2,286억). 전력 2일차 차익·정보보안 후발(지니언스 +14.0%)·밸류업 63/66↑.',
    themes: [
      {
        rank: '1위', name: '💻 AI · 클라우드 · SW', vol: '3조 7,389억',
        stocks: [
          { name: '제논', vol: '15,102억', chg: '+185.63%', dir: 'up' },
          { name: '안랩', vol: '3,832억', chg: '+0.85%', dir: 'up' },
          { name: '삼성에스디에스', vol: '3,316억', chg: '+5.52%', dir: 'up' },
          { name: 'LG전자', vol: '2,711억', chg: '+5.52%', dir: 'up' },
          { name: 'LG씨엔에스', vol: '2,652억', chg: '+7.05%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '⚡ 전력·원전·수소·에너지', vol: '2조 8,349억',
        stocks: [
          { name: '두산에너빌리티', vol: '2,800억', chg: '-1.79%', dir: 'down' },
          { name: '데스틴파워', vol: '1,498억', chg: '-0.35%', dir: 'down' },
          { name: 'LS에코에너지', vol: '1,238억', chg: '-12.45%', dir: 'down' },
          { name: '한전기술', vol: '564억', chg: '-1.90%', dir: 'down' },
          { name: '한텍', vol: '535억', chg: '+12.95%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🏦 밸류업 · 지주 · 은행', vol: '2조 6,959억',
        stocks: [
          { name: '현대차', vol: '7,649억', chg: '+3.16%', dir: 'up' },
          { name: 'LG전자', vol: '2,711억', chg: '+5.52%', dir: 'up' },
          { name: 'SK스퀘어', vol: '2,586억', chg: '+2.88%', dir: 'up' },
          { name: '현대모비스', vol: '2,432억', chg: '+3.60%', dir: 'up' },
          { name: 'LG이노텍', vol: '1,396억', chg: '+7.42%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '🤖 로봇 · 피지컬AI', vol: '2조 2,047억',
        stocks: [
          { name: '현대차', vol: '7,649억', chg: '+3.16%', dir: 'up' },
          { name: 'LG전자', vol: '2,711억', chg: '+5.52%', dir: 'up' },
          { name: '현대모비스', vol: '2,432억', chg: '+3.60%', dir: 'up' },
          { name: '현대오토에버', vol: '2,124억', chg: '+9.17%', dir: 'up' },
          { name: '레인보우로보틱스', vol: '1,126억', chg: '+2.10%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🔋 2차전지 · 전기차', vol: '2조 771억',
        stocks: [
          { name: '현대차', vol: '7,649억', chg: '+3.16%', dir: 'up' },
          { name: 'LG전자', vol: '2,711억', chg: '+5.52%', dir: 'up' },
          { name: '현대모비스', vol: '2,432억', chg: '+3.60%', dir: 'up' },
          { name: '삼성SDI', vol: '2,309억', chg: '-0.93%', dir: 'down' },
          { name: '기아', vol: '1,287억', chg: '+1.46%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🚗 자동차 · 부품 · 타이어', vol: '1조 5,775억',
        stocks: [
          { name: '현대차', vol: '7,649억', chg: '+3.16%', dir: 'up' },
          { name: '현대모비스', vol: '2,432억', chg: '+3.60%', dir: 'up' },
          { name: 'LG이노텍', vol: '1,396억', chg: '+7.42%', dir: 'up' },
          { name: '기아', vol: '1,287억', chg: '+1.46%', dir: 'up' },
          { name: '화신정공', vol: '1,011억', chg: '+11.25%', dir: 'up' }
        ]
      },
      {
        rank: '7위', name: '🔐 정보보안 · 양자보안', vol: '1조 3,385억',
        stocks: [
          { name: '엔키화이트햇', vol: '7,447억', chg: '+4.34%', dir: 'up' },
          { name: '지니언스', vol: '1,884억', chg: '+13.98%', dir: 'up' },
          { name: '라온시큐어', vol: '612억', chg: '+0.89%', dir: 'up' },
          { name: '드림시큐리티', vol: '423억', chg: '-1.07%', dir: 'down' },
          { name: '이글루', vol: '413억', chg: '+12.04%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/23) ===
  {
    date: '2026-12-23', month: '2026-12', week: '2026-12-W3', label: '12/23(수)',
    kospi: '5,223.44', kospiPct: 0.97, kosdaq: '740.53', kosdaqPct: -0.5,
    supply: '기관 +9,573억 · 외인 -27억 (14일 연속) · 개인 -9,819억 (네이버 잠정)',
    note: '※ 삼전·하이닉스 제외(15:55 마감). 🚨 전력·원전·수소·에너지 신규 초입(117종 중 99↑): LS에코에너지 상한가·한전기술 +10.2%·강원에너지 +13.8% 후발 순환, 엠디에스코리아 +27.8%.',
    themes: [
      {
        rank: '1위', name: '⚡ 전력·원전·수소·에너지 🚨신규', vol: '2조 8,705억',
        stocks: [
          { name: '두산에너빌리티', vol: '5,997억', chg: '+7.71%', dir: 'up' },
          { name: 'LS에코에너지', vol: '2,076억', chg: '+29.80%', dir: 'up' },
          { name: '현대건설', vol: '1,172억', chg: '+8.55%', dir: 'up' },
          { name: '한전기술', vol: '902억', chg: '+10.24%', dir: 'up' },
          { name: '강원에너지', vol: '534억', chg: '+13.78%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '💻 AI · 클라우드 · SW', vol: '2조 7,619억',
        stocks: [
          { name: '안랩', vol: '5,510억', chg: '+3.65%', dir: 'up' },
          { name: '다비오', vol: '2,429억', chg: '+5.35%', dir: 'up' },
          { name: '인터엑스', vol: '2,107억', chg: '+29.91%', dir: 'up' },
          { name: '삼성에스디에스', vol: '1,758억', chg: '-1.02%', dir: 'down' },
          { name: '한화에어로스페이스', vol: '1,283억', chg: '+2.20%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🔐 정보보안 · 양자보안', vol: '1조 9,082억',
        stocks: [
          { name: '엔키화이트햇', vol: '8,559억', chg: '+13.23%', dir: 'up' },
          { name: '안랩', vol: '5,510억', chg: '+3.65%', dir: 'up' },
          { name: '한컴위드', vol: '1,431억', chg: '-2.35%', dir: 'down' },
          { name: '지니언스', vol: '770억', chg: '+5.11%', dir: 'up' },
          { name: '라온시큐어', vol: '695억', chg: '+11.29%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '🔋 2차전지 · 전기차', vol: '1조 7,221억',
        stocks: [
          { name: '현대차', vol: '5,426억', chg: '+0.16%', dir: 'up' },
          { name: '삼성SDI', vol: '3,329억', chg: '-2.15%', dir: 'down' },
          { name: '기아', vol: '1,372억', chg: '+2.71%', dir: 'up' },
          { name: '고려아연', vol: '1,096억', chg: '+9.18%', dir: 'up' },
          { name: 'LG에너지솔루션', vol: '823억', chg: '-0.29%', dir: 'down' }
        ]
      },
      {
        rank: '5위', name: '🚀 우주항공 · 방산', vol: '1조 6,576억',
        stocks: [
          { name: 'AP위성', vol: '1,393억', chg: '+3.92%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,283억', chg: '+2.20%', dir: 'up' },
          { name: '하나에어로', vol: '817억', chg: '-5.98%', dir: 'down' },
          { name: '한국항공우주', vol: '632억', chg: '+2.72%', dir: 'up' },
          { name: 'LIG디펜스앤에어로스페이스', vol: '454억', chg: '+1.63%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🏦 밸류업 · 지주 · 은행', vol: '1조 6,200억',
        stocks: [
          { name: 'LS에코에너지', vol: '2,076억', chg: '+29.80%', dir: 'up' },
          { name: '기아', vol: '1,372억', chg: '+2.71%', dir: 'up' },
          { name: '현대건설', vol: '1,172억', chg: '+8.55%', dir: 'up' },
          { name: '고려아연', vol: '1,096억', chg: '+9.18%', dir: 'up' },
          { name: '포스코인터내셔널', vol: '1,053억', chg: '+11.07%', dir: 'up' }
        ]
      },
      {
        rank: '7위', name: '🧩 반도체 기판 · PCB · MLCC', vol: '1조 2,058억',
        stocks: [
          { name: '삼성전기', vol: '6,975억', chg: '-1.48%', dir: 'down' },
          { name: '심텍', vol: '823억', chg: '-3.81%', dir: 'down' },
          { name: 'LG이노텍', vol: '823억', chg: '+2.23%', dir: 'up' },
          { name: '대덕전자', vol: '539억', chg: '-0.75%', dir: 'down' },
          { name: '티엘비', vol: '492억', chg: '-2.98%', dir: 'down' }
        ]
      }
    ]
  },
  // === 2026-12 (12/22) ===
  {
    date: '2026-12-22', month: '2026-12', week: '2026-12-W3', label: '12/22(화)',
    kospi: '5,173.41', kospiPct: -2.21, kosdaq: '744.27', kosdaqPct: -1.97,
    supply: '외인 -1조 1,318억 (13일 연속) · 기관 +59억 · 개인 +1조 47억',
    note: '※ 삼성전자·SK하이닉스·삼성전자우 제외 순수 테마(15:54 마감). 🚨 우주항공·방산 신규 초입(AP위성 상한가·하나에어로 +23.6%·인텔리안테크 +10.1%). 정보보안 대장 복귀(한컴위드 +25.9% 가세), 신규주 데스틴파워(+44.5%) 합류.',
    themes: [
      {
        rank: '1위', name: '🔋 2차전지 · 전기차', vol: '2조 4,144억',
        stocks: [
          { name: '현대차', vol: '9,365억', chg: '+0.64%', dir: 'up' },
          { name: '삼성SDI', vol: '4,550억', chg: '-6.17%', dir: 'down' },
          { name: '현대모비스', vol: '2,685억', chg: '+0.78%', dir: 'up' },
          { name: '기아', vol: '1,653억', chg: '+3.68%', dir: 'up' },
          { name: 'LG에너지솔루션', vol: '588억', chg: '-0.43%', dir: 'down' }
        ]
      },
      {
        rank: '2위', name: '💻 AI · 클라우드 · SW', vol: '1조 9,140억',
        stocks: [
          { name: '안랩', vol: '5,277억', chg: '+3.79%', dir: 'up' },
          { name: '두산에너빌리티', vol: '2,324억', chg: '+0.00%', dir: '' },
          { name: '삼성에스디에스', vol: '2,231억', chg: '+1.03%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,382억', chg: '+3.86%', dir: 'up' },
          { name: 'LG전자', vol: '1,316억', chg: '-0.59%', dir: 'down' }
        ]
      },
      {
        rank: '3위', name: '🤖 로봇 · 피지컬AI', vol: '1조 9,026억',
        stocks: [
          { name: '현대차', vol: '9,365억', chg: '+0.64%', dir: 'up' },
          { name: '현대모비스', vol: '2,685억', chg: '+0.78%', dir: 'up' },
          { name: '기아', vol: '1,653억', chg: '+3.68%', dir: 'up' },
          { name: 'LIG디펜스앤에어로스페이스', vol: '1,390억', chg: '+2.75%', dir: 'up' },
          { name: 'LG전자', vol: '1,316억', chg: '-0.59%', dir: 'down' }
        ]
      },
      {
        rank: '4위', name: '🔐 정보보안 · 양자보안', vol: '1조 8,210억',
        stocks: [
          { name: '엔키화이트햇', vol: '5,430억', chg: '+4.79%', dir: 'up' },
          { name: '안랩', vol: '5,277억', chg: '+3.79%', dir: 'up' },
          { name: '한컴위드', vol: '2,499억', chg: '+25.86%', dir: 'up' },
          { name: '엑스게이트', vol: '956억', chg: '+3.19%', dir: 'up' },
          { name: '드림시큐리티', vol: '616억', chg: '-0.65%', dir: 'down' }
        ]
      },
      {
        rank: '5위', name: '🏦 밸류업 · 지주 · 은행', vol: '1조 6,337억',
        stocks: [
          { name: '기아', vol: '1,653억', chg: '+3.68%', dir: 'up' },
          { name: '삼성에피스홀딩스', vol: '1,607억', chg: '+14.16%', dir: 'up' },
          { name: 'LIG디펜스앤에어로스페이스', vol: '1,390억', chg: '+2.75%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,382억', chg: '+3.86%', dir: 'up' },
          { name: '셀트리온', vol: '1,305억', chg: '+2.89%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🚗 자동차 · 부품 · 타이어', vol: '1조 5,426억',
        stocks: [
          { name: '현대차', vol: '9,365억', chg: '+0.64%', dir: 'up' },
          { name: '현대모비스', vol: '2,685억', chg: '+0.78%', dir: 'up' },
          { name: '기아', vol: '1,653억', chg: '+3.68%', dir: 'up' },
          { name: '서연이화', vol: '443억', chg: '+6.85%', dir: 'up' },
          { name: 'HL만도', vol: '367억', chg: '+2.60%', dir: 'up' }
        ]
      },
      {
        rank: '7위', name: '🚀 우주항공 · 방산 🚨신규', vol: '1조 5,284억',
        stocks: [
          { name: '하나에어로', vol: '1,774억', chg: '+23.58%', dir: 'up' },
          { name: 'AP위성', vol: '1,417억', chg: '+29.97%', dir: 'up' },
          { name: 'LIG디펜스앤에어로스페이스', vol: '1,390억', chg: '+2.75%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,382억', chg: '+3.86%', dir: 'up' },
          { name: '한국항공우주', vol: '971억', chg: '+6.93%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/21) ===
  {
    date: '2026-12-21', month: '2026-12', week: '2026-12-W3', label: '12/21(월)',
    kospi: '5,290.34', kospiPct: 2.72, kosdaq: '759.19', kosdaqPct: 1.64,
    supply: '외인 -4,239억 (12일 연속) · 기관 +1조 2,982억 · 개인 -9,057억',
    note: '※ 삼성전자·SK하이닉스 제외 순수 테마(15:54 마감). 현대차 CES 로봇 기대로 로봇·자동차 급등(현대차 +15.2%), 정보보안 후발주 순환, 신규주 인터엑스(+58.5%) 합류.',
    themes: [
      {
        rank: '1위', name: '💻 AI · 클라우드 · SW', vol: '4조 9,362억',
        stocks: [
          { name: '안랩', vol: '11,454억', chg: '+1.54%', dir: 'up' },
          { name: '인터엑스', vol: '8,768억', chg: '+58.50%', dir: 'up' },
          { name: '삼성에스디에스', vol: '5,612억', chg: '+1.93%', dir: 'up' },
          { name: 'LG전자', vol: '3,686억', chg: '+4.27%', dir: 'up' },
          { name: 'LG씨엔에스', vol: '3,123억', chg: '+1.34%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🏦 밸류업 · 지주 · 은행', vol: '4조 547억',
        stocks: [
          { name: '현대차', vol: '10,536억', chg: '+15.23%', dir: 'up' },
          { name: '현대모비스', vol: '4,756억', chg: '+8.50%', dir: 'up' },
          { name: 'LG전자', vol: '3,686억', chg: '+4.27%', dir: 'up' },
          { name: 'SK스퀘어', vol: '3,418억', chg: '+3.09%', dir: 'up' },
          { name: '한화에어로스페이스', vol: '1,634억', chg: '+11.48%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🔋 2차전지 · 전기차', vol: '3조 8,385억',
        stocks: [
          { name: '현대차', vol: '10,536억', chg: '+15.23%', dir: 'up' },
          { name: '삼성전기', vol: '7,502억', chg: '+2.35%', dir: 'up' },
          { name: '현대모비스', vol: '4,756억', chg: '+8.50%', dir: 'up' },
          { name: 'LG전자', vol: '3,686억', chg: '+4.27%', dir: 'up' },
          { name: '삼성SDI', vol: '2,641억', chg: '+0.00%', dir: '' }
        ]
      },
      {
        rank: '4위', name: '🤖 로봇 · 피지컬AI', vol: '3조 202억',
        stocks: [
          { name: '현대차', vol: '10,536억', chg: '+15.23%', dir: 'up' },
          { name: '현대모비스', vol: '4,756억', chg: '+8.50%', dir: 'up' },
          { name: 'LG전자', vol: '3,686억', chg: '+4.27%', dir: 'up' },
          { name: '현대오토에버', vol: '2,810억', chg: '+13.69%', dir: 'up' },
          { name: '레인보우로보틱스', vol: '1,894억', chg: '+3.98%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🚗 자동차 · 부품 · 타이어', vol: '2조 968억',
        stocks: [
          { name: '현대차', vol: '10,536억', chg: '+15.23%', dir: 'up' },
          { name: '현대모비스', vol: '4,756억', chg: '+8.50%', dir: 'up' },
          { name: '기아', vol: '1,329억', chg: '+7.17%', dir: 'up' },
          { name: '삼미금속', vol: '1,310억', chg: '+19.27%', dir: 'up' },
          { name: 'LG이노텍', vol: '917억', chg: '+5.43%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🔐 정보보안 · 양자보안', vol: '1조 9,432억',
        stocks: [
          { name: '엔키화이트햇', vol: '7,337억', chg: '+2.13%', dir: 'up' },
          { name: '드림시큐리티', vol: '2,271억', chg: '+6.69%', dir: 'up' },
          { name: '엑스게이트', vol: '1,435억', chg: '+10.94%', dir: 'up' },
          { name: '페스카로', vol: '1,346억', chg: '+10.43%', dir: 'up' },
          { name: '윈스테크넷', vol: '1,230억', chg: '+6.96%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/18) ===
  {
    date: '2026-12-18', month: '2026-12', week: '2026-12-W2', label: '12/18(금)',
    kospi: '5,150.48', kospiPct: -0.06, kosdaq: '746.92', kosdaqPct: 0.47,
    supply: '외인 -2,938억 (11일 연속) · 기관 +4,228억 · 개인 -2,008억',
    note: '※ 삼성전자·SK하이닉스 제외 순수 테마(15:57 마감). 정보보안 33종 전원 상승·후발 순환(다우데이타 +29.9%), 신규주 다비오(+180%) 합류, 제약·바이오 7위 재진입.',
    themes: [
      {
        rank: '1위', name: '💻 AI · 클라우드 · SW', vol: '3조 9,461억',
        stocks: [
          { name: '다비오', vol: '16,268억', chg: '+180.00%', dir: 'up' },
          { name: '안랩', vol: '7,500억', chg: '+5.52%', dir: 'up' },
          { name: '두산에너빌리티', vol: '3,066억', chg: '+3.28%', dir: 'up' },
          { name: 'NAVER', vol: '2,368억', chg: '+1.14%', dir: 'up' },
          { name: 'LS ELECTRIC', vol: '1,750억', chg: '+2.38%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🏦 밸류업 · 지주 · 은행', vol: '2조 9,911억',
        stocks: [
          { name: '현대모비스', vol: '4,529억', chg: '+5.64%', dir: 'up' },
          { name: '현대차', vol: '2,831억', chg: '+2.83%', dir: 'up' },
          { name: '하나금융지주', vol: '2,028억', chg: '+2.53%', dir: 'up' },
          { name: '다우데이타', vol: '1,811억', chg: '+29.85%', dir: 'up' },
          { name: 'LS ELECTRIC', vol: '1,750억', chg: '+2.38%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🔋 2차전지 · 전기차', vol: '2조 9,472억',
        stocks: [
          { name: '삼성전기', vol: '10,527억', chg: '+0.10%', dir: 'up' },
          { name: '현대모비스', vol: '4,529억', chg: '+5.64%', dir: 'up' },
          { name: '현대차', vol: '2,831억', chg: '+2.83%', dir: 'up' },
          { name: '삼성SDI', vol: '2,405억', chg: '-0.95%', dir: 'down' },
          { name: 'LS ELECTRIC', vol: '1,750억', chg: '+2.38%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '🔐 정보보안 · 양자보안', vol: '1조 8,755억',
        stocks: [
          { name: '안랩', vol: '7,500억', chg: '+5.52%', dir: 'up' },
          { name: '다우데이타', vol: '1,811억', chg: '+29.85%', dir: 'up' },
          { name: 'SK텔레콤', vol: '1,466억', chg: '+0.83%', dir: 'up' },
          { name: '윈스테크넷', vol: '1,408억', chg: '+6.12%', dir: 'up' },
          { name: '우리넷', vol: '950억', chg: '+22.18%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🧩 반도체 기판 · PCB · MLCC', vol: '1조 6,453억',
        stocks: [
          { name: '삼성전기', vol: '10,527억', chg: '+0.10%', dir: 'up' },
          { name: '심텍', vol: '1,264억', chg: '-0.45%', dir: 'down' },
          { name: '이수페타시스', vol: '621억', chg: '-0.77%', dir: 'down' },
          { name: '티엘비', vol: '581억', chg: '-0.55%', dir: 'down' },
          { name: '대덕전자', vol: '560억', chg: '-0.82%', dir: 'down' }
        ]
      },
      {
        rank: '6위', name: '🤖 로봇 · 피지컬AI', vol: '1조 6,067억',
        stocks: [
          { name: '현대모비스', vol: '4,529억', chg: '+5.64%', dir: 'up' },
          { name: '현대차', vol: '2,831억', chg: '+2.83%', dir: 'up' },
          { name: 'LG전자', vol: '1,878억', chg: '+0.12%', dir: 'up' },
          { name: '두산', vol: '1,478억', chg: '+6.85%', dir: 'up' },
          { name: '기아', vol: '1,039억', chg: '+1.16%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/17) ===
  {
    date: '2026-12-17', month: '2026-12', week: '2026-12-W2', label: '12/17(목)',
    kospi: '5,153.66', kospiPct: 2.26, kosdaq: '743.46', kosdaqPct: 1.49,
    supply: '외인 -4,822억 (10일 연속) · 기관 +8,374억 · 개인 -3,768억',
    note: '※ 삼성전자·SK하이닉스 중복 편입을 뺀 순수 테마 거래대금 순입니다. (KRX+넥스트레이드 합산 · 15:57 마감 잠정 · 1위 AI·클라우드·SW에는 클라우드 테마에 편성된 안랩 7,627억이 포함, 제외 시 1조 9,781억)',
    themes: [
      {
        rank: '1위', name: '💻 AI · 클라우드 · SW', vol: '2조 7,408억',
        stocks: [
          { name: '안랩', vol: '7,627억', chg: '+25.71%', dir: 'up' },
          { name: '삼성에스디에스', vol: '3,678억', chg: '+6.97%', dir: 'up' },
          { name: 'LG씨엔에스', vol: '2,957억', chg: '+6.72%', dir: 'up' },
          { name: 'LG전자', vol: '2,455억', chg: '+7.81%', dir: 'up' },
          { name: 'NAVER', vol: '1,755억', chg: '+1.02%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔋 2차전지 · 전기차', vol: '2조 6,061억',
        stocks: [
          { name: '삼성전기', vol: '8,136억', chg: '+3.17%', dir: 'up' },
          { name: '삼성SDI', vol: '2,873억', chg: '-2.27%', dir: 'down' },
          { name: 'LG전자', vol: '2,455억', chg: '+7.81%', dir: 'up' },
          { name: '현대모비스', vol: '1,652억', chg: '+2.09%', dir: 'up' },
          { name: '현대차', vol: '1,339억', chg: '-0.38%', dir: 'down' }
        ]
      },
      {
        rank: '3위', name: '🔐 정보보안 · 양자보안', vol: '2조 5,222억',
        stocks: [
          { name: '엔키화이트햇', vol: '9,836억', chg: '+23.34%', dir: 'up' },
          { name: '안랩', vol: '7,627억', chg: '+25.71%', dir: 'up' },
          { name: '지니언스', vol: '2,039억', chg: '+6.94%', dir: 'up' },
          { name: '윈스테크넷', vol: '1,588억', chg: '+26.60%', dir: 'up' },
          { name: '라온시큐어', vol: '620억', chg: '+13.04%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '🏦 밸류업 · 지주 · 은행', vol: '2조 4,350억',
        stocks: [
          { name: 'SK스퀘어', vol: '4,299억', chg: '+2.70%', dir: 'up' },
          { name: 'LG전자', vol: '2,455억', chg: '+7.81%', dir: 'up' },
          { name: 'HD현대일렉트릭', vol: '1,640억', chg: '+4.16%', dir: 'up' },
          { name: '한미반도체', vol: '1,481억', chg: '+4.85%', dir: 'up' },
          { name: 'KB금융', vol: '1,371억', chg: '+1.18%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🧩 반도체 기판 · PCB · MLCC', vol: '1조 4,884억',
        stocks: [
          { name: '삼성전기', vol: '8,136억', chg: '+3.17%', dir: 'up' },
          { name: '심텍', vol: '1,474억', chg: '+5.06%', dir: 'up' },
          { name: '대덕전자', vol: '764억', chg: '+2.03%', dir: 'up' },
          { name: '티엘비', vol: '671억', chg: '+2.03%', dir: 'up' },
          { name: '이수페타시스', vol: '654억', chg: '+2.22%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '💳 핀테크 · 결제 · 스테이블코인', vol: '1조 2,523억',
        stocks: [
          { name: 'LG씨엔에스', vol: '2,957억', chg: '+6.72%', dir: 'up' },
          { name: 'NAVER', vol: '1,755억', chg: '+1.02%', dir: 'up' },
          { name: '한국정보통신', vol: '1,241억', chg: '+15.63%', dir: 'up' },
          { name: '쿠콘', vol: '1,056억', chg: '+6.15%', dir: 'up' },
          { name: 'SK', vol: '965억', chg: '+2.00%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/16) ===
  {
    date: '2026-12-16', month: '2026-12', week: '2026-12-W2', label: '12/16(수)',
    kospi: '5,039.69', kospiPct: 0.59, kosdaq: '732.52', kosdaqPct: -1.08,
    supply: '외인 -9,418억 (9일 연속) · 기관 +2,157억 · 개인 -1,981억',
    note: '※ 삼성전자·SK하이닉스 중복 편입을 뺀 순수 테마 거래대금 순입니다. (KRX+넥스트레이드 합산 · 15:55 마감 잠정)',
    themes: [
      {
        rank: '1위', name: '🔋 2차전지 · 전기차', vol: '2조 6,990억',
        stocks: [
          { name: '삼성전기', vol: '10,244억', chg: '+4.07%', dir: 'up' },
          { name: '삼성SDI', vol: '3,359억', chg: '+1.78%', dir: 'up' },
          { name: '이수스페셜티케미컬', vol: '1,394억', chg: '+1.02%', dir: 'up' },
          { name: '현대차', vol: '1,371억', chg: '-1.12%', dir: 'down' },
          { name: 'LG에너지솔루션', vol: '1,189억', chg: '+3.16%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🏦 밸류업 · 지주 · 은행', vol: '2조 5,890억',
        stocks: [
          { name: 'SK스퀘어', vol: '4,824억', chg: '+3.69%', dir: 'up' },
          { name: 'KB금융', vol: '2,467억', chg: '+1.27%', dir: 'up' },
          { name: '한미반도체', vol: '1,939억', chg: '+5.16%', dir: 'up' },
          { name: '주성엔지니어링', vol: '1,323억', chg: '+2.47%', dir: 'up' },
          { name: 'HD현대일렉트릭', vol: '1,300억', chg: '+4.34%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🧩 반도체 기판 · PCB · MLCC', vol: '1조 8,152억',
        stocks: [
          { name: '삼성전기', vol: '10,244억', chg: '+4.07%', dir: 'up' },
          { name: '심텍', vol: '1,635억', chg: '+7.61%', dir: 'up' },
          { name: 'LG이노텍', vol: '774억', chg: '-0.48%', dir: 'down' },
          { name: '대덕전자', vol: '743억', chg: '+3.20%', dir: 'up' },
          { name: '티엘비', vol: '742억', chg: '+9.51%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '🔐 정보보안 · 양자보안', vol: '1조 6,416억',
        stocks: [
          { name: '엔키화이트햇', vol: '9,525억', chg: '-12.33%', dir: 'down' },
          { name: '안랩', vol: '2,916억', chg: '-10.91%', dir: 'down' },
          { name: '지니언스', vol: '1,245억', chg: '-16.90%', dir: 'down' },
          { name: '엑스게이트', vol: '462억', chg: '-7.72%', dir: 'down' },
          { name: '한컴위드', vol: '437억', chg: '-4.74%', dir: 'down' }
        ]
      },
      {
        rank: '5위', name: '💳 핀테크 · 결제 · 스테이블코인', vol: '1조 5,284억',
        stocks: [
          { name: 'NAVER', vol: '2,650억', chg: '-5.26%', dir: 'down' },
          { name: '카카오페이', vol: '2,262억', chg: '-8.19%', dir: 'down' },
          { name: '코나아이', vol: '1,422억', chg: '-1.15%', dir: 'down' },
          { name: '쿠콘', vol: '1,316억', chg: '-1.13%', dir: 'down' },
          { name: '웹케시', vol: '1,065억', chg: '+14.89%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🤖 로봇 · 피지컬AI', vol: '1조 4,077억',
        stocks: [
          { name: '빅웨이브로보틱스', vol: '2,544억', chg: '+6.83%', dir: 'up' },
          { name: '한국피아이엠', vol: '2,038억', chg: '+20.23%', dir: 'up' },
          { name: '현대모비스', vol: '1,845억', chg: '-1.80%', dir: 'down' },
          { name: '현대차', vol: '1,371억', chg: '-1.12%', dir: 'down' },
          { name: '두산', vol: '1,328억', chg: '+0.34%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/15) ===
  {
    date: '2026-12-15', month: '2026-12', week: '2026-12-W2', label: '12/15(화)',
    kospi: '5,010.04', kospiPct: -2.36, kosdaq: '740.52', kosdaqPct: 0.86,
    supply: '외인 -2조 8,036억 (8일 연속) · 기관 +2,995억 · 개인 +1조 6,931억',
    note: '※ 삼성전자·SK하이닉스 중복 편입을 뺀 순수 테마 거래대금 순입니다. (KRX+넥스트레이드 합산 · 15:57 마감 잠정)',
    themes: [
      {
        rank: '1위', name: '🔋 2차전지 · 전기차', vol: '2조 2,396억',
        stocks: [
          { name: '삼성전기', vol: '6,936억', chg: '-0.55%', dir: 'down' },
          { name: '삼성SDI', vol: '3,519억', chg: '-1.55%', dir: 'down' },
          { name: '현대차', vol: '1,464억', chg: '-0.74%', dir: 'down' },
          { name: 'LG에너지솔루션', vol: '1,206억', chg: '+0.72%', dir: 'up' },
          { name: '기아', vol: '1,026억', chg: '-0.50%', dir: 'down' }
        ]
      },
      {
        rank: '2위', name: '💻 AI · 클라우드 · SW', vol: '1조 9,292억',
        stocks: [
          { name: '삼성에스디에스', vol: '3,131억', chg: '+3.06%', dir: 'up' },
          { name: '매드업', vol: '1,653억', chg: '+20.19%', dir: 'up' },
          { name: '노타', vol: '1,280억', chg: '+7.95%', dir: 'up' },
          { name: 'LG씨엔에스', vol: '1,274억', chg: '+1.40%', dir: 'up' },
          { name: '인텔리빅스', vol: '952억', chg: '+20.85%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🤖 로봇 · 피지컬 AI', vol: '1조 5,741억',
        stocks: [
          { name: '레인보우로보틱스', vol: '3,033억', chg: '+7.98%', dir: 'up' },
          { name: '삼현', vol: '2,973억', chg: '+4.76%', dir: 'up' },
          { name: '에스피지', vol: '2,398억', chg: '+7.20%', dir: 'up' },
          { name: '원익홀딩스', vol: '1,108억', chg: '+8.75%', dir: 'up' },
          { name: '빅웨이브로보틱스', vol: '1,054억', chg: '+2.56%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '💳 핀테크 · 스테이블코인', vol: '1조 2,222억',
        stocks: [
          { name: '코나아이', vol: '2,358억', chg: '+21.75%', dir: 'up' },
          { name: 'NAVER', vol: '1,945억', chg: '-2.32%', dir: 'down' },
          { name: '쿠콘', vol: '1,624억', chg: '+29.96%', dir: 'up' },
          { name: 'LG씨엔에스', vol: '1,274억', chg: '+1.40%', dir: 'up' },
          { name: 'NHN KCP', vol: '768억', chg: '+7.08%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🔐 정보보안 · 양자보안', vol: '1조 1,956억',
        stocks: [
          { name: '엔키화이트햇', vol: '8,185억', chg: '+1.37%', dir: 'up' },
          { name: '안랩', vol: '2,195억', chg: '+3.19%', dir: 'up' },
          { name: '아이씨티케이', vol: '651억', chg: '+7.35%', dir: 'up' },
          { name: '윈스테크넷', vol: '564억', chg: '+5.81%', dir: 'up' },
          { name: '에스원', vol: '181억', chg: '+1.27%', dir: 'up' }
        ]
      },
      {
        rank: '6위', name: '🏦 은행 · 금융지주', vol: '1조 1,868억',
        stocks: [
          { name: '하나금융지주', vol: '3,302억', chg: '-7.77%', dir: 'down' },
          { name: 'KB금융', vol: '2,700억', chg: '-7.14%', dir: 'down' },
          { name: '신한지주', vol: '1,951억', chg: '-7.40%', dir: 'down' },
          { name: '우리금융지주', vol: '1,699억', chg: '-6.57%', dir: 'down' },
          { name: '기업은행', vol: '729억', chg: '-4.32%', dir: 'down' }
        ]
      }
    ]
  },
  // === 2026-12 (12/14) ===
  {
    date: '2026-12-14', month: '2026-12', week: '2026-12-W2', label: '12/14(월)',
    kospi: '5,131.24', kospiPct: 1.32, kosdaq: '734.17', kosdaqPct: 3.71,
    supply: '외인 -9,652억 · 기관 +4,186억 · 개인 -3,916억',
    note: '※ 삼성전자·SK하이닉스 중복 편입을 뺀 순수 테마 거래대금 순입니다. (KRX+넥스트레이드 합산 · 15:58 마감 스냅샷)',
    themes: [
      {
        rank: '1위', name: '🔋 2차전지 · 전기차', vol: '2조 1,804억',
        stocks: [
          { name: '삼성전기', vol: '4,608억', chg: '+2.1%', dir: 'up' },
          { name: '삼성SDI', vol: '4,243억', chg: '+6.8%', dir: 'up' },
          { name: '현대모비스', vol: '2,380억', chg: '+4.1%', dir: 'up' },
          { name: 'LG에너지솔루션', vol: '1,167억', chg: '+4.9%', dir: 'up' },
          { name: 'LG전자', vol: '938억', chg: '+4.1%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안 · 양자보안', vol: '1조 6,129억',
        stocks: [
          { name: '엔키화이트햇', vol: '3,986억', chg: '+30.0%', dir: 'up' },
          { name: '안랩', vol: '3,062억', chg: '+24.0%', dir: 'up' },
          { name: '한국전자인증', vol: '1,780억', chg: '+29.9%', dir: 'up' },
          { name: '지니언스', vol: '1,734억', chg: '+9.0%', dir: 'up' },
          { name: '엑스게이트', vol: '1,454억', chg: '+9.3%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🧬 제약 · 바이오', vol: '8,832억',
        stocks: [
          { name: '셀트리온', vol: '2,050억', chg: '+4.1%', dir: 'up' },
          { name: '알테오젠', vol: '1,254억', chg: '+8.4%', dir: 'up' },
          { name: '삼성바이오로직스', vol: '1,047억', chg: '+5.0%', dir: 'up' },
          { name: '한미약품', vol: '429억', chg: '+4.6%', dir: 'up' },
          { name: '동국제약', vol: '331억', chg: '+7.7%', dir: 'up' }
        ]
      },
      {
        rank: '4위', name: '🧩 반도체 기판 (FC-BGA · PCB)', vol: '8,242억',
        stocks: [
          { name: '삼성전기', vol: '4,608억', chg: '+2.1%', dir: 'up' },
          { name: '대덕전자', vol: '824억', chg: '-4.5%', dir: 'down' },
          { name: '심텍', vol: '818억', chg: '+0.4%', dir: 'up' },
          { name: 'LG이노텍', vol: '498억', chg: '+1.4%', dir: 'up' },
          { name: '이수페타시스', vol: '402억', chg: '+1.4%', dir: 'up' }
        ]
      },
      {
        rank: '5위', name: '🖥️ 온디바이스 AI', vol: '7,444억',
        stocks: [
          { name: '삼성전기', vol: '4,608억', chg: '+2.1%', dir: 'up' },
          { name: '에이디테크놀로지', vol: '1,084억', chg: '+11.5%', dir: 'up' },
          { name: '가온칩스', vol: '361억', chg: '+8.1%', dir: 'up' },
          { name: 'HPSP', vol: '292억', chg: '+4.6%', dir: 'up' },
          { name: '노타', vol: '287억', chg: '+5.6%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/07~11) ===
  {
    date: '2026-12-11', month: '2026-12', week: '2026-12-W1', label: '12/11(금)',
    kospi: '5,064.32', kospiPct: -5.36, kosdaq: '707.88', kosdaqPct: -3.53,
    supply: '외인 -2조 6,909억 · 기관 -5,391억 · 매도 사이드카',
    note: '※ 삼성전자·SK하이닉스 중복 편입 왜곡을 뺀 순수 테마별 거래대금 순입니다. (14:56 스캔)',
    themes: [
      {
        rank: '1위', name: '🤖 피지컬 AI · 휴머노이드 로봇', vol: '1조 4,025억',
        stocks: [
          { name: '한국피아이엠', vol: '2,387억', chg: '+19.6%', dir: 'up' },
          { name: '로보티즈', vol: '2,323억', chg: '+3.2%', dir: 'up' },
          { name: '빅웨이브로보틱스', vol: '2,195억', chg: '+6.7%', dir: 'up' },
          { name: '레인보우로보틱스', vol: '2,131억', chg: '0.0%', dir: '' },
          { name: '에스피지', vol: '2,059억', chg: '+0.2%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🧩 반도체 기판 (FC-BGA · PCB)', vol: '1조 2,969억',
        stocks: [
          { name: '삼성전기', vol: '7,543억', chg: '-7.8%', dir: 'down' },
          { name: '심텍', vol: '1,128억', chg: '-6.9%', dir: 'down' },
          { name: '대덕전자', vol: '925억', chg: '-4.9%', dir: 'down' },
          { name: '이수페타시스', vol: '828억', chg: '-7.1%', dir: 'down' }
        ]
      },
      {
        rank: '3위', name: '🔐 정보보안', vol: '1조 2,948억',
        stocks: [
          { name: '엔키화이트햇 (신규상장)', vol: '10,813억', chg: '+225.4%', dir: 'up' },
          { name: '안랩', vol: '1,135억', chg: '+4.0%', dir: 'up' },
          { name: '드림시큐리티', vol: '314억', chg: '-1.8%', dir: 'down' }
        ]
      },
      {
        rank: '4위', name: '💾 AI 반도체 · 메모리 대형주', vol: '7조 8,000억+',
        stocks: [
          { name: 'SK하이닉스', vol: '40,077억', chg: '-7.5%', dir: 'down' },
          { name: '삼성전자', vol: '31,648억', chg: '-5.4%', dir: 'down' },
          { name: 'SK스퀘어', vol: '3,206억', chg: '-8.3%', dir: 'down' }
        ]
      },
      {
        rank: '5위', name: '🚗 자동차 · 부품', vol: '5,375억',
        stocks: [
          { name: '현대모비스', vol: '2,916억', chg: '-1.7%', dir: 'down' },
          { name: '한국피아이엠', vol: '2,387억', chg: '+19.6%', dir: 'up' },
          { name: '화신정공', vol: '757억', chg: '+18.4%', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-12-10', month: '2026-12', week: '2026-12-W1', label: '12/10(목)',
    kospi: '5,351.09', kospiPct: 1.71, kosdaq: '733.78', kosdaqPct: 1.26,
    supply: '외인 -4,634억(5일째) · 기관 +2,141억 · 동시만기일',
    note: '※ Stock-Brain 장 마감 일지 기준 당일 주도 테마와 주요 종목 기록입니다.',
    themes: [
      {
        rank: '1위', name: '🔐 정보보안', vol: '주도',
        stocks: [
          { name: '지니언스', vol: '4,232억', chg: '+7.77%', dir: 'up' },
          { name: '삼성에스디에스', vol: '2,734억', chg: '+5.76%', dir: 'up' },
          { name: '아톤', vol: '2,428억', chg: '+5.56%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '💾 AI 반도체 · 메모리', vol: '강세',
        stocks: [
          { name: '삼성전자', vol: '—', chg: '장중 +3%대', dir: 'up' },
          { name: 'SK하이닉스', vol: '—', chg: '장중 +3%대', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🤖 로봇 · 휴머노이드', vol: '혼조',
        stocks: [
          { name: '레인보우로보틱스', vol: '—', chg: '+3.97%', dir: 'up' },
          { name: '에이엘로봇', vol: '734억', chg: '-4.98%', dir: 'down' }
        ]
      }
    ]
  },
  {
    date: '2026-12-09', month: '2026-12', week: '2026-12-W1', label: '12/09(수)',
    kospi: '5,260.88', kospiPct: -1.27, kosdaq: '724.63', kosdaqPct: -0.67,
    supply: '외인 -9,208억(4일째) · 기관 -3,722억 · 개인 +3,438억',
    note: '※ FOMC 당일 관망세 속 로봇·정보보안 순환매가 이어졌습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 휴머노이드', vol: '주도',
        stocks: [
          { name: '에이엘로봇', vol: '4,099억', chg: '+19.72%', dir: 'up' },
          { name: '레인보우로보틱스', vol: '838억', chg: '—', dir: '' },
          { name: '케이엔솔', vol: '—', chg: '장중 +16.94%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안', vol: '강세',
        stocks: [
          { name: '삼성에스디에스', vol: '1,674억', chg: '—', dir: '' },
          { name: '이글루', vol: '896억', chg: '—', dir: '' },
          { name: '한국전자인증', vol: '—', chg: '장중 상한가', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🔋 2차전지 · 소재', vol: '혼조',
        stocks: [
          { name: 'LG에너지솔루션', vol: '—', chg: '+1.99%', dir: 'up' },
          { name: '포스코퓨처엠', vol: '—', chg: '-2.02%', dir: 'down' }
        ]
      }
    ]
  },
  {
    date: '2026-12-08', month: '2026-12', week: '2026-12-W1', label: '12/08(화)',
    kospi: '5,328.41', kospiPct: 2.00, kosdaq: '729.53', kosdaqPct: 3.15,
    supply: '외인 -1조 50억(3일째) · 기관 +3,083억 · 갭하락 후 고가 마감',
    note: '※ LG엔솔 생산 재개·전고체 기대로 2차전지가 반등하고 보안·SW 상한가가 다수 나왔습니다.',
    themes: [
      {
        rank: '1위', name: '🔋 2차전지 · 소재', vol: '주도',
        stocks: [
          { name: '삼성SDI', vol: '2,183억', chg: '+7.47%', dir: 'up' },
          { name: 'LG에너지솔루션', vol: '1,294억', chg: '+7.95%', dir: 'up' },
          { name: '포스코퓨처엠', vol: '683억', chg: '+8.99%', dir: 'up' },
          { name: '이수스페셜티케미컬', vol: '—', chg: '+19.67%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안 · SW', vol: '강세',
        stocks: [
          { name: '에스피소프트', vol: '3,390억', chg: '2연상', dir: 'up' },
          { name: '지니언스', vol: '2,708억', chg: '—', dir: '' },
          { name: '안랩', vol: '1,349억', chg: '—', dir: '' },
          { name: '이글루', vol: '1,157억', chg: '2연상', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-12-07', month: '2026-12', week: '2026-12-W1', label: '12/07(월)',
    kospi: '5,223.94', kospiPct: -0.34, kosdaq: '707.27', kosdaqPct: -0.58,
    supply: '외인 -5,863억 · 기관 -3,037억',
    note: '※ 미 AI 반도체 조정 속 양자·정보보안 테마로 수급이 집중된 하루였습니다.',
    themes: [
      {
        rank: '1위', name: '🔐 양자 · 정보보안', vol: '단독 주도',
        stocks: [
          { name: '지니언스', vol: '3,760억', chg: '+29.96%', dir: 'up' },
          { name: '한컴위드', vol: '2,416억', chg: '+24.24%', dir: 'up' },
          { name: '아톤', vol: '2,368억', chg: '+29.89%', dir: 'up' }
        ]
      }
    ]
  },
  // === 2026-12 (12/01~04, 11월 5주) ===
  {
    date: '2026-12-04', month: '2026-12', week: '2026-11-W5', label: '12/04(금)',
    kospi: '5,241.55', kospiPct: -5.01, kosdaq: '711.39', kosdaqPct: -5.92,
    supply: '외인 -9,579억 · 기관 +6,796억 · 방어모드 전환',
    note: '※ 오픈AI 성장 둔화 보도로 급락했으나 양자·정보보안 테마만 유일하게 상승했습니다.',
    themes: [
      {
        rank: '1위', name: '🔐 정보보안 · 양자보안', vol: '유일 상승',
        stocks: [
          { name: '엑스게이트', vol: '5,496억', chg: '+22.6%', dir: 'up' },
          { name: '한국정보인증', vol: '—', chg: '+27.6%', dir: 'up' },
          { name: '파수AI', vol: '—', chg: '+16.1%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '💾 AI 반도체 · 메모리', vol: '거래 1위',
        stocks: [
          { name: 'SK하이닉스', vol: '10조 2,723억', chg: '-6.58%', dir: 'down' },
          { name: '삼성전자', vol: '7조 444억', chg: '-5.97%', dir: 'down' }
        ]
      },
      {
        rank: '3위', name: '⚡ 전력기기 · 전선', vol: '차익 매물',
        stocks: [
          { name: 'LS ELECTRIC', vol: '—', chg: '-10.00%', dir: 'down' },
          { name: 'HD현대일렉트릭', vol: '—', chg: '-10.81%', dir: 'down' }
        ]
      }
    ]
  },
  {
    date: '2026-12-03', month: '2026-12', week: '2026-11-W5', label: '12/03(목)',
    kospi: '5,518.27', kospiPct: 3.17, kosdaq: '756.13', kosdaqPct: 3.27,
    supply: '외인 +7,391억(6일 연속) · 코스닥 외인 +2,101억',
    note: '※ 전력기기·전선과 반도체 기판이 지수를 끌어올리며 코스피 5,500선을 탈환했습니다.',
    themes: [
      {
        rank: '1위', name: '⚡ 전력기기 · 전선', vol: '급등 주도',
        stocks: [
          { name: 'LS ELECTRIC', vol: '4,184억', chg: '+12.99%', dir: 'up' },
          { name: '두산에너빌리티', vol: '4,068억', chg: '+12.32%', dir: 'up' },
          { name: '대원전선', vol: '3,535억', chg: '+6.26%', dir: 'up' },
          { name: 'HD현대일렉트릭', vol: '—', chg: '+18.05%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🧩 반도체 기판 · 소부장', vol: '강세',
        stocks: [
          { name: '삼성전기', vol: '1조 7,679억', chg: '+6.13%', dir: 'up' },
          { name: '심텍', vol: '—', chg: '+8%대', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🔐 정보보안 · 양자보안', vol: '상한가',
        stocks: [
          { name: '엑스게이트', vol: '3,306억', chg: '+29.90%', dir: 'up' },
          { name: '아이씨티케이', vol: '—', chg: '+29.42%', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-12-02', month: '2026-12', week: '2026-11-W5', label: '12/02(수)',
    kospi: '5,333.05', kospiPct: 0.92, kosdaq: '732.33', kosdaqPct: 0.08,
    supply: '외인 +7,928억(5일 연속) · 기관 -9,849억',
    note: '※ 삼성전기(+9.25%)가 이끄는 반도체 기판과 미 BAAJA 법안 전력·전선이 시장을 양분했습니다.',
    themes: [
      {
        rank: '1위', name: '🧩 반도체 기판 · 소부장', vol: '1조 8,641억',
        stocks: [
          { name: '삼성전기', vol: '6,728억', chg: '+9.25%', dir: 'up' },
          { name: '심텍', vol: '1,210억', chg: '+8.00%', dir: 'up' },
          { name: '주성엔지니어링', vol: '—', chg: '+5.31%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '⚡ 전력기기 · 전선', vol: '1조 6,126억',
        stocks: [
          { name: '가온전선', vol: '1,200억', chg: '+13.33%', dir: 'up' },
          { name: '대원전선', vol: '—', chg: '+17.92%', dir: 'up' },
          { name: '산일전기', vol: '—', chg: '+11.66%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🤖 로봇 · 휴머노이드', vol: '7,729억',
        stocks: [
          { name: '로보티즈', vol: '—', chg: '+2.34%', dir: 'up' },
          { name: '삼현', vol: '—', chg: '+0.88%', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-12-01', month: '2026-12', week: '2026-11-W5', label: '12/01(화)',
    kospi: '5,315.95', kospiPct: 1.82, kosdaq: '740.14', kosdaqPct: 0.49,
    supply: '외인 +6,400억(4일 연속) · 기관 -4,633억',
    note: '※ 로봇·보안·연료전지(스페이스X 보도) 삼각 구도로 4거래일 연속 상승했습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 휴머노이드', vol: '1조 2,108억',
        stocks: [
          { name: '레인보우로보틱스', vol: '3,232억', chg: '+4.01%', dir: 'up' },
          { name: '코스모로보틱스', vol: '—', chg: '+23.02%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안 · 양자보안', vol: '8,800억',
        stocks: [
          { name: '엑스게이트', vol: '1,644억', chg: '+5.23%', dir: 'up' },
          { name: '안랩', vol: '1,246억', chg: '+0.11%', dir: 'up' },
          { name: '아이씨티케이', vol: '905억', chg: '+20.26%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '🔥 연료전지 · SOFC', vol: '5,424억',
        stocks: [
          { name: '비나텍', vol: '1,114억', chg: '+24.0%', dir: 'up' },
          { name: '두산퓨얼셀', vol: '—', chg: '+14.65%', dir: 'up' }
        ]
      }
    ]
  },

  // === 2026-11 (11/02~11/30) ===
  {
    date: '2026-11-30', month: '2026-11', week: '2026-11-W5', label: '11/30(월)',
    kospi: '5,221.17', kospiPct: 6.21, kosdaq: '736.55', kosdaqPct: 3.89,
    supply: '외인 +2조 8,952억(3개월 반 최대) · 매수 사이드카',
    note: '※ 증안펀드 기대와 미 반도체 랠리로 코스피 +6.21% 급등, 로봇·보안이 3조 넘게 몰렸습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 휴머노이드', vol: '2조 657억',
        stocks: [
          { name: '레인보우로보틱스', vol: '—', chg: '돌파', dir: 'up' },
          { name: '삼현 · 로보티즈', vol: '—', chg: '돌파', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안 · 양자보안', vol: '1조 117억',
        stocks: [
          { name: '안랩 · 지니언스 · 엑스게이트', vol: '—', chg: '강세', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '📈 증권 · 증시안정 수혜', vol: '4,770억',
        stocks: [
          { name: '키움증권 · 미래에셋증권', vol: '—', chg: '강세', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-11-27', month: '2026-11', week: '2026-11-W4', label: '11/27(금)',
    kospi: '4,915.68', kospiPct: 4.34, kosdaq: '708.99', kosdaqPct: 8.13,
    supply: '외인 +1조 1,299억 · 코스닥 매수 사이드카',
    note: '※ 증안펀드 가동 기대에 코스닥 +8.13% 급등, 로봇·보안이 주도했습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 휴머노이드', vol: '1조 5,166억',
        stocks: [
          { name: '레인보우로보틱스', vol: '4,126억', chg: '+13.70%', dir: 'up' },
          { name: '로보티즈', vol: '3,148억', chg: '+7.84%', dir: 'up' },
          { name: '클로봇', vol: '1,439억', chg: '+29.87%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안 · 사이버보안', vol: '6,994억',
        stocks: [
          { name: '안랩', vol: '5,032억', chg: '+6.08%', dir: 'up' },
          { name: '라온시큐어', vol: '—', chg: '+20.34%', dir: 'up' }
        ]
      },
      {
        rank: '3위', name: '💄 K뷰티 · 화장품', vol: '4,386억',
        stocks: [
          { name: '에이피알 · 코스맥스', vol: '—', chg: '강세', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-11-26', month: '2026-11', week: '2026-11-W4', label: '11/26(목)',
    kospi: '4,711.21', kospiPct: 0.29, kosdaq: '655.71', kosdaqPct: 0.78,
    supply: '외인 -1,137억 · 기관 +7,508억(4일 연속)',
    note: '※ 한은 금리 인상(3.25%)으로 상승분을 반납했으나 로봇·보안·K뷰티가 버텼습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 휴머노이드', vol: '주도',
        stocks: [
          { name: '로보티즈', vol: '884억', chg: '강세', dir: 'up' },
          { name: '현대오토에버 · 에스피지', vol: '—', chg: '강세', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안', vol: '강세',
        stocks: [
          { name: '안랩', vol: '2,584억', chg: '—', dir: '' },
          { name: '라온시큐어', vol: '360억', chg: '—', dir: '' }
        ]
      }
    ]
  },
  {
    date: '2026-11-25', month: '2026-11', week: '2026-11-W4', label: '11/25(수)',
    kospi: '4,697.51', kospiPct: -6.16, kosdaq: '650.64', kosdaqPct: -2.29,
    supply: '외인 -1조 8,994억 · 매도 사이드카(삼성전자 -9.87%)',
    note: '※ 지수 -6% 폭락 속에서도 정보보안·로봇·K뷰티에 역주행 매수세가 몰렸습니다.',
    themes: [
      {
        rank: '1위', name: '🔐 정보보안 · 사이버보안', vol: '9,032억',
        stocks: [
          { name: '안랩', vol: '5,645억', chg: '+29.96%', dir: 'up' },
          { name: '지니언스', vol: '3,387억', chg: '+17.09%', dir: 'up' },
          { name: '파수AI', vol: '457억', chg: '+29.95%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🤖 로봇 · 피지컬AI', vol: '9,721억',
        stocks: [
          { name: '로보티즈', vol: '2,659억', chg: '-4.42%', dir: 'down' },
          { name: '휴림로봇', vol: '2,177억', chg: '-1.88%', dir: 'down' }
        ]
      }
    ]
  },
  {
    date: '2026-11-24', month: '2026-11', week: '2026-11-W4', label: '11/24(화)',
    kospi: '5,006.03', kospiPct: 6.32, kosdaq: '665.88', kosdaqPct: 4.79,
    supply: '외인 +7,392억 · 기관 +8,682억 · 매수 사이드카',
    note: '※ 엔비디아 젠슨 황 CEO 복귀 의결로 급등, 로봇·피지컬AI가 1위를 차지했습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 피지컬AI', vol: '7,437억',
        stocks: [
          { name: '휴림로봇', vol: '1,526억', chg: '+29.90%', dir: 'up' },
          { name: '로보티즈', vol: '—', chg: '+19.51%', dir: 'up' },
          { name: '레인보우로보틱스', vol: '—', chg: '+17.41%', dir: 'up' },
          { name: '삼현', vol: '1,008억', chg: '+16.88%', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '💾 반도체 · AI서버/기판', vol: '4,949억',
        stocks: [
          { name: 'SK하이닉스', vol: '4조 900억', chg: '+6.73%', dir: 'up' },
          { name: '삼성전자', vol: '3조 1,500억', chg: '+6.70%', dir: 'up' },
          { name: '삼성전기', vol: '—', chg: '+10.28%', dir: 'up' }
        ]
      }
    ]
  },
  {
    date: '2026-11-23', month: '2026-11', week: '2026-11-W4', label: '11/23(월)',
    kospi: '4,708.54', kospiPct: -3.31, kosdaq: '635.45', kosdaqPct: -1.58,
    supply: 'Stock-Brain 기록 시작일',
    note: '※ 코스피 4,700선 하락 속 보안·로봇·지배구조가 엔벨로프 상한선을 두드렸습니다.',
    themes: [
      {
        rank: '1위', name: '🤖 로봇 · 휴머노이드', vol: '주도',
        stocks: [
          { name: '빅웨이브로보틱스', vol: '1,387억', chg: '+20.39%', dir: 'up' },
          { name: '휴림로봇', vol: '—', chg: '상한가', dir: 'up' }
        ]
      },
      {
        rank: '2위', name: '🔐 정보보안 · 지주', vol: '강세',
        stocks: [
          { name: '지니언스', vol: '698억', chg: '+3.63%', dir: 'up' },
          { name: '한진칼', vol: '811억', chg: '-8.86%', dir: 'down' }
        ]
      }
    ]
  },
  // === 11월 1~3주 (KOSTOCK 아카이브 기준) ===
  { date: '2026-11-20', month: '2026-11', week: '2026-11-W3', label: '11/20(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (13종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🚢 운송 · 물류', vol: '당일 주도', stocks: [{ name: '해운·물류 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-19', month: '2026-11', week: '2026-11-W3', label: '11/19(목)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (89종목 활발)', note: '※ 반도체 및 화장품(본느·삐아) 강세일입니다.', themes: [{ rank: '1위', name: '💾 반도체 · 화장품', vol: '당일 주도', stocks: [{ name: '삼성전자 · SK하이닉스 · 본느', vol: '—', chg: '강세', dir: 'up' }] }] },
  { date: '2026-11-18', month: '2026-11', week: '2026-11-W3', label: '11/18(수)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (80종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🤖 AI로봇', vol: '당일 주도', stocks: [{ name: 'AI로봇 · 자동화 주요주', vol: '—', chg: '강세', dir: 'up' }] }] },
  { date: '2026-11-17', month: '2026-11', week: '2026-11-W3', label: '11/17(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (26종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '반도체 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-16', month: '2026-11', week: '2026-11-W3', label: '11/16(월)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (25종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧩 전자부품 · 기판', vol: '당일 주도', stocks: [{ name: '삼성전기 · 이수페타시스', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-13', month: '2026-11', week: '2026-11-W2', label: '11/13(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (56종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '반도체 장비 · 소부장', vol: '—', chg: '강세', dir: 'up' }] }] },
  { date: '2026-11-12', month: '2026-11', week: '2026-11-W2', label: '11/12(목)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (39종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💻 소프트웨어 · 보안', vol: '당일 주도', stocks: [{ name: '소프트웨어 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  {
    date: '2026-11-11', month: '2026-11', week: '2026-11-W2', label: '11/11(수)',
    kospi: '5,375.36', kospiPct: 2.60, kosdaq: '705.10', kosdaqPct: 5.62,
    supply: '거래대금 23.2조 · 코어위브·앤트로픽 훈풍',
    note: '※ 반도체 기판·장비·HBM이 11월 중 최대 상승률을 기록한 날입니다.',
    themes: [
      {
        rank: '1위', name: '💾 반도체 · HBM · 기판', vol: '월중 최고 강세',
        stocks: [
          { name: 'SK하이닉스', vol: '4조 3,010억', chg: '+5.36%', dir: 'up' },
          { name: '삼성전자', vol: '3조 2,901억', chg: '+3.57%', dir: 'up' },
          { name: '코리아써키트', vol: '1,187억', chg: '+25.58%', dir: 'up' },
          { name: '이수페타시스', vol: '1,062억', chg: '+19.36%', dir: 'up' },
          { name: '주성엔지니어링', vol: '3,591억', chg: '+17.14%', dir: 'up' }
        ]
      }
    ]
  },
  { date: '2026-11-10', month: '2026-11', week: '2026-11-W2', label: '11/10(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (150종목 활발)', note: '※ 제약·바이오 및 연료전지(SOFC +12%) 강세일입니다.', themes: [{ rank: '1위', name: '🧬 제약 · 바이오', vol: '당일 주도', stocks: [{ name: '바이오 · SOFC 주요주', vol: '—', chg: '강세', dir: 'up' }] }] },
  { date: '2026-11-09', month: '2026-11', week: '2026-11-W2', label: '11/09(월)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (51종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '반도체 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-06', month: '2026-11', week: '2026-11-W1', label: '11/06(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (28종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🚢 운송 · 물류', vol: '당일 주도', stocks: [{ name: '운송·물류 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-05', month: '2026-11', week: '2026-11-W1', label: '11/05(목)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (56종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧬 제약 · 바이오', vol: '당일 주도', stocks: [{ name: '제약·바이오 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-04', month: '2026-11', week: '2026-11-W1', label: '11/04(수)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (82종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🔋 2차전지', vol: '당일 주도', stocks: [{ name: '2차전지 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-11-03', month: '2026-11', week: '2026-11-W1', label: '11/03(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (17종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💻 소프트웨어', vol: '당일 주도', stocks: [{ name: '소프트웨어 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  {
    date: '2026-11-02', month: '2026-11', week: '2026-11-W1', label: '11/02(월)',
    kospi: '5,859.08', kospiPct: 2.24, kosdaq: '734.36', kosdaqPct: 1.38,
    supply: '외인 -3,875억 · 기관 +1조 2,257억',
    note: '※ 기관 1.2조 매수로 반등, 반도체·조선·전력기기가 급등했습니다.',
    themes: [
      {
        rank: '1위', name: '💾 반도체 · 조선 · 전력기기', vol: '기관 순매수 주도',
        stocks: [
          { name: 'SK하이닉스', vol: '3조 6,600억', chg: '+4.30%', dir: 'up' },
          { name: '삼성전자', vol: '3조 2,200억', chg: '+2.00%', dir: 'up' },
          { name: 'LS일렉트릭 · 효성중공업', vol: '—', chg: '강세', dir: 'up' }
        ]
      }
    ]
  },

  // === 2026-10 (KOSTOCK 아카이브 20거래일) ===
  { date: '2026-10-30', month: '2026-10', week: '2026-10-W5', label: '10/30(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (21종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💻 소프트웨어', vol: '당일 주도', stocks: [{ name: '소프트웨어 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  {
    date: '2026-10-29', month: '2026-10', week: '2026-10-W5', label: '10/29(목)',
    kospi: '5,937.66', kospiPct: -1.24, kosdaq: '753.23', kosdaqPct: -2.34,
    supply: 'KOSTOCK 아카이브 (24종목 활발)',
    note: '※ 제약·바이오와 우주항공·은행이 상대 강세를 보였습니다.',
    themes: [{ rank: '1위', name: '🧬 제약 · 바이오 · 우주항공', vol: '당일 주도', stocks: [{ name: '로킷헬스케어', vol: '—', chg: '+21.8%', dir: 'up' }, { name: '메쥬', vol: '—', chg: '+12.2%', dir: 'up' }, { name: '한미약품', vol: '—', chg: '+5.1%', dir: 'up' }] }]
  },
  { date: '2026-10-28', month: '2026-10', week: '2026-10-W5', label: '10/28(수)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (135종목 · 10월 최다)', note: '※ 10월 중 거래대금 상위 종목이 가장 많았던 날입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '삼성전자 · SK하이닉스', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-27', month: '2026-10', week: '2026-10-W5', label: '10/27(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (91종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '반도체 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-26', month: '2026-10', week: '2026-10-W5', label: '10/26(월)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (26종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧬 제약 · 바이오', vol: '당일 주도', stocks: [{ name: '제약·바이오 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-23', month: '2026-10', week: '2026-10-W4', label: '10/23(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (33종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧩 전자부품', vol: '당일 주도', stocks: [{ name: '삼성전기 · 이수페타시스', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-22', month: '2026-10', week: '2026-10-W4', label: '10/22(목)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (25종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💻 소프트웨어', vol: '당일 주도', stocks: [{ name: '소프트웨어 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-21', month: '2026-10', week: '2026-10-W4', label: '10/21(수)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (87종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '반도체 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-20', month: '2026-10', week: '2026-10-W4', label: '10/20(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (20종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧬 제약 · 바이오', vol: '당일 주도', stocks: [{ name: '제약·바이오 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-19', month: '2026-10', week: '2026-10-W4', label: '10/19(월)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (83종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🔋 2차전지', vol: '당일 주도', stocks: [{ name: 'LG에너지솔루션 · 삼성SDI · 에코프로', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-16', month: '2026-10', week: '2026-10-W3', label: '10/16(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (111종목 활발)', note: '※ 전일 급락 후 반도체가 급반등했습니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '삼성전자 · SK하이닉스', vol: '—', chg: '반등', dir: 'up' }] }] },
  {
    date: '2026-10-15', month: '2026-10', week: '2026-10-W3', label: '10/15(목)',
    kospi: '5,554.22', kospiPct: -7.57, kosdaq: '760.82', kosdaqPct: -7.65,
    supply: 'KOSTOCK 아카이브 (10종목 활발)',
    note: '※ 지수 -7.5%대 급락 속에 제약·바이오, 유통·소비재가 방어했습니다.',
    themes: [{ rank: '1위', name: '🧬 제약 · 바이오 · 유통', vol: '급락 방어', stocks: [{ name: '에스엠벡셀', vol: '1,260억', chg: '+18.91%', dir: 'up' }] }]
  },
  { date: '2026-10-14', month: '2026-10', week: '2026-10-W3', label: '10/14(수)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (48종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🚢 운송 · 물류', vol: '당일 주도', stocks: [{ name: '팬오션 · HMM · 대한항공', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-13', month: '2026-10', week: '2026-10-W3', label: '10/13(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (25종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧬 제약 · 바이오', vol: '당일 주도', stocks: [{ name: '제약·바이오 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-12', month: '2026-10', week: '2026-10-W3', label: '10/12(월)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (22종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🏗️ 건설 · 건자재', vol: '당일 주도', stocks: [{ name: '삼성E&A · 현대건설', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-08', month: '2026-10', week: '2026-10-W2', label: '10/08(목)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (40종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🔋 2차전지', vol: '당일 주도', stocks: [{ name: '2차전지 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-07', month: '2026-10', week: '2026-10-W2', label: '10/07(수)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (33종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '🧬 제약 · 바이오', vol: '당일 주도', stocks: [{ name: '제약·바이오 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-06', month: '2026-10', week: '2026-10-W2', label: '10/06(화)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (95종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '💻 소프트웨어', vol: '당일 주도', stocks: [{ name: '소프트웨어 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-02', month: '2026-10', week: '2026-10-W1', label: '10/02(금)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (76종목 활발)', note: '※ 거래대금 상위 기준 당일 주도 섹터 기록입니다.', themes: [{ rank: '1위', name: '📡 통신장비', vol: '당일 주도', stocks: [{ name: '통신장비 주요주', vol: '—', chg: '주도', dir: 'up' }] }] },
  { date: '2026-10-01', month: '2026-10', week: '2026-10-W1', label: '10/01(목)', kospi: '—', kospiPct: 0, kosdaq: '—', kosdaqPct: 0, supply: 'KOSTOCK 아카이브 (105종목 활발)', note: '※ 10월 첫 거래일 반도체 주도 장세입니다.', themes: [{ rank: '1위', name: '💾 반도체', vol: '당일 주도', stocks: [{ name: '삼성전자 · SK하이닉스', vol: '—', chg: '주도', dir: 'up' }] }] }
];

const TOP_STOCKS_LATEST = [
  { name: '삼성전자', vol: '49,308억', chg: '+1.34%', dir: 'up' },
  { name: 'SK하이닉스', vol: '41,890억', chg: '+2.03%', dir: 'up' },
  { name: '엔키화이트햇', vol: '7,288억', chg: '+4.09%', dir: 'up' },
  { name: '삼성전자우', vol: '7,215억', chg: '-1.63%', dir: 'down' },
  { name: '삼성전기', vol: '6,672억', chg: '+0.44%', dir: 'up' },
  { name: '제논', vol: '5,918억', chg: '+29.97%', dir: 'up' },
  { name: '안랩', vol: '5,904억', chg: '-7.44%', dir: 'down' },
  { name: '삼성SDI', vol: '5,040억', chg: '+11.89%', dir: 'up' },
  { name: '현대차', vol: '4,406억', chg: '+2.25%', dir: 'up' },
  { name: 'LS에코에너지', vol: '3,566억', chg: '+4.38%', dir: 'up' },
  { name: '한화솔루션', vol: '2,919억', chg: '+19.82%', dir: 'up' },
  { name: '인터엑스', vol: '2,781억', chg: '+26.80%', dir: 'up' }
];

window.KR_MARKET_DATA.months = MONTHS;
window.KR_MARKET_DATA.weeks = WEEKS;
window.KR_MARKET_DATA.daily = DAILY_DATA;
window.KR_MARKET_DATA.topStocks = TOP_STOCKS_LATEST;
