import { timelineEvents as koreanSeed, type TimelineEvent } from "@/data/timeline";

export type EnglishTimelineCategory =
  | "Meetings"
  | "Protest"
  | "Legal"
  | "Solidarity"
  | "Other";

export interface EnglishTimelineEvent {
  id: number;
  date: string;
  year: number;
  title: string;
  description: string;
  category: EnglishTimelineCategory;
  imageUrl?: string;
  imageAlt?: string;
}

interface EnglishTimelineTranslation {
  date: string;
  title: string;
  description: string;
  category: EnglishTimelineCategory;
  imageAlt?: string;
}

const categoryMap: Record<TimelineEvent["category"], EnglishTimelineCategory> = {
  회의: "Meetings",
  집회: "Protest",
  법률: "Legal",
  연대: "Solidarity",
  기타: "Other",
};

const timelineTranslations: Record<number, EnglishTimelineTranslation> = {
  1: {
    date: "Summer 2019",
    title: "KHNP Selects Seven Candidate Sites; Hongcheon Applies to Host",
    description:
      "Korea Hydro & Nuclear Power selected seven candidate regions for new pumped-storage plants. Hongcheon County applied with Pungcheon-ri as the target area, placing the village directly in the path of large-scale development.",
    category: "Other",
  },
  2: {
    date: "March 2019",
    title: "Residents File Complaints; County Governor Promises to Stop if Residents Oppose",
    description:
      "After learning of the project, residents filed civil complaints. The Hongcheon County governor promised that the project would stop if villagers opposed it, a promise residents say was later broken.",
    category: "Meetings",
  },
  3: {
    date: "April 17, 2019",
    title: "Hongcheon County Pushes Through Resident Briefing Despite Opposition",
    description:
      "Even amid strong local resistance, Hongcheon County went ahead with a public briefing on the pumped-storage project, intensifying distrust among residents.",
    category: "Meetings",
  },
  4: {
    date: "April 19, 2019",
    title: "Overnight Sit-In and a Second Promise from the Governor",
    description:
      "Residents began an overnight sit-in. The county governor again promised to respect residents' wishes, but that promise, too, was not kept.",
    category: "Protest",
  },
  5: {
    date: "2019",
    title: "Residents Form Opposition Committee and Begin Weekly Protests",
    description:
      "Villagers formally created the Pungcheon-ri Pumped-Storage Opposition Committee and launched weekly demonstrations, marking the beginning of a struggle now in its eighth year.",
    category: "Protest",
    imageAlt: "Pungcheon-ri residents protesting the pumped-storage power plant in 2019",
  },
  6: {
    date: "May 2021",
    title: "Preferred Developer Selected",
    description:
      "A preferred operator for the Hongcheon pumped-storage project was selected, moving the project into a more concrete phase despite local opposition.",
    category: "Other",
  },
  7: {
    date: "February 2022",
    title: "Public Preliminary Feasibility Review Passes",
    description:
      "The project passed a public preliminary feasibility review. Residents criticized the process for failing to properly reflect environmental damage and community opposition.",
    category: "Legal",
  },
  8: {
    date: "August 2022",
    title: "Youth Direct Action Visits and Joins in Solidarity",
    description:
      "Youth climate activists visited Pungcheon-ri and publicly joined the struggle, helping expand its visibility across generations.",
    category: "Solidarity",
  },
  9: {
    date: "2022",
    title: "Environmental Impact Consultation Completed",
    description:
      "The environmental review process was completed, but residents and environmental groups argued that major issues such as forest destruction and wildlife habitat loss were not properly addressed.",
    category: "Other",
  },
  10: {
    date: "May 2023",
    title: "Planned Project Zone Officially Designated",
    description:
      "The planned project zone for the Hongcheon pumped-storage power plant was officially designated and announced, escalating residents' opposition.",
    category: "Legal",
  },
  11: {
    date: "October 2023",
    title: "Gangwon Green Party Issues Official Statement of Opposition",
    description:
      "The Gangwon Green Party released an official statement opposing the project and highlighting its environmental and social consequences.",
    category: "Solidarity",
  },
  12: {
    date: "July 22, 2024",
    title: "Police Confrontation on the Second Floor of Hongcheon County Hall",
    description:
      "Residents faced police inside Hongcheon County Hall, and riot police were deployed. The scene became a symbol of how far the conflict had escalated.",
    category: "Protest",
    imageAlt: "Residents confronting police at Hongcheon County Hall in July 2024",
  },
  13: {
    date: "October 2024",
    title: "Logging Begins: 2,256 Pine Trees Cut for Relocation Road",
    description:
      "Logging began for the relocation road, affecting 10.96 hectares and 2,256 pine trees before full implementation approval was even issued.",
    category: "Other",
    imageAlt: "Pine trees being felled for relocation road construction",
  },
  14: {
    date: "July 12, 2025",
    title: "Concert and Village Festival Held in the Pine Forest",
    description:
      "Residents and supporters gathered in the pine forest for a concert and village festival intended to heal collective wounds and reaffirm solidarity.",
    category: "Solidarity",
    imageAlt: "Supporters gathered at the pine forest village event in 2025",
  },
  15: {
    date: "August 18, 2025",
    title: "Daewoo E&C Consortium Selected as Main Contractor",
    description:
      "The Daewoo E&C consortium was chosen to build the project, worth 615.5 billion KRW, pushing the conflict into a new phase.",
    category: "Other",
  },
  16: {
    date: "August 29, 2025",
    title: "Ministry Issues Implementation Approval Notice",
    description:
      "The Ministry of Trade, Industry and Energy officially approved the project, sharpening tensions between residents, authorities, and solidarity groups.",
    category: "Legal",
    imageAlt: "Pungcheon-ri residents at a press conference in front of the planning commission",
  },
  17: {
    date: "September 2025",
    title: "Advance Works Begin on Access and Relocation Roads",
    description:
      "After official approval, advance construction began, directly affecting the village and surrounding landscape.",
    category: "Other",
  },
  18: {
    date: "November 2025",
    title: "Seven Residents in Their 60s to 80s Are Indicted",
    description:
      "Seven elderly residents were indicted on charges of refusing to vacate, deepening the human cost of the conflict.",
    category: "Legal",
    imageAlt: "Residents of Pungcheon-ri receiving a civic award",
  },
  19: {
    date: "Late 2025",
    title: "Weekly Protest Count Passes 680",
    description:
      "The residents' weekly protest reached more than 680 gatherings, demonstrating extraordinary persistence over more than six years.",
    category: "Protest",
    imageAlt: "A solidarity rally marking the 672nd prayer meeting and protest",
  },
  20: {
    date: "January 2026",
    title: "Main Construction Begins — An 84-Month Project",
    description:
      "In January 2026, main construction on the Hongcheon pumped-storage power plant began. Work is now expanding beyond the relocation road into the dam sites, threatening irreversible change to the village and the surrounding forest.",
    category: "Other",
  },
  23: {
    date: "July 4, 2026",
    title: "Climate and Environment Minister Visits Pungcheon-ri",
    description:
      "Minister Kim Seong-hwan visited Pungcheon-ri, said the project should never have been pursued here, and promised to review procedural concerns. He asked KHNP to suspend construction for one month.",
    category: "Meetings",
  },
  24: {
    date: "July 6, 2026",
    title: "Construction Halted for One Month as Residents Demand Cancellation",
    description:
      "Construction was suspended at the government's request. Residents called for the project to be cancelled, but the government said huge sunk costs and credibility concerns made a full review difficult.",
    category: "Other",
  },
  25: {
    date: "November 2026",
    title: "623 Artists and Cultural Workers and 126 Citizens — 748 People — Call for Cancellation",
    description:
      "A total of 748 people — 623 artists and cultural workers and 126 citizens — issued a joint statement calling for the cancellation of the Pungcheon-ri pumped-storage power plant and delivered it to the presidential office.",
    category: "Solidarity",
  },
  26: {
    date: "November 26, 2026",
    title: "National Environmental Emergency Council Sends Appeal to Government",
    description:
      "The joint opposition committee, together with religious and environmental groups, formed a national environmental emergency council and sent a letter to the presidential office and the Ministry of Climate, Energy and Environment urging review of large development projects and a construction halt.",
    category: "Solidarity",
  },
  27: {
    date: "December 12, 2026",
    title: "Minister Promises a Working-Level Consultative Body",
    description:
      "Minister Kim Seong-hwan replied to the council, saying he shared the urgency of preventing irreversible ecological damage and would listen closely to civil society. He promised to appoint a director-level official and form a working-level consultative body to seek alternatives together.",
    category: "Meetings",
  },
  28: {
    date: "December 14, 2026",
    title: "Logging Resumes at the Lower Dam Site — Two Days After the Minister's Promise",
    description:
      "KHNP resumed felling pine trees near the planned lower dam site before dawn on December 14. The joint committee suspected that work on the dam itself had begun beyond the relocation road. KHNP said it would finish the logging by the end of the month. Residents expressed outrage that logging began right after the minister promised a consultative body.",
    category: "Protest",
    imageAlt: "Felled pine trees near the planned lower dam site, December 14, 2026",
  },
  29: {
    date: "December 16–18, 2026",
    title: "Farmers, Workers, Civic Groups and Churches Speak Out",
    description:
      "Farmers and labor groups demanded an immediate halt to logging. On December 16 the regional action coalition, the residents' committee and the joint committee held a press conference in front of Hongcheon County Hall. Civic groups issued statements on December 17, and Christian groups held an emergency press conference in front of the presidential office on December 18.",
    category: "Solidarity",
    imageAlt: "Residents and civic groups at a press conference in front of Hongcheon County Hall, December 16, 2026",
  },
  30: {
    date: "December 22–25, 2026",
    title: "Solidarity Concerts and Christmas Worship Continue the Resistance",
    description:
      "Solidarity concerts were held near Gyeongbokgung Palace on December 22–23, and a Christmas joint worship service in solidarity with Pungcheon-ri took place on December 25.",
    category: "Solidarity",
  },
  21: {
    date: "As of December 2026",
    title: "The Struggle Continues with Support from 148 Organizations",
    description:
      "Eight years on, weekly protests have reached about 690. As logging proceeds at the lower dam site in December 2026, 148 organizations nationwide stand in solidarity with Pungcheon-ri, turning the issue into a national question of ecology, democracy, and residents' rights.",
    category: "Solidarity",
  },
  22: {
    date: "August 5, 2026",
    title: "Minister Tells Residents He Will Press Ahead With Construction",
    description:
      "The Pungcheon-ri residents' committee met Minister Kim Seong-hwan, but the minister said he could not stop the project and would continue to push it forward. The government's stated grounds were that there was no clear legal defect in the process, that county-level consultation procedures had been followed, that the project could not be halted for about 300 billion KRW in sunk costs, and that the Forest Service had effectively agreed to the forest land conversion. For residents who had demanded cancellation for eight years, it was effectively a notice that construction would proceed.",
    category: "Meetings",
  },
};

