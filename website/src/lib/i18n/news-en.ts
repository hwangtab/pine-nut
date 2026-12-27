import type { NewsItem, NewsSummary } from "@/data/news";

export type EnglishNewsCategory =
  | "Notice"
  | "Protest"
  | "Press Coverage"
  | "Solidarity";

export interface EnglishNewsItem {
  id: number;
  slug: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: EnglishNewsCategory;
  sourceUrl: string;
  sourceName: string;
  thumbnailUrl?: string;
  /**
   * 영문 번역이 존재하는지. 번역표는 slug로 키잉돼 있어, 관리자가 새로 등록한
   * 소식은 여기에 없다. 그 경우 한국어 원문이 en_US 메타와 함께 나가므로
   * 화면에서 "번역 준비 중"임을 밝혀야 한다.
   */
  isTranslated: boolean;
}

interface EnglishNewsTranslation {
  title: string;
  summary: string;
  content: string;
  category: EnglishNewsCategory;
}

const categoryMap: Record<NewsItem["category"], EnglishNewsCategory> = {
  공지: "Notice",
  집회: "Protest",
  언론보도: "Press Coverage",
  연대: "Solidarity",
};

const newsTranslations: Record<string, EnglishNewsTranslation> = {
  "pressian-elderly-residents-criminal-records": {
    title: "Why Did Elderly Pungcheon-ri Residents End Up with Criminal Records?",
    summary:
      "Seven residents in their 60s to 80s were indicted for refusing to leave during their opposition to the pumped-storage power plant, and prosecutors sought fines of 2 to 3 million KRW.",
    content: `Seven elderly residents of Pungcheon-ri, Hongcheon County, who have opposed the pumped-storage power plant, were indicted on charges of refusing to vacate and are now standing trial. Prosecutors requested fines ranging from 2 to 3 million KRW.

These residents, aged from their 60s to 80s, are the same villagers who have held weekly protests since 2019 demanding the cancellation of the project. After spending their entire lives with the pine nut forest, they now face criminal punishment simply for trying to defend the land that sustained them.

Residents of Pungcheon-ri have held about 690 regular protests since 2019. KHNP and Hongcheon County have continued to push the project forward, and after the Ministry of Trade, Industry and Energy issued its implementation approval notice in 2025, advance construction intensified the conflict even further.

The case shows how local voices can be sidelined in large state-backed development projects. It has also drawn criticism and solidarity from civil society groups across the country.`,
    category: "Press Coverage",
  },
  "ohmynews-pastor-tragedy": {
    title: "The Tragedy of Korea's Largest Pine Nut Region",
    summary:
      "Pastor Park Seong-yul, who has stood with villagers, describes the destruction now unfolding in Mt. Gari and Pungcheon-ri as construction advances.",
    content: `The area around Pungcheon-ri, known as one of Korea's leading pine nut producing regions, is facing a severe crisis because of the pumped-storage project. Pastor Park Seong-yul, who has supported the residents' struggle, visited the site and reported on the devastation already visible on Mt. Gari and in the village.

Pungcheon-ri has long relied on pine nut harvesting as a primary livelihood. The century-old pine forest is not only an economic base but the center of the village's history and culture. As relocation road and advance works proceed, thousands of pine trees have already been cut and the surrounding ecosystem is rapidly being damaged.

Park argues that this is not ordinary development. It is the uprooting of a community, a culture, and an ecological landscape built over generations. By sharing photographs and testimony from the site, he calls for far wider public attention to what is happening in Pungcheon-ri.`,
    category: "Press Coverage",
  },
  "hcsinmoon-approval-residents-backlash": {
    title: "Residents Strongly Oppose Government Approval of Hongcheon Pumped Storage Project",
    summary:
      "After the ministry's approval notice, residents of Pungcheon-ri warned that confrontation will deepen as the project moves ahead.",
    content: `After the Ministry of Trade, Industry and Energy issued its official implementation approval for the Hongcheon pumped-storage project, residents of Pungcheon-ri strongly protested. They say their opposition was completely ignored during the approval process.

With the approval in place, the Daewoo E&C consortium is set to begin a project worth 615.5 billion KRW over 84 months, while advance works such as access roads are already underway.

Residents have held weekly protests for nearly seven years since 2019. Their distrust deepened when promises made by the Hongcheon County governor to halt the project if residents opposed it were not kept. The approval notice has only intensified that anger.

Local concern is growing that once major construction begins, direct clashes between residents and contractors could follow unless meaningful dialogue is restored.`,
    category: "Press Coverage",
  },
  "ohmynews-nationwide-pumped-hydro-opposition": {
    title: "Calls Grow to Halt 15 New Pumped-Storage Projects Nationwide",
    summary:
      "Opposition is growing to new pumped-storage projects in 15 regions, including Hongcheon, with Pungcheon-ri becoming a symbolic case.",
    content: `Voices calling for a full halt to 15 new pumped-storage power plant projects across South Korea, including the one planned in Hongcheon, are growing louder. Environmental groups and resident organizations are questioning both the real need for the facilities and the scale of environmental damage they cause.

Opponents argue that pumped-storage plants are inefficient and require large-scale destruction during construction. In this broader national debate, Pungcheon-ri has emerged as one of the most symbolic cases because of the villagers' long and disciplined resistance.

More than 140 civic and environmental organizations have formed solidarity networks demanding a comprehensive review of new pumped-storage projects. They are also calling for energy policies that guarantee resident participation and reduce ecological harm.`,
    category: "Press Coverage",
  },
  "ohmynews-100-year-pine-forest": {
    title: "We Want to Protect the 100-Year Pine Forest, Wildlife, and Our Community",
    summary:
      "Residents say they are fighting to protect an old-growth pine nut forest, endangered wildlife habitat, and the village community built around it.",
    content: `Pungcheon-ri is home to a pine nut forest more than a century old. The forest is not only the basis of local livelihoods through pine nut harvesting but also habitat for endangered wildlife such as the goral.

Residents warn that if the pumped-storage power plant is built, large sections of the forest will be destroyed and construction noise, vibration, and dust will severely affect everyday life and health. They point out that even before full construction, 2,256 pine trees were already felled during relocation road works.

For villagers, the pine forest is not scenery. It is life itself. Their culture of pine nut gathering and the bonds of the community were formed around these trees. This report highlights that the struggle is not a simple NIMBY reaction but a fight to protect ecology, livelihood, and community.`,
    category: "Press Coverage",
  },
  "ikpnews-village-festival": {
    title: "A Village Festival for Residents Fighting the Pumped-Storage Plant",
    summary:
      "After years of struggle, residents held a concert and village gathering in the pine forest to heal and reaffirm community ties.",
    content: `On July 12, 2025, residents of Pungcheon-ri held a concert and village festival in the pine forest. After more than seven years of resisting the pumped-storage power plant, the gathering became a rare moment to set down the burden of struggle and share time together.

Residents were joined by activists and supporters from around the country. Music filled the forest, and the protest site briefly transformed into a space of healing and solidarity.

The event was designed to help repair the emotional wounds built up during years of protests, indictments, and repeated confrontation. It showed that the Pungcheon-ri struggle is not only a campaign of opposition, but also a collective effort to protect a living community.`,
    category: "Press Coverage",
  },
  "womennews-goral-sighting": {
    title: "We Saw Gorals Here: Residents Speak About Wildlife in Hongcheon",
    summary:
      "Residents say they have repeatedly seen endangered gorals near the planned project site, raising serious ecological concerns.",
    content: `Residents reported sightings of endangered gorals near the planned pumped-storage power plant site in Hongcheon. They say the area has long been home not only to gorals but to many species of wildlife.

The goral is legally protected in South Korea as a first-grade endangered species and a natural monument. Villagers warn that major earthworks would damage this habitat and push wildlife out of the area.

Pungcheon-ri is ecologically significant because of its pine forest and the range of species living there. Residents question whether the environmental impact assessment properly reflected this value and argue that the project's ecological legitimacy must be re-examined.`,
    category: "Press Coverage",
  },
  "newsis-pine-trees-felled": {
    title: "Thousands of Pine Trees Felled for Relocation Road Linked to Hongcheon Project",
    summary:
      "Thousands of pine trees were cut for road construction linked to the pumped-storage project, triggering controversy because it began before final approval.",
    content: `In October 2024, thousands of pine trees began to be cut for relocation road construction linked to the Hongcheon pumped-storage project. The logged area reached 10.96 hectares, including 2,256 pine trees, directly damaging the livelihood base of the village.

One of the biggest controversies was that the logging began before the Ministry of Trade, Industry and Energy issued the project's implementation approval. Residents and environmental groups condemned the work as premature and procedurally unjustified.

Many of the felled trees were decades old, with some more than 100 years old. For residents, the destruction of the forest is not just economic loss but the dismantling of a shared way of life built around the pine nut woods.`,
    category: "Press Coverage",
  },
  "newsis-police-confrontation-county-office": {
    title: "Residents Opposing the Hongcheon Plant Face Police at County Office",
    summary:
      "In July 2024, residents protesting the project faced police during a tense confrontation inside Hongcheon County Hall.",
    content: `On July 22, 2024, residents opposing the Hongcheon pumped-storage power plant confronted police on the second floor of Hongcheon County Hall. They had come to demand a halt to the project, and tensions escalated when police were deployed.

Residents accused Hongcheon County of ignoring their consistent opposition and breaking earlier promises to stop the project if the village objected. With riot police present and elderly villagers caught in the middle, the incident became a stark symbol of how severe the conflict had become.

The confrontation drew public attention and reinforced the sense that the dispute over the pumped-storage project had entered a dangerous and highly polarized phase.`,
    category: "Press Coverage",
  },
  "ohmynews-youth-direct-action": {
    title: "Youth Direct Action Calls for Full Cancellation of the Hongcheon Plant",
    summary:
      "Youth climate activists visited Pungcheon-ri and called for the complete cancellation of the pumped-storage project.",
    content: `Youth Direct Action, a youth environmental group, visited Pungcheon-ri and issued a statement calling for the complete cancellation of the pumped-storage power plant. Their visit showed that the struggle has grown beyond a local dispute into an intergenerational environmental movement.

The group argued that large-scale projects that destroy ecosystems cannot be treated as genuine solutions in an era of climate crisis. They called instead for alternatives centered on renewables, efficiency, and environmental justice.

By listening directly to residents and seeing the pine forest themselves, the young activists added new energy to the campaign. Their solidarity signaled that the future generation also sees Pungcheon-ri as part of a larger national question about energy policy and environmental protection.`,
    category: "Press Coverage",
  },
  "khan-logging-resumes-december-2026": {
    title: "The Forest Is Cut Again After Eight Years of Opposition: Logging Resumes at the Pungcheon-ri Site",
    summary:
      "KHNP resumed felling pine trees near the planned lower dam site before dawn on December 14. The joint committee suspected that dam construction itself had begun and condemned the move.",
    content: `Logging resumed on December 14 at the site of the Hongcheon Pungcheon-ri pumped-storage power plant, drawing outrage from residents and environmental groups. According to the joint committee for cancelling the project, pine trees were felled before dawn near the planned lower dam site. The committee suspected that work had moved beyond the relocation road to the dam itself.

Residents, farmers' associations, labor groups, religious organizations and environmental groups issued statements in protest. The Hongcheon joint council said that 95 percent of villagers had signed a statement of opposition and held about 690 protests, yet their will had still not been accepted, and condemned the logging. The Hongcheon Farmers' Association said Pungcheon-ri would be submerged and more than 110,000 trees cut down, and demanded an immediate halt to logging and construction.

KHNP is pushing ahead with the 600MW project, aiming for completion by 2032, and said it would finish the logging by the end of the month. It insists the project is being pursued lawfully under the national power supply plan and with Hongcheon County's own request to host it, and promised to strengthen communication with residents.

Earlier, Minister Kim Seong-hwan visited Pungcheon-ri on July 4 and asked KHNP to suspend work for a month while procedural concerns were reviewed. On August 5, however, he told residents that there was no illegality serious enough to stop the project and that halting it would leave nearly 300 billion KRW in sunk costs.`,
    category: "Press Coverage",
  },
  "yna-logging-halt-demanded-december-2026": {
    title: "Surprise Logging at Hongcheon Pumped-Storage Site: Labor and Farmers Demand a Halt",
    summary:
      "Labor and farmers' groups, including the Korean Confederation of Trade Unions' Gangwon headquarters, condemned the surprise logging on December 15 and demanded that construction stop.",
    content: `The Korean Confederation of Trade Unions' Gangwon headquarters issued a statement on December 15 saying that KHNP had carried out surprise logging along the road near the planned lower dam from 6:30 a.m. the previous day, even though the overwhelming majority of residents oppose the project and have fought it for years.

Labor and farmers' groups demanded an immediate halt and a full review of the project. They criticized KHNP for pushing construction ahead without dialogue while the pine forest that sustains residents' livelihoods is being cut down.`,
    category: "Press Coverage",
  },
  "yna-civic-groups-cancel-december-2026": {
    title: "Gangwon Civic Groups Demand Cancellation of the Hongcheon Plant Destroying Residents' Home",
    summary:
      "As logging continued, Chuncheon civic groups issued statements calling for the project to be cancelled and for the government to answer whether alternatives were reviewed.",
    content: `As logging continued at the Pungcheon-ri pumped-storage site despite residents' opposition, civic groups across Gangwon Province called for the project to be cancelled.

The Chuncheon Citizens' Solidarity said on December 17 that policy goals such as responding to the climate crisis and pursuing an energy transition cannot justify forcing a single region and its residents to sacrifice everything. It demanded that the government answer responsibly why the plant must be built at the cost of Pungcheon-ri's pine forest and residents' lives, and whether alternatives were fully reviewed. It warned that this approach to state projects will not remain a Hongcheon problem alone.

Chuncheon Action Solidarity criticized the government and KHNP for destroying residents' home despite eight years of desperate appeals. On December 16, the Gangwon Action Coalition, the residents' opposition committee, the Hongcheon joint council and the Hongcheon Farmers' Association held a press conference in front of Hongcheon County Hall and demanded an immediate halt to logging and construction and a direct response from the president.`,
    category: "Press Coverage",
  },
  "pressian-logging-resumed-resistance-december-2026": {
    title: "\"Does Pungcheon-ri Belong to the President or the Minister?\" Resistance Grows as Construction Resumes",
    summary:
      "After logging resumed, resistance from residents and civil society intensified. KHNP said it would finish the logging by the end of December.",
    content: `As full-scale logging began in Pungcheon-ri, where residents have opposed the pumped-storage power plant for eight years, resistance from villagers and civil society is growing.

KHNP resumed logging on the morning of December 18 at the planned lower dam site. Work had briefly stopped on December 14 when residents and the opposition committee strongly protested after discovering it, but full logging began again on December 18. KHNP said it would complete all related logging by the end of the month.

At the presidential office in Seoul the same day, Christian groups held a press conference calling for the project's cancellation. Speakers said the pine trees belong to Pungcheon-ri, and that the government, which should protect the forest, the ecosystem and residents, is instead cutting the forest down.`,
    category: "Press Coverage",
  },
  "nocutnews-christian-press-conference-december-2026": {
    title: "Surprise Logging at Pungcheon-ri Site: Residents and Churches Escalate Fight for Cancellation",
    summary:
      "The Gangwon Christian Council and other groups held an emergency press conference in front of the presidential office on December 18, demanding an immediate halt to logging and cancellation of the plant.",
    content: `Residents of Pungcheon-ri and church groups, who have opposed the pumped-storage power plant in Hongcheon, held an emergency press conference in front of the presidential office on December 18 and demanded an immediate halt to logging and cancellation of the project.

The Gangwon Christian Council, the group With Those Who Suffer, and the Pungcheon-ri opposition committee criticized the government for forcing logging on the forest and ecosystem it should protect. They called for the logging to stop and for the entire project to be cancelled.`,
    category: "Press Coverage",
  },
  "khan-minister-no-illegality-august-2026": {
    title: "Minister Says No Illegality Found at Pungcheon-ri Plant; Construction Set to Resume",
    summary:
      "On August 5, Minister Kim Seong-hwan told residents he could not find illegality sufficient to stop construction, according to reports.",
    content: `Minister Kim Seong-hwan met residents opposing the Pungcheon-ri pumped-storage power plant on August 5 and said he could not confirm any illegality that would justify halting construction, according to reports.

The minister had visited Pungcheon-ri on July 4 and asked KHNP to pause work for a month while procedural concerns were reviewed, but within a month the government concluded that construction should resume. It judged that there was no procedural defect or illegality serious enough to stop the project, and that halting it would leave nearly 300 billion KRW in sunk costs.

Residents, who have demanded cancellation for eight years, responded strongly.`,
    category: "Press Coverage",
  },
  "news-2026-07-04-mzq0c5": {
    title: "Minister Kim Seong-hwan: \"We Will Examine Alleged Illegality\" — Asks for One-Month Halt to Hongcheon Plant Work",
    summary:
      "Minister Kim Seong-hwan visited Pungcheon-ri on July 4 and ordered a temporary halt to work on the pumped-storage power plant, saying he would look into whether the approval process broke the law.",
    content: `Minister Kim Seong-hwan visited Pungcheon-ri in Hongcheon on July 4 and called for a temporary halt to construction of the pumped-storage power plant. "I will examine whether there were any illegal acts in the process," he said.

The minister met about 80 residents at the Pungcheon-ri village hall that morning, after visiting the site where the lower reservoir would submerge the village. He asked KHNP, the project operator, to suspend construction for one month while the legality of the site-selection process is reviewed, and promised to explain the results to residents a month later.

Residents told the minister that it was not too late to stop, and urged him to act. The Hongcheon Pungcheon-ri project is a state project worth about 1.7 trillion KRW, building a 600MW plant on a 1.53 million square metre site. Residents have opposed it for eight years since 2019, citing damage to the ecosystem and pine nut forest and a non-democratic decision process.

One resident, Ahn Ok-sun (71), said the village had been split into two camps because of the plant, and asked the minister to save the trees and the forest so the community can live in harmony again. Another said the pine forest was the villagers' "lifespan and granary", and that removing their workplace was like telling them to die. Another pointed to endangered species in the area, including leopard cats, otters, martens and flying squirrels.

Chae Hyo-jeong, a Green Party official, said the site the minister visited was one of massive ecological destruction, and asked why a massive construction project should cut down old-growth trees in an era of climate crisis. Park Seong-yul, head of the opposition committee, said residents had not known about the 2019 bid and that the county had promised not to proceed if residents opposed it.`,
    category: "Press Coverage",
  },
  "news-2026-07-04-475ncc": {
    title: "Minister Asks for One-Month Halt to Hongcheon Plant to Examine Alleged Illegality",
    summary:
      "Minister Kim Seong-hwan visited the Pungcheon-ri village hall on July 4, said the site did not seem suitable for the plant, and asked for construction to stop for a month while procedures are checked.",
    content: `Minister Kim Seong-hwan visited the Pungcheon-ri village hall in Hwacheon-myeon on July 4, inspected the construction site, and told residents that the location did not seem suitable for a pumped-storage power plant. He said that even a minister could not halt a project that had already advanced so far, but that he would examine whether there were illegal acts from the start of the project, and asked for construction to stop for one month while the process is reviewed. He promised to announce the results to residents a month later.

Residents said the project should never have been pursued, pointing to the sudden downgrading of a Grade 1 ecological site to Grade 2 or 3, and to plans to cut about 120,000 old trees, including century-old pines, destroying habitat for endangered species. They also said residents had been deceived over a promised water supply and over the 2019 bid, which they had not known about.

Residents have held weekly rallies in front of the county office demanding cancellation of the project.`,
    category: "Press Coverage",
  },
  "news-2026-07-04-kv0t9l": {
    title: "Hongcheon Plant Work Halted — Climate Ministry Says It Will Review Alleged Illegality for a Month",
    summary:
      "Minister Kim Seong-hwan visited the Hongcheon site on July 4 and met residents who oppose the plant, saying construction would stop for a month while procedural concerns are examined.",
    content: `The Hongcheon pumped-storage power plant is set to be halted for a month. The ministry in charge said, in light of opposition from residents and civic groups, that it would spend a month checking whether procedures were unlawful.

Minister Kim Seong-hwan visited Pungcheon-ri in Hwacheon-myeon on the morning of July 4 with KHNP president Kim Hoe-cheon, inspected the construction site, and met residents who demand cancellation for about two hours. Residents said the county applied to host the project in 2019 despite strong opposition, and that lowering a Grade 1 ecological area to Grade 2 and other environmental review issues showed procedural illegality, so work should stop now.

The minister replied that because the implementation plan had already been approved, the minister could not decide to withdraw it, but that he shared residents' concerns about environmental destruction and would halt construction for a month to examine procedural problems. KHNP and Hongcheon County said they were preparing alternatives while considering what a temporary halt would mean.`,
    category: "Press Coverage",
  },
  "news-2026-07-06-vry671": {
    title: "\"Reviewing Illegality\" — Uproar Over Halt to Hongcheon Pumped-Storage Construction",
    summary:
      "The climate ministry asked KHNP to suspend work for a month while the project's procedures are reviewed. Minister Kim said he would invite residents to hear the results.",
    content: `The Ministry of Trade, Industry and Energy's order to temporarily halt the Hongcheon Pungcheon-ri pumped-storage project has opened a new phase after eight years.

Minister Kim Seong-hwan visited the Pungcheon-ri village hall on July 4 and met about 80 residents and civic activists, with KHNP president Kim Hoe-cheon also present. After listening for about an hour and a half, he said he would examine whether the project procedures were unlawful within a month. He asked KHNP to pause work, including the relocation road, for a month, and promised to invite residents to government offices to explain the review's findings.

"The first button seems to have been fastened wrong," the minister said. "This seems like a place where it should never have been done in the first place." He added that a legally approved procedure is not easy to reverse, even for a president.

The project is worth about 1.74 trillion KRW and would build a 600MW plant on a 1.53 million square metre site by 2032. Relocation road work began in March 2024, and from this April tree felling and access road construction were under way on the plant site. Residents have opposed the project for eight years since 2019.

Park Seong-yul, head of the opposition committee, called on the county to use its own authority to review the project's public interest, citing a recent case in which Hanam City rejected an electricity substation project for lack of local acceptance.`,
    category: "Press Coverage",
  },
  "news-2026-07-16-frgtc2": {
    title: "Why Residents Gather at the Hongcheon Pumped-Storage Site",
    summary:
      "A Chuncheon MBC broadcast from July 16, 2026, following the 705th Gangwon Life and Peace Prayer Meeting and the 19th \"We Are Trees\" action, capturing the pain of residents who have fought the plant for eight years.",
    content: `This is a Chuncheon MBC broadcast from July 16, 2026, following the 705th Gangwon Life and Peace Prayer Meeting and the 19th "We Are Trees" action. It captures the pain of residents who have struggled against the pumped-storage power plant for eight years. The video opens with an investigative report on Pungcheon-ri.

The broadcast visited the village hall, the pine nut forest, and the prayer meeting, recording why residents have opposed the project since the 2019 decision and how their daily lives have changed. It also captures the 705th prayer meeting and the 19th "We Are Trees" action.`,
    category: "Press Coverage",
  },
  "news-2026-07-16-imtmn6": {
    title: "Joining the \"We Are Trees\" Campaign Against the Hongcheon Plant",
    summary:
      "Writer Choi Hyung-mi reflects on Pungcheon-ri as a place of learning, where a Grade 1 ecological designation acts as a brake on development.",
    content: `People gather in Pungcheon-ri from across the country. Whenever the "We Are Trees" campaign is held, Pungcheon-ri becomes not just a village but a place of learning. To me, Pungcheon-ri is a school. It makes me see familiar things anew and ask questions again.

I travel more than three hours by subway and bus to get there, but the road is rest for me. I arrived at Pungcheon-ri on June 30 and headed toward the planned upper dam site. Walking through the valley, residents told me that contractors had been moving fish from the valley for days — work costing tens of millions of KRW, described as "ecological protection". Residents smiled bitterly: "How many moved fish will survive? It is just a show." When construction proceeds, otters and freshwater snails that live only in clear water will disappear.

Pastor Park Seong-yul pointed to the ridge and said the whole area is Grade 1 in ecological and natural value. "When construction began, they said this was a place that could be developed. When we strongly demanded a new survey, it was rated Grade 1. Everyone believed the plant would be stopped." Grade 1 is a brake on development: where endangered species live, vegetation is diverse, or the landscape is outstanding, conservation and restoration take priority.

Choi Hyung-mi is a scholar of women's studies and author of a book on Vandana Shiva.`,
    category: "Press Coverage",
  },
  "news-2026-08-20-mepc3c": {
    title: "To Minister Kim Seong-hwan",
    summary:
      "A video from Saeal Media asking whether Minister Kim Seong-hwan takes the residents' eight-year struggle lightly, after he disappointed them following his July 4 visit.",
    content: `https://youtu.be/l_vkkHb-nx0

On July 4, Minister Kim Seong-hwan visited residents of Pungcheon-ri, Hongcheon, who have fought the pumped-storage power plant for eight years to protect the pine nut forest. At the meeting, the minister said the area seemed unsuitable for the plant and promised to examine for a month whether the project process involved illegality.

Residents took great comfort in his words and waited a month with high expectations. But on August 5, when he met them again at the Han River Flood Control Office, the minister disappointed them, shocking the residents. Saeal Media's video records the two meetings and the residents and supporters who deepened their resolve despite the minister's betrayal.`,
    category: "Press Coverage",
  },
};

