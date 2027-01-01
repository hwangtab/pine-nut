import { renderSongcampCarpoolOg } from "@/lib/songcamp-carpool-og";

export const revalidate = 86400;
export const alt = "Song Camp Carpool — 10:00 AM, Saturday, January 9, from Yeonsinnae Station and Hyangrin Church near Gwanghwamun";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderSongcampCarpoolOg("en");
}