// 번역표는 시드 파일의 id로 작성돼 있지만, **DB의 id는 시드 id와 다르다.**
// 시드가 두 번 삽입되면서 실제 행은 22번부터 시작하고, 그 뒤 관리자가 추가한
// 항목까지 섞였다. id로 조회하면 단 한 건도 맞지 않아 영문 페이지가 통째로
// 한국어로 나갔다. id 대신 한국어 제목으로 잇는다 — DB 재삽입에도 견딘다.
//
// 제목이 바뀌면 그 항목은 자연히 번역 없음으로 떨어지는데, 그게 맞는 동작이다.
// 본문만 수정된 경우에는 제목 번역까지 버리지 않도록 필드 단위로 판정한다.
const translationByTitle = new Map<
  string,
  { translation: EnglishTimelineTranslation; seed: TimelineEvent }
>();
for (const seed of koreanSeed) {
  const translation = timelineTranslations[seed.id];
  if (translation) translationByTitle.set(seed.title, { translation, seed });
}

export function translateTimelineEventToEnglish(
  event: TimelineEvent,
): EnglishTimelineEvent {
  const matched = translationByTitle.get(event.title);
  const translated = matched?.translation;
  // 본문이 번역 시점 원문 그대로일 때만 번역 본문을 쓴다(수정됐으면 한국어 폴백).
  const descriptionFresh = matched ? matched.seed.description === event.description : false;
  // date·imageAlt도 관리자가 고칠 수 있다. 바뀌었는데 번역표의 옛 표기를 그대로
  // 쓰면 한국어와 영문이 서로 다른 날짜를 보여준다.
  const dateFresh = matched ? matched.seed.date === event.date : false;
  const imageAltFresh = matched ? matched.seed.imageAlt === event.imageAlt : false;

  return {
    id: event.id,
    date: translated && dateFresh ? translated.date : event.date,
    year: event.year,
    title: translated?.title ?? event.title,
    description:
      translated && descriptionFresh ? translated.description : event.description,
    category: translated?.category ?? categoryMap[event.category],
    imageUrl: event.imageUrl,
    imageAlt: translated && imageAltFresh ? translated.imageAlt : event.imageAlt,
  };
}

export function translateTimelineEventsToEnglish(
  events: TimelineEvent[],
): EnglishTimelineEvent[] {
  return events.map(translateTimelineEventToEnglish);
}
