export interface GalleryPhoto {
  id: number;
  title: string;
  url: string;
  credit: string;
  description: string;
}

export interface EditableGalleryPhoto {
  [key: string]: string;
  id: string;
  title: string;
  url: string;
  credit: string;
  description: string;
}

export const GALLERY_SECTION_ORDER = [
  "beauty",
  "struggle",
  "solidarity",
  "cta",
] as const;

export const defaultBeautyPhotos = [
  {
    id: "1",
    title: "드론으로 본 풍천리 전경",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535387_std.jpg",
    credit: "오마이뉴스",
    description: "가리산 자락에 자리한 풍천리 마을의 항공 촬영 사진",
  },
  {
    id: "2",
    title: "100년 잣나무숲",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003499236_std.jpg",
    credit: "오마이뉴스",
    description: "전국 최고 품질의 잣을 생산하는 풍천리 잣나무숲",
  },
  {
    id: "3",
    title: "하부댐 건설 예정 지역",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535386_std.jpg",
    credit: "오마이뉴스",
    description: "양수발전소 하부댐으로 수몰될 위기의 풍천리 계곡",
  },
];

export const defaultStrugglePhotos = [
  {
    id: "4",
    title: "주민들의 거리 집회 (2019)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116512855285_l.jpg",
    credit: "풍천리양수발전소반대대책위 / 프레시안",
    description: "2019년 양수발전소 건설 반대를 외치는 풍천리 주민들",
  },
  {
    id: "5",
    title: "시내 거리 행진 (2019)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116584845825_l.jpg",
    credit: "풍천리양수발전소반대대책위 / 프레시안",
    description: "2019년 양수발전소 건립 철회를 요구하는 시내 집회",
  },
  {
    id: "6",
    title: "홍천군청 경찰 대치 (2024)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/nisi20240722_0001608612_web.jpg",
    credit: "뉴시스",
    description: "2024년 7월 홍천군청에서 경찰과 대치하는 주민들",
  },
  {
    id: "7",
    title: "농성장 철거 (2020)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116580311974_l.jpg",
    credit: "풍천리양수발전소반대대책위 / 프레시안",
    description: "2020년 홍천군청 인근 농성장이 철거되는 모습",
  },
  {
    id: "8",
    title: "가리산 훼손 현장",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535385_std.jpg",
    credit: "오마이뉴스",
    description: "이설도로 공사로 훼손되고 있는 56번 도로 부근 가리산",
  },
  {
    id: "9",
    title: "드론 촬영 댐 계획 부지",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116565874407_l.jpg",
    credit: "풍천리양수발전소반대대책위 / 프레시안",
    description:
      "드론으로 촬영한 댐 건설 계획 부지. 이설도로 공사로 벌목된 산이 보인다",
  },
  {
    id: "10",
    title: "마을 반대 플래카드",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535384_std.jpg",
    credit: "오마이뉴스",
    description:
      "'댐 2개 양수발전소가 관광자원? 아무도 믿지 않을 거짓말!' 풍천리 마을 플래카드",
  },
  {
    id: "16",
    title: "하부댐 예정지 벌목 재개 (2026.12)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-khan.jpg",
    credit: "공동대책위 제공 / 경향신문",
    description:
      "2026년 12월 14일 하부댐 예정지 인근에서 잣나무들이 베어져 쓰러져 있다.",
  },
  {
    id: "17",
    title: "벌목 뒤 남은 잣나무 숲 (2026.12)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-pressian.jpg",
    credit: "프레시안",
    description:
      "하부댐 예정지 인근 벌목 현장. 베어낸 나무 사이로 잣나무들이 남아 있다.",
  },
];

