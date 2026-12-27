/* =====================================================
   RMRC 국가연구과제 공고 데이터 (grants.html·index.html 공용)
   - 이 파일만 고치면 공고 페이지와 메인 페이지 안내 띠가 함께 바뀐다.
     - GRANT_CALLS: 공고 목록. 원문을 직접 확인한 공고만 넣는다.
     status를 따로 적지 않으면 open/close 날짜로 접수 예정·접수 중·마감을 자동 계산한다.
     공고 예정(날짜 미정)인 경우에만 planned: true 와 plannedText 를 쓴다.
   - 마감된 공고는 지우지 말고 두면 '최근 마감'으로 자동 이동한다.
     마감 후 1년이 지나면 화면에서 자동으로 숨긴다.
   - UPDATED: 마지막으로 공고를 확인한 날짜(YYYY-MM-DD).
===================================================== */
var UPDATED = '2026-12-28';

var CATEGORIES = ['재활·보조기기', '의료기기', '보건의료', '산재·정책', '기초연구'];

var GRANT_CALLS = [
  {
    id: 'khidi-health-tech-2027-1',
    title: '2027년도 제1차 보건의료기술 연구개발사업 신규지원 대상과제 통합공고',
    ministry: '보건복지부',
    agency: '한국보건산업진흥원',
    categories: ['보건의료'],
    planned: true,
    plannedText: '2026년 12월 중 공고 예정',
    summary: '보건복지부는 2026년 12월 22일 제4차 보건의료기술정책심의위원회에서 2027년 4월 개시 예정 과제(19개 사업, 698억 원)를 12월 중 1차 통합공고로 낸다고 밝혔습니다. 2027년 7월 개시 과제(4개 사업, 105억 원)는 2027년 4월경 2차 통합공고 예정입니다.',
    url: 'https://www.kpanews.co.kr/news/articleView.html?idxno=551841',
    source: '보건복지부 발표(약사공론 보도)',
    checked: '2026-12-28'
  },
  {
    id: 'nrf-basic-lab-2027',
    title: '2027년도 과학기술정보통신부 집단연구지원사업(기초연구실) 신규과제 공모',
    ministry: '과학기술정보통신부',
    agency: '한국연구재단',
    noticeNo: '과학기술정보통신부 공고 제2026-1180호',
    categories: ['기초연구'],
    posted: '2026-12-21',
    open: '2027-02-25',
    close: '2027-03-09',
    closeTime: '18:00',
    summary: '연구책임자 포함 3~4인의 소규모 연구집단을 3년간 연 5억 원 이내로 지원하며, 심화형 84개·혁신형 36개 내외를 선정합니다. 연구책임자는 국내 대학 이공분야 전임교원이어야 하며, 주관기관 승인 마감은 2027년 3월 11일 18:00입니다.',
    url: 'https://www.syu.ac.kr/rnd/%ED%95%9C%EA%B5%AD%EC%97%B0%EA%B5%AC%EC%9E%AC%EB%8B%A8-2027%EB%85%84%EB%8F%84-%EA%B3%BC%ED%95%99%EA%B8%B0%EC%88%A0%EC%A0%95%EB%B3%B4%ED%86%B5%EC%8B%A0%EB%B6%80-%EC%A7%91%EB%8B%A8%EC%97%B0%EA%B5%AC/',
    source: '삼육대학교 산학협력단 게시(원공고: 과학기술정보통신부·한국연구재단)',
    checked: '2026-12-28'
  },
  {
    id: 'mfds-contract-rnd-2027-1',
    title: '2027년도 식품의약품안전처 제1차 용역연구개발과제 주관연구기관 공모 재공고',
    ministry: '식품의약품안전처',
    agency: '식품의약품안전평가원',
    noticeNo: '식품의약품안전평가원 공고 제2026-408호',
    categories: ['의료기기'],
    posted: '2026-12-10',
    open: '2026-12-10',
    close: '2026-12-17',
    closeTime: '11:00',
    summary: '제1차 공모(2026. 11. 6. ~ 12. 7.)의 14개 과제(단년 2개, 다년 12개)를 다시 공모합니다. 의료기기 등 안전관리 세부사업은 디지털 조직병리 검사기기 허가심사 방안 마련 연구, 최신 국제규격(ISO·IEC)을 반영한 의료기기 기준규격 국제부합화 연구 2개 과제(2027년 연구비 440백만 원)이며, 식약처 연구관리시스템(rnd.mfds.go.kr)에서 접수합니다.',
    url: 'https://mfds.go.kr/brd/m_74/view.do?seq=45265',
    source: '식품의약품안전처 공지(과제 목록: 삼육대학교 산학협력단 게시)',
    checked: '2026-12-14'
  },
  {
    id: 'nrf-basic-individual-2027-1',
    title: '2027년도 과학기술정보통신부 기초연구사업(개인연구) 1차 신규과제 공모',
    ministry: '과학기술정보통신부',
    agency: '한국연구재단',
    noticeNo: '과학기술정보통신부 공고 제2026-1069호',
    categories: ['기초연구'],
    posted: '2026-11-05',
    open: '2026-11-25',
    close: '2026-12-10',
    summary: '리더연구·핵심연구·도약형 등 개인 단위 기초연구 신규과제를 뽑습니다. 분야 제한 없이 재활·보건 분야 연구자도 지원할 수 있습니다. 접수 기간은 IRIS 신진연구(유형B) 공고 기준이며, 세부 사업별 일정은 원문에서 확인해 주세요.',
    url: 'https://www.iris.go.kr/contents/retrieveBsnsAncmView.do?ancmId=024742&ancmPrg=ancmPre',
    source: 'IRIS 사업공고',
    checked: '2026-12-07'
  },
  {
    id: 'kmdf-clinical-trial-2027',
    title: '2027년도 의료기기 국내외 임상시험 지원사업 신규과제',
    ministry: '다부처(과기정통부·산업부·복지부·식약처)',
    agency: '범부처의료기기연구개발사업단',
    categories: ['의료기기'],
    planned: true,
    plannedText: '2027년 1월 말 이후 공고 예정',
    summary: '사업단이 2026년 11월 26일 공고 계획을 미리 알렸습니다. 임상시험 승인서 등 필수 서류를 미리 갖춰 두라고 안내했습니다.',
    url: 'https://www.kmdf.org/',
    source: '범부처의료기기연구개발사업단',
    checked: '2026-12-07'
  },
  {
    id: 'moel-paternal-exposure-2026',
    title: '고용노동부 2026년 수시 제5차 정책연구과제 — 부계(父系)의 업무상 유해 요인과 태아·자녀 건강 간 인과관계 및 산재보상 가능성에 대한 연구',
    ministry: '고용노동부',
    agency: '산재보상정책과',
    noticeNo: '고용노동부 공고 제2026-492호',
    categories: ['산재·정책'],
    posted: '2026-11-04',
    open: '2026-11-04',
    close: '2026-11-19',
    closeTime: '17:00',
    summary: '협상에 의한 계약으로 정책연구용역 수행기관을 뽑는 입찰 공고입니다.',
    url: 'https://www.moel.go.kr/news/notice/noticeView.do?bbs_seq=20261100147',
    source: '고용노동부 공지사항',
    checked: '2026-12-02'
  },
  {
    id: 'kead-edi-research-2027',
    title: '2027년 EDI 연구과제 공모',
    ministry: '고용노동부',
    agency: '한국장애인고용공단 고용개발원',
    categories: ['산재·정책'],
    open: '2026-10-15',
    close: '2026-11-15',
    summary: '장애인 고용과 관련한 정책지원, 제도개선, 평가/분석, 현장적용, 고용정보개발 5개 분야의 연구과제 제안서를 받았습니다. 장애인 고용 연구에 관심 있는 누구나(공단 직원 제외) 이메일로 제출할 수 있었습니다.',
    url: 'https://www.syu.ac.kr/rnd/%ed%95%9c%ea%b5%ad%ec%9e%a5%ec%95%a0%ec%9d%b8%ea%b3%b5%eb%8b%a8-%ea%b3%a0%ec%9a%a9%ea%b0%9c%eb%b0%9c%ec%9b%90-2027%eb%85%84-edi-%ec%97%b0%ea%b5%ac%ea%b3%bc%ec%a0%9c-%ea%b3%b5%eb%aa%a8-%ec%95%88/',
    source: '삼육대학교 산학협력단 게시(원공고: 한국장애인고용공단 고용개발원)',
    checked: '2026-12-14'
  },
  {
    id: 'motir-robot-2026-2',
    title: '2026년도 제2차 로봇산업기술개발사업 신규지원 대상과제 공고',
    ministry: '산업통상부',
    agency: '한국산업기술기획평가원',
    noticeNo: '산업통상부 공고 제2026-549호',
    categories: ['재활·보조기기'],
    posted: '2026-08-13',
    open: '2026-08-13',
    close: '2026-09-11',
    summary: '서비스로봇 등 로봇 응용분야의 핵심 제품·부품·SW 기술개발을 지원합니다. 재활·돌봄 로봇 연구와 연결될 수 있는 사업입니다.',
    url: 'https://www.motir.go.kr/kor/article/ATCLc01b2801b/71273/view',
    source: '산업통상부 공고',
    checked: '2026-12-02'
  },
  {
    id: 'nrc-assistive-device-2026',
    title: '2026년도 장애인·노인 자립생활을 위한 보조기기 실용화 연구개발사업 신규지원 대상과제 통합공고',
    ministry: '보건복지부',
    agency: '국립재활원',
    categories: ['재활·보조기기'],
    posted: '2026-02-13',
    open: '2026-02-13',
    close: '2026-03-17',
    summary: '장애인·노인의 자립생활을 돕는 보조기기 제품과 서비스의 실용화 연구개발을 지원합니다. IRIS와 보건의료기술종합정보시스템에서 공고했습니다.',
    url: 'https://nrc.go.kr/nrc/board/boardView.do?no=23838&menu_cd=01_01&board_id=NRC_NOTICE_BOARD&bn=newsView&fno=1&pageIndex=1',
    source: '국립재활원 공지사항',
    checked: '2026-12-02'
  },
  {
    id: 'kmdf-advanced-device-2026-1',
    title: '2026년도 제1차 범부처 첨단 의료기기 연구개발사업 신규지원 대상과제 공고',
    ministry: '다부처(과기정통부·산업부·복지부·식약처)',
    agency: '범부처의료기기연구개발사업단',
    noticeNo: '범부처 첨단 의료기기 연구개발사업단 공고 제2026-01호',
    categories: ['의료기기'],
    posted: '2026-02-06',
    open: '2026-02-19',
    close: '2026-03-09',
    closeTime: '16:00',
    summary: '2026~2032년 범부처 첨단 의료기기 연구개발사업의 첫 신규과제 공고입니다. 글로벌 플래그십 의료기기, 코어기술·필수의료기기, 임상·규제과학 분야를 지원합니다.',
    url: 'https://www.kmdf.org/official/view/id/4090',
    source: '범부처의료기기연구개발사업단',
    checked: '2026-12-02'
  },
  {
    id: 'kead-assistive-tech-2026',
    title: '2026년 보조공학기기 연구개발사업 공고',
    ministry: '고용노동부',
    agency: '한국장애인고용공단',
    categories: ['재활·보조기기', '산재·정책'],
    posted: '2026-01-19',
    open: '2026-01-19',
    close: '2026-02-19',
    summary: '장애인의 직업생활에 필요한 신규 보조공학기기를 개발·국산화하는 과제로, 과제당 연구개발비 1억 5천만 원을 지원했습니다.',
    url: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000117649',
    source: '기업마당',
    checked: '2026-12-02'
  },
  {
    id: 'khidi-health-tech-2026-1',
    title: '2026년도 제1차 보건의료기술 연구개발사업 신규지원 대상과제 통합공고',
    ministry: '보건복지부',
    agency: '한국보건산업진흥원',
    noticeNo: '보건복지부공고 제2025-961호',
    categories: ['보건의료'],
    posted: '2025-12-31',
    open: '2025-12-31',
    close: '2026-01-30',
    closeTime: '14:00',
    summary: '보건복지부 R&D 신규과제를 한꺼번에 공고하는 연초 통합공고입니다. 일부 사업은 공고 기간이 다르므로 과제별로 확인해야 합니다.',
    url: 'https://www.iris.go.kr/contents/retrieveBsnsAncmView.do?ancmId=017154&ancmPrg=ancming',
    source: 'IRIS 사업공고',
    checked: '2026-12-02'
  }
];

