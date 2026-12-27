/**
 * 풍천리 투쟁의 공용 사실 상수.
 *
 * 숫자가 홈·스토리·카드뉴스·petition·press·OG·DB 문구에 흩어져 있어
 * 한 곳만 고치면 다른 곳이 옛 숫자로 남는 문제가 반복됐다.
 * 새 문구는 가능하면 이 파일의 값을 참조한다.
 *
 * 갱신 기준일: 2026년 12월 (12월 14일 하부댐 예정지 벌목 재개 보도 반영)
 */

export const MOVEMENT_AS_OF = "2026년 12월";

/**
 * 사이트 전체가 함께 쓰는 마지막 사실 확인일. 푸터·개인정보처리방침·
 * 콘텐츠 기준일을 갱신할 때는 이 값만 바꾸면 된다.
 * (public/llms.txt는 정적 파일이라 별도로 같은 날짜를 맞춘다.)
 */
export const MOVEMENT_AS_OF_DATE_ISO = "2026-12-27";
export const MOVEMENT_AS_OF_DATE_KO = "2026년 12월 27일";
export const MOVEMENT_AS_OF_DATE_EN = "December 27, 2026";

export const MOVEMENT = {
  /** 첫 집회가 열린 해. 연차 표기는 이 해를 1년째로 센다. */
  startYear: 2019,
  /** 2019~2026년 = 8년째. 해가 바뀌면 올린다. */
  struggleYears: 8,
  /**
   * 정기 집회 횟수. 2026-12-15 공동대책위·경향·연합 보도 기준 "690여 차례".
   * 반대위 기도회 기준 705차와는 집계 주체가 다르므로 섞어 쓰지 않는다.
   */
  protestCount: "690여",
  organizations: "148",
  /** 환경영향평가서 기준 훼손 예상 수목 전체(잣나무만 세는 숫자가 아니다). */
  treesPlanned: "11만 1,999",
  /** 위 11만 1,999그루 가운데 잣나무. 강원도민일보 2026-11-19 기획기사 기준. */
  pinesPlanned: "49,739",
  treesCutOnRoad: "2,256",
  households: "51",
  forestArea: "1,800",
  siteArea: "153",
  totalCost: "1조 7,429억",
  constructionCost: "6,155억",
  capacity: "600MW",
} as const;

export const MOVEMENT_EN = {
  asOf: "December 2026",
  struggleYears: 8,
  protestCount: "690+",
  organizations: "148+",
  treesPlanned: "111,999",
  households: "51",
  forestArea: "1,800",
  siteArea: "153",
  totalCost: "KRW 1.7429 trillion",
  constructionCost: "KRW 615.5 billion",
  capacity: "600MW",
} as const;

/** 2026년 12월 기준 투쟁 연차 문구 */
export const STRUGGLE_YEARS_LABEL = `${MOVEMENT.struggleYears}년째`;
export const STRUGGLE_YEARS_EN = `${MOVEMENT_EN.struggleYears} years on`;