export const defaultSolidarityPhotos = [
  {
    id: "11",
    title: "대통령실 앞 기자회견 (2025.6)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535381_std.jpg",
    credit: "오마이뉴스",
    description:
      "2025년 6월 10일 대통령실 앞에서 열린 양수발전소 건설반대 기자회견",
  },
  {
    id: "12",
    title: "국정기획위 기자회견 (2025.8)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535382_std.jpg",
    credit: "오마이뉴스",
    description:
      "2025년 8월 1일 국정기획위원회 앞 기자회견장의 풍천리 주민들",
  },
  {
    id: "13",
    title: "강원생명평화기도회 (2025.8)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535383_std.jpg",
    credit: "오마이뉴스",
    description:
      "2025년 8월 22일 강원생명평화기도회에 모인 연대 참가자들",
  },
  {
    id: "14",
    title: "시민공모전 대상 수상 (2025.10)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116494078758_l.jpg",
    credit: "프레시안 (손가영 기자)",
    description:
      "한국내셔널트러스트 '이곳만은 지키자' 시민공모전에서 대상을 수상한 주민들",
  },
  {
    id: "15",
    title: "672차 결의대회 (2025.10)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111117101271238_l.png",
    credit: "풍천리양수발전소반대대책위 / 프레시안",
    description:
      "672차 강원생명평화기도회 및 양수발전소·송전탑 백지화 결의대회",
  },
  {
    id: "18",
    title: "홍천군청 앞 기자회견 (2026.12)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261216-county-press-conference-yna.jpg",
    credit: "강원공동행동 제공 / 연합뉴스",
    description:
      "2026년 12월 16일 홍천군청 앞에서 열린 강원각계시민사회 긴급 기자회견. '한수원은 벌목과 착공을 중단하라'는 현수막이 걸려 있다.",
  },
];

export const englishBeautyPhotos = [
  {
    id: "1",
    title: "Aerial view of Pungcheon-ri",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535387_std.jpg",
    credit: "OhmyNews",
    description: "A drone photograph of the mountain village of Pungcheon-ri.",
  },
  {
    id: "2",
    title: "Century-old pine nut forest",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003499236_std.jpg",
    credit: "OhmyNews",
    description: "The pine nut forest that provides both livelihood and habitat.",
  },
  {
    id: "3",
    title: "Area threatened by lower dam construction",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535386_std.jpg",
    credit: "OhmyNews",
    description: "The valley that would be submerged if the project goes ahead.",
  },
];

export const englishStrugglePhotos = [
  {
    id: "4",
    title: "Residents' protest in 2019",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116512855285_l.jpg",
    credit: "Pressian",
    description: "Residents protesting against the project in the early phase of the struggle.",
  },
  {
    id: "5",
    title: "Street march in town",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/2025111116584845825_l.jpg",
    credit: "Pressian",
    description: "A public march demanding the withdrawal of the plant plan.",
  },
  {
    id: "6",
    title: "Police confrontation at county hall",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/nisi20240722_0001608612_web.jpg",
    credit: "Newsis",
    description: "Residents confronting police at Hongcheon County Hall in July 2024.",
  },
  {
    id: "16",
    title: "Logging resumes at the lower dam site (Dec 2026)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-khan.jpg",
    credit: "Joint opposition committee / Kyunghyang Shinmun",
    description: "Felled pine trees near the planned lower dam site on December 14, 2026.",
  },
  {
    id: "17",
    title: "Pines left standing after logging (Dec 2026)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-pressian.jpg",
    credit: "Pressian",
    description: "A logged slope near the lower dam site, with standing pines behind it.",
  },
];

export const englishSolidarityPhotos = [
  {
    id: "7",
    title: "Press conference in front of the presidential office",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535381_std.jpg",
    credit: "OhmyNews",
    description: "Supporters and residents calling for the cancellation of new pumped-storage plants.",
  },
  {
    id: "8",
    title: "Press conference at the national planning commission",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535382_std.jpg",
    credit: "OhmyNews",
    description: "Residents speaking publicly after the implementation approval process escalated.",
  },
  {
    id: "9",
    title: "Prayer gathering and solidarity event",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535383_std.jpg",
    credit: "OhmyNews",
    description: "National supporters joining the residents in solidarity.",
  },
  {
    id: "18",
    title: "Emergency press conference at Hongcheon County Hall (Dec 2026)",
    url: "https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261216-county-press-conference-yna.jpg",
    credit: "Gangwon Action Coalition / Yonhap News",
    description:
      "Civic groups and residents at Hongcheon County Hall on December 16, 2026, demanding a halt to logging and construction.",
  },
];

export const photoFields = [
  { key: "title" as const, label: "제목" },
  { key: "url" as const, label: "이미지 URL", type: "url" as const },
  { key: "credit" as const, label: "출처" },
  { key: "description" as const, label: "설명", type: "textarea" as const },
];

export const englishPhotoFields = [
  { key: "title" as const, label: "Title" },
  { key: "url" as const, label: "Image URL", type: "url" as const },
  { key: "credit" as const, label: "Credit" },
  { key: "description" as const, label: "Description", type: "textarea" as const },
];

export function toGalleryPhoto(
  item: EditableGalleryPhoto,
  index: number,
): GalleryPhoto {
  return {
    id: item.id ? Number(item.id) : index + 1,
    title: item.title,
    url: item.url,
    credit: item.credit,
    description: item.description,
  };
}
