import { renderSongcampCarpoolOg } from "@/lib/songcamp-carpool-og";

export const revalidate = 86400;
export const alt = "송캠프 카풀 — 1월 9일(토) 오전 10시, 연신내역·광화문 향린교회 앞 출발";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSongcampCarpoolOg("ko");
}
