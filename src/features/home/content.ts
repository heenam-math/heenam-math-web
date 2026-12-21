/**
 * 메인 화면 문구·이미지. 브로셔와 와이어프레임 문구를 그대로 옮겼다.
 * TODO(ADM-08): 관리자 '문구·이미지 수정'이 생기면 서버 값으로 교체한다.
 *
 * 교재 사진: src/assets/books 에 파일을 넣고, 이 파일 위에서 import 해서 image 에 넣는다.
 *   예) import etudes from '../../assets/books/etudes.webp'  →  image: etudes
 */

/** 메인 영상(PUB-01). public/videos/main.mp4 에 파일을 넣으면 음소거·반복 자동재생된다. */
export const heroMedia = {
  videoSrc: '/videos/main.mp4',
  /** 영상 로딩 전·데이터 절약 모드에서 보여줄 대표 이미지 */
  posterSrc: '/images/main-poster.jpg',
}

/** 강사소개 대표 강의영상(PUB-03). 유튜브 주소를 넣으면 보인다. */
export const lectureVideoUrl = ''

export const heroCopy = {
  eyebrow: '2028학년도 새 수능을 위한',
  titleLines: ['수학에', '선율을 더하다'],
  /** [앞, 강조, 뒤] */
  subLines: [
    ['개념의 수립은 ', '정직', '하게!'],
    ['사고의 힘은 ', '강', '하게!'],
    ['문제의 해결은 ', '우아', '하게!'],
  ],
} as const

/** 2028 새 수능 특징 (PUB-02) */
export const features = [
  '문제독해 & 조건추출 훈련',
  '추론과 문제풀이 논리',
  '낯선 상황에서의 해석',
  '빠르고 효율적인 계산논리',
]

/** 강사 약력 (PUB-03) */
export const biography: Array<{ mark?: '現' | '前'; text: string }> = [
  { mark: '現', text: '메가스터디 러셀 고3/N수' },
  { mark: '現', text: '도서출판 마더텅 수능수학 온라인 해설 대표강사' },
  { mark: '現', text: '최희남 수학연구소(출판 및 온라인 강의) 대표' },
  { mark: '前', text: '이투스 청솔학원 대입 단과 최다수강생 보유/최단기 마감(2017-2021)' },
  { mark: '前', text: 'ETOOS 주관 TCS 강사프로그램 평가 1위' },
  { mark: '前', text: '대치명인학원, 특목고 전문 평촌설연고 학원' },
  { text: '이화여자대학교 사범대학 수학교육과 졸업' },
]

type BookImage = { src: string; alt: string }

/** 아뜰리에 4단계 (PUB-04) */
export const curriculumSteps: Array<{ period: string; name: string; description: string; image?: BookImage }> = [
  { period: 'Step1. 구축·연습 [1-2월]', name: 'Etude 에튀드', description: '기출분석을 통한 수능 실전개념과 풀이도구 완성' },
  {
    period: 'Step2. 적용·체화 [3-6월]',
    name: 'Polonaise 폴로네즈',
    description: '실전개념과 풀이루틴을 고난도 기출에 적용·체화하며 문제 해결력 확장',
  },
  {
    period: 'Step3. 확장·대응 [7-8월]',
    name: 'Scherzo 스케르초',
    description: '고퀄리티 4점 N제로 취약유형과 변별 주제를 집중공략하여 문제 대응력 강화',
  },
  { period: 'Step4. 실전·완성 [9-11월]', name: 'Concerto 콘체르토', description: '실전 모의고사로 수능 실전력을 완성하고 약점을 보완' },
]

/** 특강 (PUB-04) */
export const specialPrograms: Array<{
  badge: string
  name: string
  englishName: string
  descriptionLines: string[]
  images: BookImage[]
}> = [
  {
    badge: '1·2월 특강',
    name: '수능수학 카덴차',
    englishName: 'CADENZA',
    descriptionLines: ['4점 변별문항 주제별 집중공략'],
    images: [],
  },
  {
    badge: '6월 · 9월 평가원 분석 특강',
    name: '평가원 소나티네',
    englishName: 'SONATINE',
    descriptionLines: [
      '6월: 평가원 출제 의도 및 신유형 분석 · 학습 전략 점검',
      '9월: 실전 출제 경향 분석 · 수능까지의 학습 방향 재설계',
    ],
    images: [],
  },
  {
    badge: 'EBS 연계 특강',
    name: 'EBS 소나티네',
    englishName: 'SONATINE',
    descriptionLines: ['수능특강 · 수능완성 핵심 문항 풀이 및 연계 포인트 집중 분석'],
    images: [],
  },
]

/** 살롱 관리프로그램 (PUB-05). 예시 이미지는 image 에 넣으면 보인다. */
export const salonPrograms: Array<{ badge: string; text: string; image?: BookImage }> = [
  { badge: '관리 1', text: '강복노트 + 개별 오답노트 + 수업필기노트 + 복습영상으로 완전학습' },
  { badge: '관리 2', text: '매주 주간지 콘텐츠 + 과제 플랜 알림장 제공' },
  { badge: '관리 3', text: '1:1 무료 클리닉 & 24시간 질의응답 시스템' },
]

/** 교재 갤러리 (PUB-06) */
export const books: Array<{ name: string; caption: string; image?: BookImage }> = [
  { name: 'Etudes 에튀드', caption: 'Step1 · 1-2월' },
  { name: 'Polonaises 폴로네즈', caption: 'Step2 · 3-6월' },
  { name: 'Scherzi 스케르초', caption: 'Step3 · 7-8월' },
  { name: 'Concerto 콘체르토', caption: 'Step4 · 9-11월' },
  { name: 'Cadenza 카덴차', caption: '1·2월 특강' },
  { name: '평가원 소나티네 (6월)', caption: '6월 평가원 분석 특강' },
  { name: '평가원 소나티네 (9월)', caption: '9월 평가원 분석 특강' },
  { name: 'EBS 소나티네', caption: 'EBS 연계 특강' },
]
