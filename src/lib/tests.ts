import type { Tier } from "./products";

export type TestGroup =
  | "EMPLOYMENT"
  | "JAPANESE"
  | "CHINESE"
  | "FLEX_SNULT"
  | "STUDY_ABROAD"
  | "PROFESSIONAL"
  | "OVERSEAS_EMPLOYMENT"
  | "IMMIGRATION_VISA"
  | "PROFESSIONAL_GRAD"
  | "DATA_CERTIFICATION"
  | "CLOUD_IT_CERTIFICATION"
  | "PROJECT_MANAGEMENT"
  | "SCHOOL_ADMISSION";

export type BonusType = "SPEAKING" | "LISTENING" | "WRITING" | "VOCAB" | "PROFESSIONAL";

export interface GroupMeta {
  id: TestGroup;
  navLabel: string;
  name: string;
  slug: string;
  eyebrow: string;
  headline: string;
  description: string;
  color: string;
}

export interface Test {
  id: string;
  slug: string;
  name: string;
  group: TestGroup;
  bonusTypes: BonusType[];
  tagline: string;
  description: string;
  levelOptions?: string[];
  featured?: boolean;
  badges?: string[];
  keywords?: string[];
  // 공용 100P/200P/300P 가격표와 다른 고정가 단일 상품(전문대학원 시험 등)의 카드 표시용 가격.
  // 지정하지 않으면 availableTiers에 해당하는 분량의 가격을 "·"로 이어붙여 보여줍니다.
  priceOverride?: string;
  // 기본은 100P/200P/300P 전부 판매(tierOrder). AZ-900/AI-900처럼 일부 분량만 판매할 때만 지정합니다.
  availableTiers?: Tier[];
  // 주관 기관(AWS, Microsoft, CompTIA, PMI 등). 비공식 자료임을 분명히 하기 위한 표기용이며
  // 공식 제휴를 의미하지 않습니다.
  provider?: string;
  // 확인되지 않은 시험 코드·개정 연도는 추측해 채우지 않고 비워둡니다.
  examCode?: string;
  lastReviewed?: string;
}

export const GENERIC_LEVELS = ["처음 응시", "기초", "중급", "고급"];

export const groupMeta: Record<TestGroup, GroupMeta> = {
  EMPLOYMENT: {
    id: "EMPLOYMENT",
    navLabel: "취업·승진",
    name: "취업 · 승진 시험",
    slug: "employment",
    eyebrow: "취업 · 이직 · 승진",
    headline: "취업과 승진, 자격을 증명하는 시험부터.",
    description:
      "취업 준비생과 직장인이 가장 많이 준비하는 영어 평가시험입니다. Listening·Reading 중심 시험부터 말하기 평가까지 폭넓게 대비합니다.",
    color: "var(--color-employment)",
  },
  STUDY_ABROAD: {
    id: "STUDY_ABROAD",
    navLabel: "유학·이민",
    name: "유학 · 이민 시험",
    slug: "study-abroad",
    eyebrow: "유학 · 이민",
    headline: "해외 대학과 이민, 목표에 맞는 시험으로.",
    description:
      "해외 대학·대학원 진학과 이민을 준비하는 수험생을 위한 영어 및 제2외국어 시험 대비 자료입니다.",
    color: "var(--color-studyabroad)",
  },
  JAPANESE: {
    id: "JAPANESE",
    navLabel: "일본어",
    name: "일본어 시험",
    slug: "japanese",
    eyebrow: "일본어 능력 평가",
    headline: "일본계 기업 취업부터 어학 자격까지.",
    description:
      "일본계 기업 취업, 승진, 사내 평가를 준비하는 분들을 위한 일본어 시험 대비 자료입니다.",
    color: "var(--color-japanese)",
  },
  CHINESE: {
    id: "CHINESE",
    navLabel: "중국어",
    name: "중국어 시험",
    slug: "chinese",
    eyebrow: "중국어 능력 평가",
    headline: "중국 관련 업무와 어학 자격을 위한 준비.",
    description:
      "중국 관련 업무, 취업, 어학 자격을 준비하는 분들을 위한 중국어 시험 대비 자료입니다.",
    color: "var(--color-chinese)",
  },
  FLEX_SNULT: {
    id: "FLEX_SNULT",
    navLabel: "FLEX·SNULT",
    name: "FLEX · SNULT",
    slug: "flex-snult",
    eyebrow: "외국어 능력 평가",
    headline: "FLEX도 C-BRIDGE에서.",
    description:
      "취업, 대학, 기업 및 외국어 능력평가를 준비하는 수험생을 위한 언어별 FLEX·SNULT 대비 자료를 제공합니다.",
    color: "var(--color-flex)",
  },
  PROFESSIONAL: {
    id: "PROFESSIONAL",
    navLabel: "전문직",
    name: "전문직 시험",
    slug: "professional",
    eyebrow: "전문직 시험까지",
    headline: "의료·항공 등 전문직 시험까지.",
    description:
      "일반 어학시험과 달리 전문 어휘, 직무별 상황, Case Study, Speaking Scenario 등 전문직에 특화된 자료를 제공합니다.",
    color: "var(--color-professional)",
  },
  OVERSEAS_EMPLOYMENT: {
    id: "OVERSEAS_EMPLOYMENT",
    navLabel: "해외취업",
    name: "해외취업 시험",
    slug: "overseas-employment",
    eyebrow: "해외취업",
    headline: "해외 취업과 현지 채용을 위한 시험부터.",
    description:
      "해외 취업, 현지 채용, 외국계 기업 진출을 준비하는 분들을 위한 시험 대비 자료입니다.",
    color: "var(--color-overseas-employment)",
  },
  IMMIGRATION_VISA: {
    id: "IMMIGRATION_VISA",
    navLabel: "이민·비자",
    name: "이민 · 비자 시험",
    slug: "immigration-visa",
    eyebrow: "이민 · 비자",
    headline: "비자 신청과 정착을 위한 시험부터.",
    description:
      "비자 신청, 영주권, 시민권 등 이민 절차에 활용되는 시험 대비 자료입니다.",
    color: "var(--color-immigration-visa)",
  },
  PROFESSIONAL_GRAD: {
    id: "PROFESSIONAL_GRAD",
    navLabel: "전문대학원·전문직",
    name: "전문대학원 · 전문직 시험",
    slug: "professional-grad",
    eyebrow: "PROFESSIONAL & GRADUATE EXAMS",
    headline: "전문대학원 진학, 입학시험부터 정확하게 준비합니다.",
    description:
      "LSAT, GRE, GMAT, MCAT, DAT, OAT, UCAT 등 전문대학원·전문직 진학을 위한 입학시험 대비 자료입니다. 모든 문제는 C-BRIDGE가 자체 제작한 오리지널 문제입니다.",
    color: "var(--color-professional-grad)",
  },
  DATA_CERTIFICATION: {
    id: "DATA_CERTIFICATION",
    navLabel: "데이터·자격",
    name: "데이터 · 자격 시험",
    slug: "data-certification",
    eyebrow: "DATA & CERTIFICATION",
    headline: "데이터·IT 실무 자격도 문제풀이 중심으로.",
    description:
      "SQLD, ADsP, 빅데이터분석기사, 정보처리기사 등 데이터·IT 실무 자격시험을 문제집, 모의고사, 학습 플랜으로 준비하는 자료입니다.",
    color: "var(--color-data-certification)",
  },
  CLOUD_IT_CERTIFICATION: {
    id: "CLOUD_IT_CERTIFICATION",
    navLabel: "클라우드·IT",
    name: "클라우드 · IT 자격시험",
    slug: "cloud-it-certification",
    eyebrow: "CLOUD & IT CERTIFICATION",
    headline: "클라우드·IT 자격도 실전 문제풀이로.",
    description:
      "AWS, Microsoft Azure, CompTIA 등 클라우드·IT 실무 자격시험을 문제집, 모의고사, 학습 플랜으로 준비하는 자료입니다.",
    color: "var(--color-cloud-it-certification)",
  },
  PROJECT_MANAGEMENT: {
    id: "PROJECT_MANAGEMENT",
    navLabel: "프로젝트·관리",
    name: "프로젝트 · 관리 자격시험",
    slug: "project-management",
    eyebrow: "PROJECT MANAGEMENT",
    headline: "프로젝트 관리 자격도 체계적으로.",
    description:
      "PMP, CAPM, PRINCE2 등 프로젝트 관리 자격시험을 문제집, 모의고사, 학습 플랜으로 준비하는 자료입니다.",
    color: "var(--color-project-management)",
  },
  SCHOOL_ADMISSION: {
    id: "SCHOOL_ADMISSION",
    navLabel: "해외 입학시험",
    name: "해외 입학 시험",
    slug: "school-admission",
    eyebrow: "SCHOOL ADMISSION",
    headline: "영국·호주 입학시험도 준비할 수 있습니다.",
    description:
      "영국 사립학교 입학용 ISEB Pretest, 호주 셀렉티브 고등학교 배치시험 등 해외 자녀 입학시험을 문제집과 모의고사로 준비하는 자료입니다.",
    color: "var(--color-school-admission)",
  },
};

