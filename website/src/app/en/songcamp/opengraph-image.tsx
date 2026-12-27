import { renderSongcampOg } from "@/lib/songcamp-og";

export const revalidate = 86400;
export const alt = "Pungcheon-ri Song Camp — January 9–10, 2027, Pungcheon-ri, Hongcheon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSongcampOg("en");
}