/* 해마다 반복되는 공고 — 지난 공고의 실제 일정 (months: 공고·접수 기간이 걸친 달) */
var ANNUAL_CYCLE = [
  { name: '보건의료기술 연구개발사업 제1차 통합공고', org: '보건복지부 · 한국보건산업진흥원', when: '2025.12.31 ~ 2026.1.30', months: [12, 1], url: 'https://www.iris.go.kr/contents/retrieveBsnsAncmView.do?ancmId=017154&ancmPrg=ancming' },
  { name: '범부처재생의료기술개발사업 신규과제', org: '범부처 · 범부처재생의료기술개발사업단', when: '공고 2025.12.15 · 접수 12.29 ~ 2026.1.14', months: [12, 1], url: 'https://www.iris.go.kr/contents/retrieveBsnsAncmView.do?ancmId=016994&bsnsYyDetail=2026&sorgnBsnsCd=S000094&bsnsAncmSn=1&chngRcveDeFro=2025/12/29&chngRcveDeTo=2026/01/14' },
  { name: '보조공학기기 연구개발사업', org: '고용노동부 · 한국장애인고용공단', when: '2026.1.19 ~ 2.19', months: [1, 2], url: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000117649' },
  { name: '범부처 첨단 의료기기 연구개발사업 제1차', org: '다부처 · 범부처의료기기연구개발사업단', when: '공고 2026.2.6 · 접수 2.19 ~ 3.9', months: [2, 3], url: 'https://www.kmdf.org/official/view/id/4090' },
  { name: '보조기기 실용화 연구개발사업', org: '보건복지부 · 국립재활원', when: '2026.2.13 ~ 3.17', months: [2, 3], url: 'https://nrc.go.kr/nrc/board/boardView.do?no=23838&menu_cd=01_01&board_id=NRC_NOTICE_BOARD&bn=newsView&fno=1&pageIndex=1' },
  { name: '재활연구개발지원사업 연구용역(13개 과제)', org: '보건복지부 · 국립재활원 (나라장터 입찰)', when: '2026.2월 말부터 순차 입찰', months: [2, 3], url: 'https://www.nrc.go.kr/nrc/board/boardView.do?no=23843&menu_cd=01_02&board_id=NRC_NOTICE_BOARD&bn=newsView&fno=2&pageIndex=1' },
  { name: '재활로봇중개연구용역 신규과제 기술수요조사', org: '보건복지부 · 국립재활원 재활로봇중개연구사업단', when: '2026.8.6 ~ 9.4 (2027년 과제 기획용, 과제는 조달청 공고로 선정)', months: [8, 9], url: 'https://kasren.or.kr/board/notice/article/284393' },
  { name: '산업안전보건 신규 연구과제 공모', org: '고용노동부 · 안전보건공단 산업안전보건연구원', when: '2027년 과제 공모 ~ 2026.9.30', months: [9], url: 'https://www.hknu.ac.kr/bbs/kor/85/98482/artclView.do' },
  { name: '평가연구 논문화 사업 연구과제 공모', org: '보건복지부 · 건강보험심사평가원', when: '2026년 과제 공모 2025.9.2 ~ 9.23', months: [9], url: 'https://www.hira.or.kr/bbsDummy.do?pgmid=HIRAA020002000100&brdScnBltNo=4&brdBltNo=11692&pageIndex=1&pageIndex2=1' },
  { name: '국립재활원 연구용역(수시)', org: '보건복지부 · 국립재활원 (나라장터 입찰)', when: '예: 보조기기 산업 실태조사 2026.4.9 ~ 4.20, 보조기기 후속 R&D 상세기획 6.10 ~ 6.22', months: [4, 6], url: 'https://www.nrc.go.kr/nrc/board/boardView.do?no=24026&menu_cd=01_02&board_id=NRC_NOTICE_BOARD&bn=newsView&fno=2&pageIndex=1' },
  { name: '로봇산업기술개발사업 제2차', org: '산업통상부 · 한국산업기술기획평가원', when: '2026.8.13 ~ 9.11', months: [8, 9], url: 'https://www.motir.go.kr/kor/article/ATCLc01b2801b/71273/view' },
  { name: '기초연구사업(개인연구) 1차', org: '과학기술정보통신부 · 한국연구재단', when: '공고 2026.11.5 · 접수 11.25 ~ 12.10', months: [11, 12], url: 'https://www.iris.go.kr/contents/retrieveBsnsAncmView.do?ancmId=024742&ancmPrg=ancmPre' },
  { name: '정책연구과제 정규 제1차', org: '고용노동부 (24건, 협상에 의한 계약)', when: '사전규격 2026.1.29 · 공고 2.2 ~ 2.13', months: [1, 2], url: 'https://www.moel.go.kr/news/notice/noticeView.do?bbs_seq=20260200021' },
  { name: 'EDI 연구과제 공모', org: '고용노동부 · 한국장애인고용공단 고용개발원', when: '2027년 과제 공모 2026.10.15 ~ 11.15', months: [10, 11], url: 'https://www.syu.ac.kr/rnd/%ed%95%9c%ea%b5%ad%ec%9e%a5%ec%95%a0%ec%9d%b8%ea%b3%b5%eb%8b%a8-%ea%b3%a0%ec%9a%a9%ea%b0%9c%eb%b0%9c%ec%9b%90-2027%eb%85%84-edi-%ec%97%b0%ea%b5%ac%ea%b3%bc%ec%a0%9c-%ea%b3%b5%eb%aa%a8-%ec%95%88/' },
  { name: '정책연구용역(수시)', org: '고용노동부', when: '연중 수시 (예: 2026.11 수시 제5차)', months: [], url: 'https://www.moel.go.kr/news/notice/noticeView.do?bbs_seq=20261100147' }
];

var PORTALS = [
  { name: 'IRIS 범부처통합연구지원시스템', desc: '부처 R&D 사업공고 확인과 과제 접수', url: 'https://www.iris.go.kr', icon: 'ti-building-bank' },
  { name: 'NTIS 국가R&D통합공고', desc: '부처·기관별 국가R&D 공고 통합 검색', url: 'https://www.ntis.go.kr', icon: 'ti-search' },
  { name: '보건의료기술종합정보시스템', desc: '보건복지부 R&D 공고와 사업 안내', url: 'https://www.htdream.kr', icon: 'ti-heartbeat' },
  { name: '범부처의료기기연구개발사업단', desc: '첨단 의료기기 R&D 공고·수요조사', url: 'https://www.kmdf.org', icon: 'ti-device-heart-monitor' },
  { name: '국립재활원', desc: '재활연구개발·보조기기 R&D 공고', url: 'https://www.nrc.go.kr', icon: 'ti-wheelchair' },
  { name: '한국보건산업진흥원', desc: '보건산업 지원사업 공고', url: 'https://www.khidi.or.kr', icon: 'ti-first-aid-kit' },
  { name: '고용노동부', desc: '산재·노동 정책연구용역 입찰 공고', url: 'https://www.moel.go.kr', icon: 'ti-briefcase' },
  { name: '기업마당', desc: '공공기관 지원사업 공고 통합 검색', url: 'https://www.bizinfo.go.kr', icon: 'ti-building-store' },
  { name: '나라장터', desc: '국립재활원 등 연구용역 입찰 공고', url: 'https://www.g2b.go.kr', icon: 'ti-file-certificate' },
  { name: '한국장애인고용공단', desc: '보조공학기기 연구개발·지원사업', url: 'https://www.kead.or.kr', icon: 'ti-tool' },
  { name: '대한재활의학회 공지사항', desc: '재활 분야 연구과제·수요조사 소식', url: 'https://karm.or.kr', icon: 'ti-stethoscope' },
  { name: '한국연구재단', desc: '기초·인문사회 연구지원 사업공고', url: 'https://www.nrf.re.kr', icon: 'ti-school' },
  { name: '산업안전보건연구원', desc: '산업안전보건 연구과제 공모·제안', url: 'https://oshri.kosha.or.kr', icon: 'ti-helmet' },
  { name: '건강보험심사평가원', desc: '연구사업·평가연구 공모와 입찰', url: 'https://www.hira.or.kr', icon: 'ti-report-medical' },
  { name: '근로복지공단', desc: '공단 공지·입찰 공고', url: 'https://www.comwel.or.kr', icon: 'ti-building-hospital' }
];