function flexLang(name: string, id: string) {
  return {
    id: `flex-${id}`,
    slug: `flex-${id}`,
    name: `FLEX ${name}`,
    group: "FLEX_SNULT" as TestGroup,
    bonusTypes: ["LISTENING", "VOCAB"] as BonusType[],
    tagline: "외국어 능력평가",
    description: `취업·대학·공공기관·기업평가를 위한 외국어 시험. ${name} 능력을 듣기·읽기·어휘·문법과 유형별 문제, 실전 모의고사로 대비합니다.`,
  };
}

function snultLang(name: string, id: string) {
  return {
    id: `snult-${id}`,
    slug: `snult-${id}`,
    name: `SNULT ${name}`,
    group: "FLEX_SNULT" as TestGroup,
    bonusTypes: ["LISTENING", "VOCAB"] as BonusType[],
    tagline: "대학원 · 기관 어학능력평가",
    description: `대학원, 기관, 외국어 능력평가를 준비하는 수험생을 위한 ${name} 실전 문제집과 모의고사를 제공합니다.`,
  };
}

export const tests: Test[] = [
  // ---------------- EMPLOYMENT ----------------
  {
    id: "versant",
    slug: "versant",
    name: "Versant",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "기업 전화·컴퓨터 말하기 평가",
    description:
      "Versant Speaking과 Listening 중심 과제를 100페이지 집중 구성으로 준비하는 C-BRIDGE Versant 문제집.",
    badges: ["직장인 추천", "말하기 집중"],
    priceOverride: "129,000원",
  },
  {
    id: "spa",
    slug: "spa",
    name: "SPA (기업 영어 면접)",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "기업 영어 인터뷰 평가",
    description:
      "SPA의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 100페이지에 집중 구성합니다.",
    badges: ["직장인 추천", "말하기 집중"],
    priceOverride: "129,000원",
  },
  // SAIL(Samsung AI Language Test)은 삼성그룹 사내 영어 Speaking 평가로 알려져 있으나
  // 외부 공개 정보가 제한적입니다. description은 "활용되는 것으로 알려진"처럼 단정하지 않는
  // 표현을 유지하고, C-BRIDGE가 삼성 또는 시험 운영기관과 제휴했다는 인상을 주지 않습니다.
  {
    id: "sail",
    slug: "sail",
    name: "SAIL",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "Samsung AI Language Test",
    description:
      "SAIL 영어 Speaking 평가를 경험 설명, 상황 대응, 의견 제시 등 다양한 Speaking 연습과 모의평가로 준비하는 C-BRIDGE 100P Self-Study 자료.",
    keywords: [
      "SAIL",
      "SAIL 시험",
      "SAIL 영어시험",
      "삼성 SAIL 시험",
      "Samsung AI Language Test",
      "SAIL Speaking",
      "SAIL 문제집",
      "SAIL 시험 준비",
    ],
    badges: ["기업 Speaking 평가", "말하기 집중"],
    priceOverride: "129,000원",
  },
  {
    id: "espt",
    slug: "espt",
    name: "ESPT",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "말하기 중심 영어능력시험",
    description:
      "ESPT의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    priceOverride: "80,000원",
  },
  {
    id: "teps-speaking",
    slug: "teps-speaking",
    name: "TEPS Speaking",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "공인 영어능력시험 말하기 평가",
    description:
      "TEPS Speaking의 말하기 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    priceOverride: "80,000원",
  },
  {
    id: "opic-english",
    slug: "opic-english",
    name: "OPIc 영어",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "컴퓨터 기반 영어 말하기 평가",
    description:
      "OPIc 영어의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    keywords: ["OPIc", "오픽", "OPIc 영어"],
    priceOverride: "80,000원",
  },
  {
    id: "opic-chinese",
    slug: "opic-chinese",
    name: "OPIc 중국어",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "컴퓨터 기반 중국어 말하기 평가",
    description:
      "OPIc 중국어의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    keywords: ["OPIc", "오픽", "OPIc 중국어"],
    priceOverride: "80,000원",
  },
  {
    id: "opic-japanese",
    slug: "opic-japanese",
    name: "OPIc 일본어",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "컴퓨터 기반 일본어 말하기 평가",
    description:
      "OPIc 일본어의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    keywords: ["OPIc", "오픽", "OPIc 일본어"],
    priceOverride: "80,000원",
  },
  {
    id: "opic-spanish",
    slug: "opic-spanish",
    name: "OPIc 스페인어",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "컴퓨터 기반 스페인어 말하기 평가",
    description:
      "OPIc 스페인어의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    keywords: ["OPIc", "오픽", "OPIc 스페인어"],
    priceOverride: "80,000원",
  },
  {
    id: "opic-vietnamese",
    slug: "opic-vietnamese",
    name: "OPIc 베트남어",
    group: "EMPLOYMENT",
    bonusTypes: ["SPEAKING"],
    tagline: "컴퓨터 기반 베트남어 말하기 평가",
    description:
      "OPIc 베트남어의 Speaking 평가를 중심으로 필요한 질문 유형과 답변 연습을 60페이지에 집중 구성합니다.",
    badges: ["말하기 집중"],
    keywords: ["OPIc", "오픽", "OPIc 베트남어"],
    priceOverride: "80,000원",
  },
  {
    id: "trade-english",
    slug: "trade-english",
    name: "무역영어 1급",
    group: "EMPLOYMENT",
    bonusTypes: ["VOCAB"],
    tagline: "수출입 무역 실무 영어 국가공인 자격",
    description:
      "수출입 업무에 쓰이는 무역 실무 영어 자격시험입니다. 신용장(L/C), 클레임(Claims) 등 무역 서류·용어 중심으로 대비합니다.",
    keywords: ["무역영어", "무역영어 1급", "Trade English", "L/C", "신용장"],
  },
  // ---------------- JAPANESE ----------------
  {
    id: "sjpt",
    slug: "sjpt",
    name: "SJPT",
    group: "JAPANESE",
    bonusTypes: ["SPEAKING"],
    tagline: "SJPT 일본어 말하기",
    description:
      "취업·승진·일본계 기업 평가를 위한 일본어 Speaking 집중 대비. 예상 질문부터 답변 구성, 표현, 실전 말하기까지 준비합니다.",
    levelOptions: ["처음 응시", "초급", "Level 3~4", "Level 5~6", "Level 7 이상"],
    featured: true,
    badges: ["말하기 집중", "자료가 부족한 시험 추천"],
  },
  {
    id: "bjt",
    slug: "bjt",
    name: "BJT",
    group: "OVERSEAS_EMPLOYMENT",
    bonusTypes: ["LISTENING", "VOCAB"],
    tagline: "비즈니스 일본어 커뮤니케이션 능력시험",
    description:
      "일본어 비즈니스 커뮤니케이션 능력시험. 실무 상황 중심의 청해·독해 문제를 연습합니다.",
    badges: ["직장인 추천"],
  },

  // ---------------- CHINESE ----------------
  {
    id: "bct",
    slug: "bct",
    name: "BCT",
    group: "CHINESE",
    bonusTypes: ["LISTENING", "VOCAB"],
    tagline: "비즈니스 중국어 능력시험",
    description: "중국어 비즈니스 커뮤니케이션 능력시험. 업무 상황 중심의 듣기·읽기 문제를 연습합니다.",
    badges: ["직장인 추천"],
  },
  {
    id: "tocfl",
    slug: "tocfl",
    name: "TOCFL",
    group: "CHINESE",
    bonusTypes: ["LISTENING", "VOCAB"],
    tagline: "대만식 중국어 능력시험",
    description: "대만에서 시행하는 중국어능력시험. 어휘, 독해, 청해를 레벨별로 준비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },

  // ---------------- FLEX / SNULT ----------------
  flexLang("영어", "english"),
  flexLang("일본어", "japanese"),
  flexLang("중국어", "chinese"),
  flexLang("프랑스어", "french"),
  flexLang("독일어", "german"),
  flexLang("스페인어", "spanish"),
  flexLang("러시아어", "russian"),
  snultLang("일본어", "japanese"),
  snultLang("중국어", "chinese"),
  snultLang("프랑스어", "french"),
  snultLang("독일어", "german"),
  snultLang("스페인어", "spanish"),
  snultLang("러시아어", "russian"),

  // ---------------- STUDY ABROAD ----------------
  {
    id: "toefl",
    slug: "toefl",
    name: "TOEFL",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "해외 대학·대학원 진학 영어시험",
    description:
      "해외 대학과 대학원 진학을 위한 영어시험. Reading·Listening·Speaking·Writing을 영역별로 충분히 연습합니다.",
    badges: ["가장 많이 선택"],
  },
  {
    id: "ielts",
    slug: "ielts",
    name: "IELTS",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "유학 · 이민 영어시험",
    description:
      "유학과 이민을 준비하는 수험생을 위한 시험. Academic과 General 과정에 맞춰 실전 문제와 Writing·Speaking 자료를 제공합니다.",
    badges: ["가장 많이 선택"],
  },
  {
    id: "pte-academic",
    slug: "pte-academic",
    name: "PTE Academic",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "컴퓨터 기반 학술 영어시험",
    description:
      "컴퓨터 기반 영어시험을 준비하는 분들을 위한 과정입니다. Speaking, Writing, Reading, Listening을 통합적으로 연습합니다.",
  },
  {
    id: "pte-core",
    slug: "pte-core",
    name: "PTE Core",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "캐나다 이민을 위한 PTE",
    description: "캐나다 이민을 목적으로 한 PTE Core 시험 대비. 실생활 중심 문항 유형을 연습합니다.",
    keywords: ["PTE Core", "피티이 코어"],
  },
  {
    id: "pte-express",
    slug: "pte-express",
    name: "PTE Express",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "미국 대학 지원을 위한 온라인 영어시험",
    description:
      "PTE Express Speaking, Listening, Reading, Writing을 충분한 문제량으로 준비하는 C-BRIDGE PTE Express 200P·300P 문제집.",
    keywords: [
      "PTE Express",
      "PTE Express 시험",
      "PTE Express 문제집",
      "PTE Express 미국 대학",
      "PTE Express Speaking",
      "PTE Express Writing",
      "PTE Express Reading",
      "PTE Express Listening",
      "PTE Express 공부",
      "PTE Express PTE Academic 차이",
    ],
  },
  {
    id: "ielts-general",
    slug: "ielts-general",
    name: "IELTS General Training",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "이민 · 취업을 위한 IELTS",
    description:
      "이민·취업을 목적으로 한 IELTS General Training 모듈 대비 과정입니다. Academic과 Reading·Writing 문항 구성이 다릅니다.",
    keywords: ["IELTS General", "아이엘츠 제너럴", "아이엘츠 이민"],
  },
  {
    id: "duolingo",
    slug: "duolingo",
    name: "Duolingo English Test",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "온라인 영어시험",
    description: "해외대학 지원을 준비하는 수험생을 위한 온라인 영어시험 대비 과정입니다.",
  },
  {
    id: "celpip",
    slug: "celpip",
    name: "CELPIP",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "캐나다 영주·시민권 영어시험",
    description:
      "캐나다 영주권과 시민권 신청을 위한 영어시험. General이 기본이며, 실생활 중심의 Listening·Speaking·Reading·Writing을 연습합니다.",
  },
  {
    id: "linguaskill",
    slug: "linguaskill",
    name: "Linguaskill",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "케임브리지 컴퓨터 기반 영어시험",
    description: "대학·기업에서 활용되는 케임브리지 컴퓨터 기반 영어능력시험 대비 자료를 제공합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "oopt",
    slug: "oopt",
    name: "OOPT (Oxford Online Placement Test)",
    group: "STUDY_ABROAD",
    bonusTypes: ["LISTENING", "VOCAB"],
    tagline: "컴퓨터 적응형 영어 배치고사",
    description:
      "대학 교환학생·어학연수 배치시험으로 활용되는 OOPT(Oxford Online Placement Test) 대비 자료입니다. Use of English와 Listening 중심으로 레벨 배치에 필요한 문제와 모의고사를 제공합니다.",
    keywords: ["OOPT", "Oxford Online Placement Test", "옥스포드 온라인 배치고사", "교환학생 배치시험"],
  },
  {
    id: "languagecert",
    slug: "languagecert",
    name: "LanguageCert",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "영국식 국제 영어시험",
    description: "유학·이민에 활용되는 영국 기반 국제 영어시험. 영역별 실전 문제와 모의고사를 제공합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "languagecert-academic",
    slug: "languagecert-academic",
    name: "LanguageCert Academic",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "호주 비자 목록 학술 영어시험",
    description:
      "호주 비자 목록에 오르는 학술 영어시험입니다. 인정 여부는 비자 유형과 학교마다 다르므로 지원 전 확인이 필요합니다.",
    keywords: ["LanguageCert", "랭귀지서트", "LanguageCert Academic"],
  },
  {
    id: "tcf-canada",
    slug: "tcf-canada",
    name: "TCF Canada",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "캐나다 이민 프랑스어 시험",
    description: "캐나다 이민을 위한 프랑스어 능력시험. Listening·Reading·Writing·Speaking을 연습합니다.",
  },
  {
    id: "tef-canada",
    slug: "tef-canada",
    name: "TEF Canada",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "캐나다 이민 프랑스어 시험",
    description: "캐나다 이민 및 시민권 신청을 위한 프랑스어 시험. 실전 문제와 모의고사를 제공합니다.",
  },
  {
    id: "testdaf",
    slug: "testdaf",
    name: "TestDaF",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "독일 대학 진학 독일어 시험",
    description: "독일 대학·대학원 진학을 위한 독일어 시험. 영역별 실전 문제와 모의고사를 제공합니다.",
  },
  // 제2외국어 공인 자격시험 4종 — TCF/TEF(캐나다 이민용)·TestDaF(독일 대학 진학용)와 달리
  // 특정 목적에 한정되지 않는 일반 공인 자격증(레벨 A1–C2 체계)입니다.
  {
    id: "delf-dalf",
    slug: "delf-dalf",
    name: "DELF · DALF",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "프랑스어 공인 자격시험",
    description:
      "France Éducation international이 주관하는 프랑스어 공인 자격시험. DELF(A1–B2)·DALF(C1–C2) 레벨별 Listening·Reading·Writing·Speaking 전 영역을 연습합니다.",
    keywords: ["DELF", "DALF", "DELF DALF", "프랑스어 자격증", "프랑스어 공인시험"],
  },
  {
    id: "goethe-zertifikat",
    slug: "goethe-zertifikat",
    name: "Goethe-Zertifikat",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "독일어 공인 자격시험",
    description:
      "Goethe-Institut이 주관하는 독일어 공인 자격시험. 레벨(A1–C2)별 Lesen·Hören·Schreiben·Sprechen 전 영역을 연습합니다.",
    keywords: ["Goethe-Zertifikat", "괴테 자격증", "독일어 자격증", "독일어 공인시험"],
  },
  {
    id: "dele",
    slug: "dele",
    name: "DELE",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "스페인어 공인 자격시험",
    description:
      "Instituto Cervantes가 주관하는 스페인어 공인 자격시험. 레벨(A1–C2)별 읽기·듣기·쓰기·말하기 전 영역을 연습합니다.",
    keywords: ["DELE", "DELE 시험", "스페인어 자격증", "스페인어 공인시험"],
  },
  {
    id: "torfl",
    slug: "torfl",
    name: "TORFL (ТРКИ)",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "러시아어 공인 자격시험",
    description:
      "러시아 교육부 산하 인증 기관이 주관하는 러시아어 공인 자격시험. 레벨(A1–C2)별 어휘·문법, 읽기, 듣기, 쓰기, 말하기 영역을 연습합니다.",
    keywords: ["TORFL", "ТРКИ", "러시아어 자격증", "러시아어 공인시험"],
  },
  {
    id: "cambridge-c1-advanced",
    slug: "cambridge-c1-advanced",
    name: "Cambridge C1 Advanced",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "유학·취업·해외 진학을 위한 고급 영어능력시험",
    description:
      "유학, 취업, 해외 진학에 폭넓게 활용되는 Cambridge C1 Advanced(CAE) 고급 영어능력시험입니다. Reading·Writing·Listening·Speaking 전 영역을 대비합니다.",
    keywords: ["Cambridge C1 Advanced", "CAE", "케임브리지 C1", "캠브리지 어드밴스드"],
  },
  {
    id: "sat",
    slug: "sat",
    name: "SAT",
    group: "STUDY_ABROAD",
    bonusTypes: ["WRITING"],
    tagline: "미국 대학 진학 SAT",
    description: "미국 대학 진학을 위한 SAT. 영어(Reading and Writing)와 수학을 각각 별도로 준비합니다.",
    keywords: ["SAT", "디지털 SAT", "SAT 영어", "SAT 수학"],
  },
  // ---------------- PROFESSIONAL ----------------
  {
    id: "oet",
    slug: "oet",
    name: "OET",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "의사 · 간호사 등 의료전문직 영어시험",
    description:
      "의료전문직을 위한 영어시험. 전문 어휘, 임상 상황, Case Study 중심의 Writing·Speaking 자료를 제공합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "oet-nursing",
    slug: "oet-nursing",
    name: "OET Nursing",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "간호사 영어시험",
    description:
      "간호사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 간호 임상 상황(case notes, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "oet-medicine",
    slug: "oet-medicine",
    name: "OET Medicine",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "의사 영어시험",
    description:
      "의사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 진료 상황(case notes, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "oet-pharmacy",
    slug: "oet-pharmacy",
    name: "OET Pharmacy",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "약사 영어시험",
    description:
      "약사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 약국 상황(복약 지도, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "oet-physiotherapy",
    slug: "oet-physiotherapy",
    name: "OET Physiotherapy",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "물리치료사 영어시험",
    description:
      "물리치료사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 재활 상황(치료 기록, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "oet-dentistry",
    slug: "oet-dentistry",
    name: "OET Dentistry",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "치과의사 영어시험",
    description:
      "치과의사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 진료 상황(case notes, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "oet-radiography",
    slug: "oet-radiography",
    name: "OET Radiography",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "방사선사 영어시험",
    description:
      "방사선사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 검사 상황(촬영 기록, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "oet-occupational-therapy",
    slug: "oet-occupational-therapy",
    name: "OET Occupational Therapy",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "작업치료사 영어시험",
    description:
      "작업치료사 직군을 위한 OET 대비 자료입니다. Reading·Listening은 공통이며, Writing·Speaking을 재활 상황(치료 기록, 환자 응대)에 맞춰 준비합니다.",
  },
  {
    id: "celban",
    slug: "celban",
    name: "CELBAN (셀반)",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "캐나다 간호 등록 영어",
    description:
      "캐나다 간호사 등록을 위한 영어시험입니다. 영주용 CELPIP, OET Nursing과도 형식과 제출 대상 기관이 다릅니다.",
    keywords: ["CELBAN", "셀반", "캐나다 간호 영어"],
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "telc-pflege",
    slug: "telc-pflege",
    name: "telc B1·B2 Pflege",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "독일 간호 독일어시험",
    description:
      "독일 간호 인력 등록을 위한 독일어시험입니다. OET와는 언어와 평가 기관이 다릅니다.",
    keywords: ["telc Pflege", "텔크 간호", "독일 간호 독일어", "B2 Pflege"],
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "epta",
    slug: "epta",
    name: "EPTA",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "조종사 · 항공 종사자 영어평가",
    description:
      "항공영어 Listening과 Speaking 과제를 중심으로 준비하는 직무 특화 100페이지 구성입니다.",
    badges: ["자료가 부족한 시험 추천"],
    priceOverride: "129,000원",
  },
  {
    id: "icao",
    slug: "icao",
    name: "ICAO English",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "항공 영어 말하기 · 이해능력",
    description: "항공 영어 말하기 및 이해 능력 평가. 관제·운항 상황 중심의 Speaking Scenario를 연습합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "toles",
    slug: "toles",
    name: "TOLES",
    group: "PROFESSIONAL",
    bonusTypes: ["WRITING", "PROFESSIONAL"],
    tagline: "국제 로펌 · 크로스보더 계약 영어시험",
    description:
      "국제 로펌과 크로스보더 계약 업무를 위한 법률 영어시험. 계약서 독해와 법률 문서 작성 중심으로 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "marlins",
    slug: "marlins",
    name: "MARLINS",
    group: "PROFESSIONAL",
    bonusTypes: ["SPEAKING", "PROFESSIONAL"],
    tagline: "해기사 · 선원 해사영어시험",
    description:
      "선원·크루즈 승무원을 위한 해사영어시험입니다. IMO 표준 해사통신용어(SMCP) 기반의 선내 상황별 듣기·말하기를 연습합니다.",
    keywords: ["MARLINS", "말린스", "해사영어", "선원 영어시험"],
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "topec",
    slug: "topec",
    name: "TOPEC",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "일본 병동 간호 영어시험",
    description:
      "일본 병동에서 사용하는 간호 실무 영어시험. 환자 응대와 임상 상황 중심의 회화를 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "nclex",
    slug: "nclex",
    name: "NCLEX (간호 면허)",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "미국 · 캐나다 간호 면허 본시험",
    description:
      "영어시험이 아닙니다. 미국·캐나다 간호 면허 본시험입니다. 시험 문항 유형에 맞춘 연습서로 임상 판단형 문제를 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "npte",
    slug: "npte",
    name: "NPTE (미국 물리치료사 면허)",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "미국 물리치료사 면허 국가시험",
    description:
      "영어시험이 아닙니다. 미국 물리치료사(PT) 면허를 위한 국가시험입니다. 환자 사례 기반 객관식 문항 유형에 맞춘 연습서로 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  // CPTE는 2026년 1월부터 기존 PCE(필기)와 주(州)별 임상시험을 통합한 캐나다의
  // 신규 단일 물리치료사 국가시험입니다. NPTE(미국)와 달리 구술(Oral) 섹션이
  // 있어 bonusTypes에 SPEAKING을 함께 둡니다.
  {
    id: "cpte",
    slug: "cpte",
    name: "CPTE (캐나다 물리치료사 면허)",
    group: "PROFESSIONAL",
    bonusTypes: ["SPEAKING", "PROFESSIONAL"],
    tagline: "캐나다 물리치료사 면허 국가시험",
    description:
      "영어시험이 아닙니다. 캐나다 물리치료사 면허를 위한 국가시험입니다. 객관식 Written Section과 구술·시나리오 기반 Oral Section 유형에 맞춘 연습서로 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "naplex",
    slug: "naplex",
    name: "NAPLEX (미국 약사 면허)",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "미국 약사 면허 국가시험",
    description:
      "영어시험이 아닙니다. 미국 약사(Pharmacist) 면허를 위한 국가시험입니다. 객관식·서술형 문항 유형에 맞춘 연습서로 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "elpac",
    slug: "elpac",
    name: "ELPAC (항공 관제 영어)",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "유럽 관제 · 항공 교신 영어평가",
    description:
      "유럽 관제·항공 교신 영어평가입니다. EPTA·Aviation English(FAA)와는 별개의 시험이며, 관제·교신 상황 중심으로 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "faa-english",
    slug: "faa-english",
    name: "Aviation English (FAA 교신)",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "미국 FAA 라디오 텔레포니 영어평가",
    description:
      "미국 FAA 라디오 텔레포니 영어평가입니다. EPTA·ICAO English와 목적이 다른 시험으로, 교신 상황 중심으로 대비합니다.",
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "aviation-radio-operator",
    slug: "aviation-radio-operator",
    name: "항공무선통신사",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "항공기 무선설비 운용 국가자격증",
    description:
      "영어시험이 아닙니다. 항공기 무선설비를 운용하기 위한 국가자격증입니다. 전파법규, 기초전파공학, 통신보안, 영어, 실기(포네틱코드) 영역을 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["항공무선통신사", "항공무선통신사 자격증", "항공무선통신사 교재", "무선통신사"],
    badges: ["자료가 부족한 시험 추천"],
  },
  {
    id: "land-radio-operator",
    slug: "land-radio-operator",
    name: "육상무선통신사",
    group: "PROFESSIONAL",
    bonusTypes: ["PROFESSIONAL"],
    tagline: "육상·선박 무선설비 운용 국가자격증",
    description:
      "영어시험이 아닙니다. 선박 등 육상 무선국의 무선설비를 운용하기 위한 국가자격증입니다. 전파법규, 기초전파공학, 통신보안 등 시험 범위를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["육상무선통신사", "육상무선통신사 자격증", "육상무선통신사 교재", "무선통신사"],
    badges: ["자료가 부족한 시험 추천"],
  },

  // ---------------- OVERSEAS_EMPLOYMENT ----------------
  {
    id: "jft-basic",
    slug: "jft-basic",
    name: "JFT-Basic",
    group: "OVERSEAS_EMPLOYMENT",
    bonusTypes: ["LISTENING", "VOCAB"],
    tagline: "일본 특정기능·취업을 위한 기초 일본어 시험",
    description:
      "일본 특정기능(SSW) 취업 비자를 위한 기초 일본어 능력시험입니다. 생활·업무 상황의 어휘와 독해·청해를 연습합니다.",
    keywords: ["JFT-Basic", "JFT 베이직", "일본 특정기능 시험", "SSW 일본어"],
  },
  {
    id: "eps-topik",
    slug: "eps-topik",
    name: "EPS-TOPIK",
    group: "OVERSEAS_EMPLOYMENT",
    bonusTypes: ["VOCAB"],
    tagline: "외국인 근로자의 한국 취업을 위한 한국어능력시험",
    description:
      "고용허가제(EPS)를 통해 한국 취업을 준비하는 외국인 근로자를 위한 한국어능력시험입니다. 생활·산업 현장 어휘와 독해·청해를 연습합니다.",
    keywords: ["EPS-TOPIK", "고용허가제 한국어시험", "외국인근로자 한국어시험"],
  },

  // ---------------- IMMIGRATION_VISA ----------------
  {
    id: "pte-home",
    slug: "pte-home",
    name: "PTE Home",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["SPEAKING"],
    tagline: "영국 비자·정착을 위한 Speaking & Listening 영어시험",
    description:
      "영국 비자 신청과 정착을 위한 PTE Home 시험입니다. Speaking과 Listening 중심으로 구성되며, Reading·Writing은 포함되지 않습니다.",
    levelOptions: ["A1", "A2", "B1"],
    keywords: ["PTE Home", "피티이 홈", "영국 비자 영어시험", "PTE Home A1", "PTE Home A2", "PTE Home B1"],
  },
  {
    id: "ielts-life-skills",
    slug: "ielts-life-skills",
    name: "IELTS Life Skills",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["SPEAKING"],
    tagline: "영국 가족비자·정착·시민권 등을 위한 영어시험",
    description:
      "영국 가족비자, 영주권, 시민권 신청 등에 활용되는 Speaking·Listening 중심의 생활 영어시험입니다.",
    levelOptions: ["A1", "A2", "B1"],
    keywords: ["IELTS Life Skills", "아이엘츠 라이프 스킬즈", "영국 가족비자 영어시험"],
  },
  {
    id: "trinity-gese",
    slug: "trinity-gese",
    name: "Trinity GESE",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["SPEAKING"],
    tagline: "영국 비자·정착을 위한 Speaking & Listening 시험",
    description:
      "영국 비자·정착 목적의 Trinity GESE 시험입니다. 1:1 대면 방식의 Speaking·Listening 평가로 구성됩니다.",
    keywords: ["Trinity GESE", "트리니티 GESE", "영국 비자 말하기 시험"],
  },
  {
    id: "trinity-ise",
    slug: "trinity-ise",
    name: "Trinity ISE",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["WRITING"],
    tagline: "영국 유학·취업·비자를 위한 4 Skills 영어시험",
    description:
      "영국 유학·취업·비자 목적의 Trinity ISE 시험입니다. Reading·Writing·Speaking·Listening 네 영역을 모두 평가합니다.",
    keywords: ["Trinity ISE", "트리니티 ISE", "영국 유학 영어시험"],
  },
  {
    id: "skills-for-english-ukvi",
    slug: "skills-for-english-ukvi",
    name: "Skills for English UKVI",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["WRITING"],
    tagline: "영국 비자 신청에 활용되는 UKVI 영어시험",
    description:
      "영국 비자 신청(SELT)에 활용되는 Skills for English UKVI 시험입니다. 목표 비자 유형에 따라 요구 레벨이 다릅니다.",
    keywords: ["Skills for English UKVI", "스킬즈포잉글리시", "UKVI SELT 시험"],
  },
  {
    id: "met",
    slug: "met",
    name: "MET",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["WRITING"],
    tagline: "유학·취업·이민 목적의 Michigan English Test",
    description:
      "유학, 취업, 이민을 목적으로 활용되는 Michigan English Test(MET) 대비 자료입니다. Listening·Reading·Writing·Speaking 전 영역을 연습합니다.",
    keywords: ["MET", "미시간영어", "Michigan English Test", "MET 문제집", "MET 호주"],
  },
  {
    id: "us-citizenship-test",
    slug: "us-citizenship-test",
    name: "U.S. Citizenship Test",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["SPEAKING"],
    tagline: "미국 시민권 인터뷰와 Civics 시험 대비",
    description:
      "미국 시민권 신청자를 위한 N-400 인터뷰와 Civics(역사·정부 상식) 시험 대비 자료입니다. 영어 읽기·쓰기·말하기 평가도 함께 포함됩니다.",
    keywords: ["U.S. Citizenship Test", "미국 시민권 시험", "Civics Test", "N-400 인터뷰"],
  },
  {
    id: "celpe-bras",
    slug: "celpe-bras",
    name: "CELPE-Bras",
    group: "IMMIGRATION_VISA",
    bonusTypes: ["SPEAKING", "WRITING"],
    tagline: "브라질 이민·유학을 위한 포르투갈어 공인시험",
    description:
      "CELPE-Bras의 필기(텍스트 생산 과제)와 구술(인터뷰) 영역을 중심으로 필요한 유형과 답변 연습을 100페이지에 집중 구성합니다.",
    badges: ["이민·유학 추천"],
    keywords: ["CELPE-Bras", "셀피브라스", "브라질 포르투갈어 시험", "포르투갈어 공인시험"],
    priceOverride: "129,000원",
  },

  // ---------------- PROFESSIONAL_GRAD ----------------
  {
    id: "lsat",
    slug: "lsat",
    name: "LSAT",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "법학전문대학원(Law School) 입학시험",
    description:
      "LSAT Logical Reasoning 180P, Reading Comprehension 90P, Argumentative Writing 30P와 실전 모의고사 3회, 추가 문제 33제를 포함한 C-BRIDGE LSAT Complete 300P.",
    keywords: [
      "LSAT",
      "LSAT 문제집",
      "LSAT Logical Reasoning",
      "LSAT Reading Comprehension",
      "LSAT Writing",
      "LSAT 모의고사",
      "LSAT 독학",
      "LSAT 170",
      "LSAT 문제",
      "LSAT 교재",
    ],
    priceOverride: "290,000원",
  },
  {
    id: "gre",
    slug: "gre",
    name: "GRE",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "대학원 진학 공인 입학시험",
    description:
      "GRE Verbal Reasoning 120P, Quantitative Reasoning 120P, Analytical Writing 60P와 실전 모의고사 3회, 추가 문제 33제를 포함한 C-BRIDGE GRE Complete 300P.",
    keywords: [
      "GRE",
      "GRE 문제집",
      "GRE Verbal",
      "GRE Quant",
      "GRE Writing",
      "GRE 모의고사",
      "GRE 독학",
      "GRE 교재",
    ],
    priceOverride: "290,000원",
  },
  {
    id: "gmat",
    slug: "gmat",
    name: "GMAT",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "경영전문대학원(MBA) 입학시험",
    description:
      "GMAT Quantitative Reasoning 100P, Verbal Reasoning 100P, Data Insights 100P와 실전 모의고사 3회, 추가 문제 33제를 포함한 C-BRIDGE GMAT Complete 300P.",
    keywords: [
      "GMAT",
      "GMAT 문제집",
      "GMAT Quant",
      "GMAT Verbal",
      "GMAT Data Insights",
      "GMAT 모의고사",
      "GMAT 독학",
      "GMAT 교재",
    ],
    priceOverride: "290,000원",
  },
  {
    id: "mcat",
    slug: "mcat",
    name: "MCAT",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "의학전문대학원(Medical School) 입학시험",
    description:
      "MCAT 4개 영역(Chemical/Physical, CARS, Biological, Psychological) 각 100P와 실전 모의고사 3회, 추가 문제 50제를 포함한 C-BRIDGE MCAT Complete 400P.",
    keywords: [
      "MCAT",
      "MCAT 문제집",
      "MCAT CARS",
      "MCAT Biology",
      "MCAT Chemistry",
      "MCAT Psychology",
      "MCAT 모의고사",
      "MCAT 교재",
    ],
    priceOverride: "390,000원",
  },
  {
    id: "dat",
    slug: "dat",
    name: "DAT",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "치의학전문대학원(Dental School) 입학시험",
    description:
      "DAT Natural Sciences 140P · PAT 90P · Reading 60P · Quantitative 60P와 실전 모의고사 3회, 추가 문제 40제를 포함한 C-BRIDGE DAT Complete 350P.",
    keywords: [
      "DAT",
      "DAT 문제집",
      "DAT PAT",
      "DAT Natural Sciences",
      "DAT 모의고사",
      "DAT 교재",
    ],
    priceOverride: "340,000원",
  },
  {
    id: "oat",
    slug: "oat",
    name: "OAT",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "검안학전문대학원(Optometry School) 입학시험",
    description:
      "OAT Survey of Natural Sciences 120P, Reading Comprehension 60P, Physics 90P, Quantitative Reasoning 80P와 실전 모의고사 3회, 추가 문제 40제를 포함한 C-BRIDGE OAT Complete 350P.",
    keywords: [
      "OAT",
      "OAT 문제집",
      "OAT Physics",
      "OAT Natural Sciences",
      "OAT 모의고사",
      "OAT 교재",
    ],
    priceOverride: "340,000원",
  },
  {
    id: "ucat",
    slug: "ucat",
    name: "UCAT",
    group: "PROFESSIONAL_GRAD",
    bonusTypes: ["WRITING"],
    tagline: "영국 의·치학계열 입학시험",
    description:
      "UCAT Verbal Reasoning 75P, Decision Making 75P, Quantitative Reasoning 75P, Situational Judgement 75P와 실전 모의고사 3회, 추가 문제 33제를 포함한 C-BRIDGE UCAT Complete 300P.",
    keywords: [
      "UCAT",
      "UCAT 문제집",
      "UCAT Situational Judgement",
      "UCAT Decision Making",
      "UCAT 모의고사",
      "UCAT 교재",
    ],
    priceOverride: "290,000원",
  },

  // ---------------- DATA_CERTIFICATION ----------------
  {
    id: "sqld",
    slug: "sqld",
    name: "SQLD (SQL 개발자)",
    group: "DATA_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "SQL과 데이터 모델링 자격시험",
    description:
      "SQL과 데이터 모델링을 문제풀이 중심으로 반복하는 Self-Study 구성입니다. SQL 기본부터 데이터 모델링까지 200P·300P 분량으로 준비합니다.",
    keywords: ["SQLD", "SQL개발자", "SQL 자격증", "데이터베이스 자격증"],
  },
  {
    id: "adsp",
    slug: "adsp",
    name: "ADsP (데이터분석 준전문가)",
    group: "DATA_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "데이터분석 준전문가 자격시험",
    description:
      "데이터 이해부터 분석 기획, 통계·데이터 분석까지 시험 범위를 반복 학습하는 Self-Study 구성입니다.",
    keywords: ["ADsP", "데이터분석 준전문가", "데이터 자격증"],
  },
  {
    id: "big-data-analysis",
    slug: "big-data-analysis",
    name: "빅데이터분석기사",
    group: "DATA_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "빅데이터 분석 국가기술자격",
    description:
      "빅데이터 분석 기획, 탐색, 모델링 및 결과 해석을 체계적으로 준비하는 Self-Study 구성입니다. 실기는 실제 작업형 환경과 평가 구조가 달라 현재는 필기 중심으로 제공합니다.",
    keywords: ["빅데이터분석기사", "빅데이터분석기사 필기", "데이터 국가기술자격"],
  },
  {
    id: "information-processing-engineer",
    slug: "information-processing-engineer",
    name: "정보처리기사",
    group: "DATA_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "소프트웨어·정보처리 국가기술자격",
    description:
      "소프트웨어 설계, 개발, 데이터베이스, 프로그래밍 언어, 정보시스템 구축을 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["정보처리기사", "정보처리기사 필기", "IT 자격증"],
  },
  {
    id: "information-security-risk-manager",
    slug: "information-security-risk-manager",
    name: "정보보호위험관리사",
    group: "DATA_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "정보보호 위험관리 자격시험",
    description:
      "정보보호 위험관리 체계, 위협·취약점 분석, 보안 대책 수립 등 시험 범위를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["정보보호위험관리사", "정보보호위험관리사 자격증", "정보보안 자격증"],
  },
  // ---------------- CLOUD_IT_CERTIFICATION ----------------
  {
    id: "aws-cloud-practitioner",
    slug: "aws-cloud-practitioner",
    name: "AWS Cloud Practitioner",
    group: "CLOUD_IT_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "AWS 클라우드 기초 자격시험",
    description:
      "AWS 클라우드 개념, 보안, 요금제, 핵심 서비스를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["AWS Cloud Practitioner", "AWS 자격증", "클라우드 자격증"],
    provider: "AWS",
  },
  {
    id: "aws-solutions-architect-associate",
    slug: "aws-solutions-architect-associate",
    name: "AWS Solutions Architect Associate",
    group: "CLOUD_IT_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "AWS 아키텍처 설계 자격시험",
    description:
      "AWS 아키텍처 설계, 복원력, 성능, 비용 최적화를 시나리오 기반 문제로 준비하는 Self-Study 구성입니다.",
    keywords: ["AWS Solutions Architect", "AWS SAA", "AWS 자격증"],
    provider: "AWS",
  },
  {
    id: "az-900",
    slug: "az-900",
    name: "AZ-900 (Microsoft Azure Fundamentals)",
    group: "CLOUD_IT_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "Microsoft Azure 기초 자격시험",
    description:
      "Azure 핵심 개념, 서비스, 거버넌스, 요금제를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["AZ-900", "Azure Fundamentals", "Azure 자격증"],
    provider: "Microsoft",
    availableTiers: ["STARTER", "COMPLETE"],
  },
  {
    id: "ai-900",
    slug: "ai-900",
    name: "AI-900 (Microsoft Azure AI Fundamentals)",
    group: "CLOUD_IT_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "Microsoft Azure AI 기초 자격시험",
    description:
      "AI·ML 기본 개념과 Azure AI 서비스를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["AI-900", "Azure AI Fundamentals", "AI 자격증"],
    provider: "Microsoft",
    availableTiers: ["STARTER", "COMPLETE"],
  },
  {
    id: "comptia-security-plus",
    slug: "comptia-security-plus",
    name: "CompTIA Security+",
    group: "CLOUD_IT_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "보안 실무 국제 자격시험",
    description:
      "네트워크 보안, 위협 대응, 암호화, 거버넌스 영역을 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["CompTIA Security+", "Security+", "보안 자격증"],
    provider: "CompTIA",
  },
  {
    id: "itil-foundation",
    slug: "itil-foundation",
    name: "ITIL Foundation",
    group: "CLOUD_IT_CERTIFICATION",
    bonusTypes: ["VOCAB"],
    tagline: "IT서비스관리 입문 국제 자격시험",
    description:
      "ITIL의 핵심 개념, 원칙, Practice를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["ITIL Foundation", "ITIL 자격증", "IT서비스관리 자격증"],
    availableTiers: ["STARTER", "COMPLETE"],
  },

  // ---------------- PROJECT_MANAGEMENT ----------------
  {
    id: "pmp",
    slug: "pmp",
    name: "PMP (Project Management Professional)",
    group: "PROJECT_MANAGEMENT",
    bonusTypes: ["VOCAB"],
    tagline: "프로젝트 관리 전문가 국제 자격시험",
    description:
      "프로젝트 관리 프로세스, 리더십, 비즈니스 환경 영역을 시나리오 문제 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["PMP", "PMP 자격증", "프로젝트 관리 자격증", "PMI"],
    provider: "PMI",
  },
  {
    id: "capm",
    slug: "capm",
    name: "CAPM (Certified Associate in Project Management)",
    group: "PROJECT_MANAGEMENT",
    bonusTypes: ["VOCAB"],
    tagline: "PMI 공인 입문 프로젝트 관리 자격시험",
    description:
      "프로젝트 관리 기본 개념과 프로세스를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["CAPM", "CAPM 자격증", "PMI 입문 자격증"],
    provider: "PMI",
    availableTiers: ["STARTER", "COMPLETE"],
  },
  {
    id: "prince2-foundation",
    slug: "prince2-foundation",
    name: "PRINCE2 Foundation",
    group: "PROJECT_MANAGEMENT",
    bonusTypes: ["VOCAB"],
    tagline: "PRINCE2 방법론 기초 자격시험",
    description:
      "PRINCE2의 원칙, 테마, 프로세스를 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["PRINCE2 Foundation", "PRINCE2 자격증", "프로젝트 관리 방법론"],
    availableTiers: ["STARTER", "COMPLETE"],
  },
  {
    id: "psm-1",
    slug: "psm-1",
    name: "PSM I (Professional Scrum Master I)",
    group: "PROJECT_MANAGEMENT",
    bonusTypes: ["VOCAB"],
    tagline: "Scrum.org 공인 스크럼 마스터 자격시험",
    description:
      "Scrum Guide 기반 원칙, 역할, 이벤트, 산출물을 문제풀이 중심으로 준비하는 Self-Study 구성입니다.",
    keywords: ["PSM I", "PSM1", "Professional Scrum Master", "스크럼 마스터 자격증"],
    provider: "Scrum.org",
    availableTiers: ["STARTER", "COMPLETE"],
  },

  // ---------------- SCHOOL ADMISSION ----------------
  {
    id: "iseb-pretest",
    slug: "iseb-pretest",
    name: "ISEB Pretest",
    group: "SCHOOL_ADMISSION",
    bonusTypes: ["VOCAB"],
    tagline: "영국 사립학교 11+·13+ 입학 사전시험",
    description:
      "영국 독립학교(사립학교) 11+·13+ 입학을 위한 ISEB Pretest를 English·Maths·Verbal Reasoning·Non-Verbal Reasoning 영역별 문제풀이로 준비하는 Self-Study 구성입니다.",
    keywords: ["ISEB Pretest", "ISEB 프리테스트", "영국 사립학교 입학시험", "11+ 시험", "13+ 시험"],
    badges: ["자료가 부족한 시험 추천"],
  },
  // 호주는 주(州)마다 선발시험 주관 기관과 구성이 다릅니다. 가장 많이 검색되는
  // NSW 셀렉티브 고등학교 배치시험을 기준으로 하고, 다른 주와 혼동하지 않도록
  // 설명에 명시합니다.
  {
    id: "selective-school-nsw",
    slug: "selective-school-nsw",
    name: "Selective School Test (NSW)",
    group: "SCHOOL_ADMISSION",
    bonusTypes: ["WRITING", "VOCAB"],
    tagline: "호주 뉴사우스웨일스(NSW) 셀렉티브 고등학교 배치시험",
    description:
      "호주 뉴사우스웨일스(NSW) 셀렉티브 고등학교 배치를 위한 시험입니다. Reading·Mathematical Reasoning·Thinking Skills·Writing 4개 영역별 문제풀이로 준비하는 Self-Study 구성입니다.",
    keywords: ["Selective School Test", "셀렉티브 스쿨 시험", "NSW 셀렉티브 고등학교", "호주 선발시험"],
    badges: ["자료가 부족한 시험 추천"],
  },
];

export function getTestBySlug(slug: string): Test | undefined {
  return tests.find((t) => t.slug === slug);
}

export function getTestsByGroup(group: TestGroup): Test[] {
  return tests.filter((t) => t.group === group);
}

export function getLevelOptions(test: Test): string[] {
  return test.levelOptions ?? GENERIC_LEVELS;
}

export const trendingTestIds = [
  "sjpt",
  "versant",
  "spa",
  "pte-academic",
  "celpip",
  "oet",
  "bct",
];
