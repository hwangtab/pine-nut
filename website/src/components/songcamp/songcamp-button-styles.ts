// 송캠프 페이지의 주요/보조 버튼 공용 스타일.
// 검정 배경 버튼은 굵은 검정 테두리·그림자와 섞여 시인성이 떨어지므로,
// 주요 액션은 핑크 배경 + 검정 글자로 분리한다.
const BTN_BASE =
  "inline-flex items-center justify-center gap-2 border-[3px] border-[#111] font-bold text-[#111] shadow-[5px_5px_0_0_#111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#111] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5CE1E6] focus-visible:ring-offset-2";

export const SONGCAMP_BTN_PRIMARY = `${BTN_BASE} bg-[#FF4D8D] hover:bg-[#FF3B80] active:bg-[#E62E6E]`;

export const SONGCAMP_BTN_SECONDARY = `${BTN_BASE} bg-[#FFF8E8] hover:bg-[#FFE24A] active:bg-[#FFE24A]`;

export const SONGCAMP_BTN_DISABLED =
  "disabled:border-[#111]/40 disabled:bg-[#E8E2D2] disabled:text-[#111]/60 disabled:shadow-none disabled:hover:translate-x-0 disabled:hover:translate-y-0";
