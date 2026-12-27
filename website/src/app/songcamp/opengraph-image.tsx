import { renderSongcampOg } from "@/lib/songcamp-og";

export const revalidate = 86400;
export const alt = "풍천리 송캠프 — 2027년 1월 9일(토)–10일(일), 강원 홍천 풍천리";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSongcampOg("ko");
}