export function translateNewsItemToEnglish(item: NewsItem): EnglishNewsItem {
  const translated = newsTranslations[item.slug];

  return {
    id: item.id,
    slug: item.slug,
    title: translated?.title ?? item.title,
    summary: translated?.summary ?? item.summary,
    content: translated?.content ?? item.content,
    date: item.date,
    category: translated?.category ?? categoryMap[item.category],
    sourceUrl: item.sourceUrl,
    sourceName: item.sourceName,
    thumbnailUrl: item.thumbnailUrl,
    isTranslated: Boolean(translated),
  };
}

/** 본문이 빠진 목록·이전글/다음글용 형태. 화면은 제목·요약만 그린다. */
export type EnglishNewsSummary = Omit<EnglishNewsItem, "content">;

export function translateNewsSummaryToEnglish(item: NewsSummary): EnglishNewsSummary {
  const translated = newsTranslations[item.slug];

  return {
    id: item.id,
    slug: item.slug,
    title: translated?.title ?? item.title,
    summary: translated?.summary ?? item.summary,
    date: item.date,
    category: translated?.category ?? categoryMap[item.category],
    sourceUrl: item.sourceUrl,
    sourceName: item.sourceName,
    thumbnailUrl: item.thumbnailUrl,
    isTranslated: Boolean(translated),
  };
}

export function translateNewsSummariesToEnglish(
  items: NewsSummary[],
): EnglishNewsSummary[] {
  return items.map(translateNewsSummaryToEnglish);
}
