import type { SongcampLocale } from "./songcamp";

export interface SongcampFaqItem {
  q: string;
  a: string;
}

export interface SongcampCopy {
  pageTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  path: string;
  langSwitch: { label: string; href: string };
  hero: {
    eyebrow: string;
    title: string;
    tagline: string;
    lead: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;
    motifTop: string;
    motifCenter: string;
    motifBottom: string;
    posterLine: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    stats: { value: string; label: string }[];
    linkLabel: string;
    linkHref: string;
  };
  program: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; body: string }[];
    note: string;
  };
  how: {
    eyebrow: string;
    title: string;
    cards: { label: string; title: string; body: string; points: string[] }[];
    bannerTitle: string;
    bannerBody: string;
  };
  flow: {
    eyebrow: string;
    title: string;
    days: { label: string; title: string; body: string; tags: string[] }[];
    note: string;
  };
  practical: {
    eyebrow: string;
    title: string;
    cards: { title: string; body: string }[];
    deadlineLabel: string;
    deadlineValue: string;
    deadlineNote: string;
  };
  after: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: { tag: string; title: string; body: string; meta?: string; linkLabel?: string }[];
    note: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: SongcampFaqItem[];
  };
  apply: {
    eyebrow: string;
    title: string;
    intro: string;
    deadline: string;
    facts: string[];
    contactTitle: string;
    contactBody: string;
    orgCta: string;
    chatCta: string;
    closedTitle: string;
    closedBody: string;
  };
  share: {
    eyebrow: string;
    title: string;
    body: string;
    links: { label: string; href: string }[];
  };
}

export interface SongcampFormCopy {
  name: string;
  namePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  roles: string;
  rolesHint: string;
  participationType: string;
  schedule: string;
  partialSchedule: string;
  partialSchedulePlaceholder: string;
  carpool: string;
  carpoolHint: string;
  lodging: string;
  existingSongUrl: string;
  existingSongUrlPlaceholder: string;
  existingSongUrlHint: string;
  instruments: string;
  instrumentsPlaceholder: string;
  interests: string;
  interestsHint: string;
  intro: string;
  introHint: string;
  introPlaceholder: string;
  privacyTitle: string;
  privacyBody: string;
  privacyLinkLabel: string;
  privacyHref: string;
  agree: string;
  requiredHint: string;
  submit: string;
  submitting: string;
  errorFallback: string;
  successEyebrow: string;
  successTitle: (name: string) => string;
  successBody: string;
  nextTitle: string;
  nextSteps: string[];
  successFacts: { label: string; value: string }[];
  chatCta: string;
  orgCta: string;
}

export const ROLE_ICONS_ORDER = [
  "vocal",
  "guitar",
  "bass",
  "drums",
  "keys",
  "strings_winds",
  "composition",
  "recording",
  "video",
  "choir",
  "other",
] as const;

export const SONGCAMP_COPY: Record<SongcampLocale, SongcampCopy> = {
  ko: {
    pageTitle: "풍천리 송캠프 — 2027.1.9–10, 함께 노래할 뮤지션을 모십니다",
    metaDescription:
      "2027년 1월 9일–10일, 강원 홍천 풍천리. 벌목 현장 방문, 주민 인터뷰, 작곡·편곡, 현장 레코딩, 「우리가 나무다」 합창 녹음, 라이브 클립까지. 참가비 없음·숙식 제공·서울 카풀. 신청한 모든 분이 함께합니다.",
    ogTitle: "풍천리 송캠프 — 2027.1.9(토)–10(일)",
    ogDescription:
      "풍천리에서 이틀, 이야기를 듣고 노래를 만듭니다. 참가비 없음·숙식 제공·서울 카풀. 신청한 모든 분이 함께합니다.",
    path: "/songcamp",
    langSwitch: { label: "English", href: "/en/songcamp" },
    hero: {
      eyebrow: "2027.1.9 SAT — 1.10 SUN · 강원 홍천 풍천리",
      title: "풍천리\n송캠프",
      tagline: "나무가 사라지기 전에,\n여기서 들은 이야기를 노래로 남깁니다.",
      lead: "벌목 현장을 걷고, 주민의 이야기를 듣고, 그 자리에서 곡을 씁니다. 이틀 동안 만든 노래는 음원이 되어 풍천리 밖으로 나갑니다.",
      badges: ["참가비 없음", "숙식 제공", "서울 카풀", "하루만·일부 참여 가능"],
      primaryCta: "참가 신청하기",
      secondaryCta: "캠프 살펴보기",
      motifTop: "PUNGCHEON-RI",
      motifCenter: "SONG\nCAMP",
      motifBottom: "2027 · JAN 9–10",
      posterLine: "이야기를 듣고, 노래를 만들고, 음원으로 남깁니다",
    },
    about: {
      eyebrow: "WHY PUNGCHEON-RI",
      title: "8년째 지켜온 숲에서,\n새로운 노래가 시작됩니다",
      body: [
        "강원도 홍천 화촌면 풍천리. 1,800ha 잣나무 숲과 51가구의 삶이 양수발전소 건설로 물에 잠길 위기에 놓여 있습니다. 2019년 첫 집회 이후 8년째, 주민들은 숲과 마을을 지키기 위해 길에 서 왔습니다.",
        "풍천리 송캠프는 그 이야기를 밖으로 꺼내는 또 하나의 방법입니다. 벌목 현장을 걷고, 주민의 목소리를 듣고, 그 자리에서 노래를 만듭니다. 만들어진 노래는 음원이 되어 더 멀리, 더 오래 퍼집니다.",
      ],
      stats: [
        { value: "8년", label: "이어온 싸움" },
        { value: "690여 회", label: "주민들의 집회" },
        { value: "51가구", label: "수몰·이주 위기" },
        { value: "11만 1,999그루", label: "벌채 예정 잣나무" },
      ],
      linkLabel: "풍천리의 이야기 더 보기",
      linkHref: "/story",
    },
    program: {
      eyebrow: "WHAT WE DO",
      title: "이틀 동안 함께할 일",
      intro: "듣고, 쓰고, 함께 연주하고, 기록합니다. 연주만 할 줄 알아도, 글만 쓸 수 있어도, 카메라만 들어도 괜찮습니다.",
      items: [
        {
          title: "벌목 현장 방문",
          body: "벌목이 진행된 현장을 함께 걷고, 무엇이 사라지고 있는지 직접 봅니다. 현장 상황과 날씨에 따라 일정이 조정될 수 있습니다.",
        },
        {
          title: "주민 인터뷰",
          body: "숲과 마을을 지켜온 주민분들의 이야기를 듣고 기록합니다. 인터뷰와 녹음은 주민의 동의를 받아 진행합니다.",
        },
        {
          title: "현장에서 작곡·편곡",
          body: "가져온 곡을 다듬거나, 현장에서 받은 인상으로 새 노래를 시작합니다. 멜로디 한 줄, 가사 한 줄이면 충분합니다.",
        },
        {
          title: "연주자 협업",
          body: "목소리와 악기를 가진 참가자들이 서로의 곡에 더해집니다. 악기와 역할은 신청 내용을 보고 함께 맞춰 갑니다.",
        },
        {
          title: "현장 레코딩",
          body: "숲과 마을에서 들리는 소리, 그 자리에서 나는 노래를 그대로 담습니다.",
        },
        {
          title: "「우리가 나무다」 합창 녹음",
          body: "주민들의 합창곡 「우리가 나무다」를 함께 녹음합니다. 노래와 연주, 레코딩으로 곁을 보탭니다.",
        },
        {
          title: "라이브 클립 촬영",
          body: "캠프에서 만든 노래를 라이브 클립 영상으로 남깁니다.",
        },
      ],
      note: "프로그램의 순서와 세부 내용은 참가자 구성과 현장 상황에 따라 조정될 수 있습니다.",
    },
    how: {
      eyebrow: "HOW TO JOIN",
      title: "가져와도 좋고,\n여기서 시작해도 좋습니다",
      cards: [
        {
          label: "01 · 이미 만든 곡이 있다면",
          title: "가져온 곡을, 함께 완성합니다",
          body: "데모나 완성된 곡을 가져오세요. 혼자 품고 있던 노래에 다른 목소리와 악기가 더해집니다.",
          points: ["데모·음원 링크로 미리 공유", "함께 편곡하고 현장에서 새로 녹음", "발매 여부는 참여자와 협의"],
        },
        {
          label: "02 · 현장에서 시작하고 싶다면",
          title: "아이디어만 가져와도 됩니다",
          body: "벌목 현장과 주민의 이야기에서 시작해 작곡·편곡을 함께합니다. 처음 쓰는 사람도 환영합니다.",
          points: ["현장에서 받은 인상으로 작곡", "연주자와 즉석에서 협업", "이틀 안에 데모 또는 라이브 클립으로"],
        },
      ],
      bannerTitle: "어떤 역할이든 괜찮습니다",
      bannerBody:
        "보컬, 기타, 베이스, 드럼, 건반, 현악·관악, 작곡·편곡, 레코딩, 영상, 합창까지. 이틀 모두 참여하지 못해도 하루만, 일부 시간만 참여해도 괜찮습니다.",
    },
    flow: {
      eyebrow: "TWO DAYS",
      title: "이틀의 큰 흐름",
      days: [
        {
          label: "DAY 1 · 1월 9일(토)",
          title: "듣고, 걷고, 첫 곡을 시작합니다",
          body: "풍천리에 도착해 현장을 걷고, 주민의 이야기를 듣고, 각자의 곡을 꺼내 놓습니다.",
          tags: ["벌목 현장 방문", "주민 인터뷰", "작곡·편곡 시작"],
        },
        {
          label: "DAY 2 · 1월 10일(일)",
          title: "함께 연주하고, 소리로 남깁니다",
          body: "곡을 다듬어 서로의 노래에 더해지고, 「우리가 나무다」와 라이브 클립을 녹음합니다.",
          tags: ["연주자 협업", "현장 레코딩", "「우리가 나무다」 합창 녹음", "라이브 클립 촬영"],
        },
      ],
      note: "세부 시간표와 서울 출발 시각·장소는 신청 후 오픈채팅에서 안내합니다. 현장 상황과 날씨에 따라 순서가 바뀔 수 있습니다.",
    },
    practical: {
      eyebrow: "GOOD TO KNOW",
      title: "참가 안내",
      cards: [
        { title: "참가비 없음", body: "참가비를 받지 않습니다. 몸만 와도 됩니다." },
        { title: "숙식 제공", body: "숙소와 식사를 준비합니다. 필요한 사항은 신청서에 적어주세요." },
        {
          title: "서울 출발 카풀",
          body: "서울에서 카풀로 함께 이동합니다. 출발 시각과 장소는 신청 후 오픈채팅에서 안내합니다.",
        },
        {
          title: "하루만, 일부만 참여해도",
          body: "이틀 모두 참여하지 않아도 괜찮습니다. 가능한 날짜와 시간을 신청서에 적어주세요.",
        },
      ],
      deadlineLabel: "신청 마감",
      deadlineValue: "2027년 1월 7일(목) 23:59",
      deadlineNote: "인원 제한 없이, 신청한 모든 분이 함께합니다.",
    },
    after: {
      eyebrow: "AFTER THE CAMP",
      title: "노래는 풍천리로 돌아갑니다",
      intro:
        "캠프에서 시작한 곡은 참여자와 협의해 음원으로 발매합니다. 녹음부터 발매까지, 혼자 감당하지 않아도 됩니다.",
      cards: [
        {
          tag: "STUDIO NOL",
          title: "스튜디오 놀의 무료 연대",
          body: "캠프에서 미처 마무리하지 못한 곡은 연신내 스튜디오 놀에서 이어갑니다. 추가 녹음·믹싱·마스터링부터 음원 발매·유통까지 무료로 연대합니다. 프로듀서 황경하가 직접 맡습니다.",
          meta: "서울 은평구 · 연신내역 도보 5분 · 24시간 예약제",
          linkLabel: "스튜디오 놀 보기",
        },
        {
          tag: "RELEASE",
          title: "음원으로 발매",
          body: "캠프에서 나온 곡은 음원이 되어 세상에 나갑니다. 가져온 곡은 참여자의 결정을 존중합니다.",
        },
        {
          tag: "SOLIDARITY",
          title: "수익금은 풍천리로",
          body: "음원 수익금은 풍천리 대책위에 후원됩니다. 노래가 연대의 몫으로 돌아갑니다.",
        },
      ],
      note: "녹음·촬영물은 참여자와 주민의 동의를 받아 공개합니다.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "신청 전에 궁금한 것",
      items: [
        {
          q: "신청하면 꼭 참여할 수 있나요?",
          a: "네. 별도 심사나 선발 없이, 신청한 모든 분이 함께합니다. 신청이 곧 참가 확정입니다.",
        },
        {
          q: "하루만 참여해도 되나요?",
          a: "네. 이틀 모두 참여하지 않아도 괜찮습니다. 하루만 또는 일부 시간만 가능한 일정을 신청서에 적어주세요.",
        },
        {
          q: "참가비가 있나요?",
          a: "없습니다. 숙소와 식사도 제공합니다.",
        },
        {
          q: "서울에서는 어떻게 가나요?",
          a: "서울에서 카풀로 함께 이동합니다. 출발 시각과 장소는 신청 후 오픈채팅에서 안내합니다.",
        },
        {
          q: "녹음이 더 필요하면요?",
          a: "연신내 스튜디오 놀이 추가 녹음·믹싱·마스터링부터 음원 발매·유통까지 무료로 연대합니다. 프로듀서 황경하가 직접 진행합니다.",
        },
        {
          q: "가져온 곡도 발매되나요?",
          a: "가져온 곡은 참여자와 협의해 발매 여부를 정합니다. 모든 녹음과 기록은 참여자와 주민의 동의 아래 공개합니다.",
        },
        {
          q: "음원 수익은 어디에 쓰이나요?",
          a: "음원 수익금은 풍천리 대책위에 후원됩니다.",
        },
      ],
    },
    apply: {
      eyebrow: "APPLY",
      title: "신청하면, 함께 갑니다",
      intro:
        "별도 심사나 선발 없이 신청한 모든 분이 함께합니다. 신청이 곧 참가 확정입니다. 가능한 만큼만 와도 괜찮습니다.",
      deadline: "신청 마감 · 2027년 1월 7일(목) 23:59",
      facts: ["참가비 없음", "숙식 제공", "서울 카풀", "하루만·일부 참여 가능"],
      contactTitle: "궁금한 점이 있나요?",
      contactBody:
        "신청 전에 일정, 이동, 준비물이 궁금하면 예술해방전선에 편하게 물어보세요. 신청 후 안내도 오픈채팅에서 이어집니다.",
      orgCta: "예술해방전선",
      chatCta: "카카오톡 오픈채팅 문의",
      closedTitle: "신청이 마감되었습니다",
      closedBody:
        "1월 7일(목) 23:59로 참가 신청을 마감했습니다. 늦은 참여나 현장 참여가 궁금하면 오픈채팅으로 문의해주세요.",
    },
    share: {
      eyebrow: "SHARE THE CAMP",
      title: "함께하지 못해도,\n이 소식을 전해주세요",
      body: "풍천리의 상황을 더 많은 사람이 알수록 숲과 마을을 지킬 힘이 커집니다. 송캠프 소식을 주변의 뮤지션과 친구들에게 전해주세요.",
      links: [
        { label: "풍천리의 이야기 보기", href: "/story" },
        { label: "연대 서명하기", href: "/petition" },
      ],
    },
  },
  en: {
    pageTitle: "Pungcheon-ri Song Camp — Jan 9–10, 2027",
    metaDescription:
      "Jan 9–10, 2027, in Pungcheon-ri, Hongcheon, Gangwon Province. Visit the logging site, listen to residents, write and arrange songs, record on site, join the “We Are the Trees” choir recording, and shoot live clips. Free to join, lodging and meals provided, carpool from Seoul. Everyone who signs up takes part.",
    ogTitle: "Pungcheon-ri Song Camp — Jan 9–10, 2027",
    ogDescription:
      "Two days in Pungcheon-ri to listen, write, and record. Free to join, lodging and meals provided, carpool from Seoul. Everyone who signs up takes part.",
    path: "/en/songcamp",
    langSwitch: { label: "한국어", href: "/songcamp" },
    hero: {
      eyebrow: "JAN 9 SAT — JAN 10 SUN, 2027 · PUNGCHEON-RI, HONGCHEON",
      title: "Pungcheon-ri\nSong Camp",
      tagline: "Before the trees are gone,\nwe turn what we hear here into song.",
      lead: "Walk the logging site, listen to residents, and write songs on the spot. Over two days, those songs become recordings that travel beyond Pungcheon-ri.",
      badges: ["Free to join", "Lodging & meals", "Carpool from Seoul", "Come for a day or part of it"],
      primaryCta: "Apply to join",
      secondaryCta: "Explore the camp",
      motifTop: "PUNGCHEON-RI",
      motifCenter: "SONG\nCAMP",
      motifBottom: "2027 · JAN 9–10",
      posterLine: "Listen. Write. Record. Carry the story out as music.",
    },
    about: {
      eyebrow: "WHY PUNGCHEON-RI",
      title: "In a forest defended for eight years,\nnew songs begin",
      body: [
        "Pungcheon-ri is a mountain village in Hwachon-myeon, Hongcheon County, Gangwon Province. A 1,800-hectare pine nut forest and the lives of 51 households are at risk of being flooded for a pumped-storage hydroelectric plant. Since the first protest in 2019, residents have stood on the streets for eight years to protect their forest and village.",
        "Pungcheon-ri Song Camp is another way to carry that story beyond the village. We walk the logging site, listen to residents, and make songs on the spot. Those songs become recordings that travel farther and last longer.",
      ],
      stats: [
        { value: "8 years", label: "of resistance" },
        { value: "690+", label: "weekly protests" },
        { value: "51", label: "households at risk" },
        { value: "111,999", label: "pine trees slated for felling" },
      ],
      linkLabel: "Read the full story of Pungcheon-ri",
      linkHref: "/en/story",
    },
    program: {
      eyebrow: "WHAT WE DO",
      title: "What we’ll do together",
      intro:
        "Listen, write, play together, and record. Come as a player, a writer, a singer, or behind a camera — every role has a place.",
      items: [
        {
          title: "Visit the logging site",
          body: "Walk the site where trees are being felled and see for yourself what is disappearing. The visit may be adjusted for weather and site conditions.",
        },
        {
          title: "Listen to residents",
          body: "Hear and record the stories of people who have protected this forest and village. Interviews and recordings are made with residents’ consent.",
        },
        {
          title: "Write & arrange on site",
          body: "Refine a song you brought, or start a new one from what you experience here. One melody or one line of lyrics is enough to begin.",
        },
        {
          title: "Collaborate with musicians",
          body: "Singers and instrumentalists add to each other’s songs. We’ll match instruments and roles together based on what everyone brings.",
        },
        {
          title: "Record in the field",
          body: "Capture the sounds of the forest and village, and the songs as they happen right there.",
        },
        {
          title: "“We Are the Trees” choir recording",
          body: "Record residents’ choir song “We Are the Trees” together — with voices, instruments, and recording support.",
        },
        {
          title: "Shoot live clips",
          body: "Film live performance clips of the songs created at the camp.",
        },
      ],
      note: "The order and details of the program may be adjusted for the mix of participants and conditions on site.",
    },
    how: {
      eyebrow: "HOW TO JOIN",
      title: "Bring a song, or start one here",
      cards: [
        {
          label: "01 · If you already have a song",
          title: "Finish it together",
          body: "Bring a demo or a finished song. Other voices and instruments join the song you’ve been carrying on your own.",
          points: ["Share a demo or link in advance", "Arrange it together and record it fresh on site", "Release decided with you"],
        },
        {
          label: "02 · If you want to start from scratch",
          title: "An idea is enough",
          body: "Start from the logging site and residents’ stories, then write and arrange together. First-time writers are welcome.",
          points: ["Write from what you experience on site", "Collaborate with players on the spot", "Leave with a demo or a live clip"],
        },
      ],
      bannerTitle: "Every role is welcome",
      bannerBody:
        "Vocals, guitar, bass, drums, keys, strings and winds, songwriting and arranging, recording, video, choir — all of it. You don’t have to stay for both days; one day or part of the camp is fine.",
    },
    flow: {
      eyebrow: "TWO DAYS",
      title: "How the two days flow",
      days: [
        {
          label: "DAY 1 · JAN 9 (SAT)",
          title: "Listen, walk, and begin",
          body: "Arrive in Pungcheon-ri, walk the site, hear residents’ stories, and lay out the songs you’ve brought.",
          tags: ["Logging site visit", "Resident interviews", "Start writing & arranging"],
        },
        {
          label: "DAY 2 · JAN 10 (SUN)",
          title: "Play together and record",
          body: "Refine the songs, add to one another’s work, and record the “We Are the Trees” choir and live clips.",
          tags: ["Collaboration", "Field recording", "“We Are the Trees” choir", "Live clip shoot"],
        },
      ],
      note: "The detailed timetable, Seoul departure time, and meeting point will be shared in the open chat after you sign up. Order may change with weather and site conditions.",
    },
    practical: {
      eyebrow: "GOOD TO KNOW",
      title: "Practical details",
      cards: [
        { title: "Free to join", body: "There is no participation fee. Just bring yourself." },
        { title: "Lodging & meals provided", body: "We’ll provide a place to stay and meals. Tell us what you need in the form." },
        {
          title: "Carpool from Seoul",
          body: "We’ll travel together from Seoul by carpool. Departure time and location will be shared in the open chat after you sign up.",
        },
        {
          title: "One day or part of the camp",
          body: "You don’t have to attend both days. Tell us when you can be there in the form.",
        },
      ],
      deadlineLabel: "Application deadline",
      deadlineValue: "Thu, Jan 7, 2027 · 23:59 KST",
      deadlineNote: "No cap on numbers. Everyone who signs up takes part.",
    },
    after: {
      eyebrow: "AFTER THE CAMP",
      title: "The songs travel back to Pungcheon-ri",
      intro:
        "Songs begun at the camp will be released as recordings in consultation with the participants. You won’t have to carry the recording and release alone.",
      cards: [
        {
          tag: "STUDIO NOL",
          title: "Studio Nol joins free of charge",
          body: "Songs that need more work continue at Studio Nol near Yeonsinnae Station in Seoul. Studio Nol is donating additional recording, mixing, mastering, release, and distribution. Producer Hwang Kyungha leads the sessions.",
          meta: "Eunpyeong-gu, Seoul · 5 min from Yeonsinnae Station · 24/7 by reservation",
          linkLabel: "Visit Studio Nol",
        },
        {
          tag: "RELEASE",
          title: "Released as music",
          body: "Songs from the camp become recordings out in the world. Songs you bring are released only as you decide.",
        },
        {
          tag: "SOLIDARITY",
          title: "Proceeds go to Pungcheon-ri",
          body: "Proceeds from the music will be donated to the Pungcheon-ri Residents’ Committee.",
        },
      ],
      note: "Recordings and footage are made public with the consent of participants and residents.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Before you sign up",
      items: [
        {
          q: "Will I definitely get to take part?",
          a: "Yes. There are no auditions or selection — everyone who signs up takes part. Signing up confirms your place.",
        },
        {
          q: "Can I join for just one day?",
          a: "Yes. You don’t have to attend both days. Tell us whether you can come for one day or only part of the camp in the form.",
        },
        {
          q: "Is there a fee?",
          a: "No. Lodging and meals are provided as well.",
        },
        {
          q: "How do we get there from Seoul?",
          a: "We’ll travel together from Seoul by carpool. Departure time and location will be shared in the open chat after you sign up.",
        },
        {
          q: "What if a song needs more recording?",
          a: "Studio Nol near Yeonsinnae Station is donating additional recording, mixing, mastering, release, and distribution. Producer Hwang Kyungha leads the work.",
        },
        {
          q: "Will a song I bring be released?",
          a: "Release of a song you bring is decided with you. All recordings and documentation are made public with the consent of participants and residents.",
        },
        {
          q: "Where do the music proceeds go?",
          a: "Proceeds from the music will be donated to the Pungcheon-ri Residents’ Committee.",
        },
      ],
    },
    apply: {
      eyebrow: "APPLY",
      title: "Sign up, and come along",
      intro:
        "No auditions, no selection — everyone who signs up takes part. Signing up confirms your place. Come for as much of the camp as you can.",
      deadline: "Deadline · Thu, Jan 7, 2027 · 23:59 KST",
      facts: ["Free to join", "Lodging & meals", "Carpool from Seoul", "One day or part of the camp"],
      contactTitle: "Have a question?",
      contactBody:
        "If you’re wondering about schedules, travel, or what to bring, ask Art Liberation Front. After you sign up, updates continue in the open chat.",
      orgCta: "Art Liberation Front",
      chatCta: "Ask on KakaoTalk Open Chat",
      closedTitle: "Applications are closed",
      closedBody:
        "Applications closed at 23:59 KST on Thursday, January 7. If you’d still like to join or have a question, please reach out in the open chat.",
    },
    share: {
      eyebrow: "SHARE THE CAMP",
      title: "Can’t make it?\nHelp spread the word.",
      body: "The more people who know what is happening in Pungcheon-ri, the stronger the effort to protect the forest and village. Share the camp with musicians and friends around you.",
      links: [
        { label: "Read the story of Pungcheon-ri", href: "/en/story" },
        { label: "Sign the solidarity petition", href: "/en/petition" },
      ],
    },
  },
};

export const SONGCAMP_FORM_COPY: Record<SongcampLocale, SongcampFormCopy> = {
  ko: {
    name: "이름 또는 활동명",
    namePlaceholder: "예: 황경하, 또는 팀 이름",
    phone: "휴대폰 번호",
    phonePlaceholder: "010-0000-0000",
    email: "이메일",
    emailPlaceholder: "hello@example.com",
    roles: "어떤 역할로 참여하나요?",
    rolesHint: "여러 개를 골라도 됩니다.",
    participationType: "어떻게 참여하고 싶나요?",
    schedule: "언제 참여할 수 있나요?",
    partialSchedule: "참여 가능한 날짜와 시간",
    partialSchedulePlaceholder: "예: 1월 9일 오후부터 1월 10일 오전까지",
    carpool: "서울 출발 카풀을 이용하나요?",
    carpoolHint: "출발 시각과 장소는 신청 후 오픈채팅에서 안내합니다.",
    lodging: "숙박이 필요한가요?",
    existingSongUrl: "가져올 곡이 있다면 링크를 알려주세요",
    existingSongUrlPlaceholder: "유튜브, 사운드클라우드, 드라이브 링크 등 (선택)",
    existingSongUrlHint: "없으면 비워두어도 됩니다. 현장에서 새로 시작해도 좋습니다.",
    instruments: "가져올 악기나 장비",
    instrumentsPlaceholder: "예: 어쿠스틱 기타, 노트북, 마이크, 카메라",
    interests: "함께하고 싶은 작업",
    interestsHint: "하고 싶은 것을 모두 골라주세요. 정하지 못했어도 괜찮습니다.",
    intro: "소개와 하고 싶은 이야기",
    introHint: "협업 짝을 맞추고 준비하는 데에만 씁니다. 심사하지 않습니다.",
    introPlaceholder: "어떤 음악을 해왔는지, 캠프에서 무엇을 해보고 싶은지 자유롭게 적어주세요.",
    privacyTitle: "개인정보 수집·이용 동의",
    privacyBody:
      "이름, 연락처, 이메일, 역할, 참여 일정, 카풀·숙박 여부, 소개 내용은 송캠프 준비와 참가자 연락을 위해서만 사용합니다. 보관 기간은 2027년 2월 28일까지이며, 이후 지체 없이 파기합니다. 동의를 거부할 수 있으나 신청은 어렵습니다.",
    privacyLinkLabel: "개인정보처리방침 보기",
    privacyHref: "/privacy",
    agree: "위 내용을 확인했고, 개인정보 수집·이용에 동의합니다.",
    requiredHint: "표시된 항목은 필수입니다.",
    submit: "참가 신청 보내기",
    submitting: "보내는 중…",
    errorFallback: "신청을 보내지 못했습니다. 잠시 뒤 다시 시도해주세요.",
    successEyebrow: "YOU’RE IN",
    successTitle: (name) => `${name}님, 참가 신청이 접수되었습니다`,
    successBody: "신청이 곧 참가 확정입니다. 1월 9일(토), 풍천리에서 만나요.",
    nextTitle: "이제 이렇게 이어집니다",
    nextSteps: [
      "오픈채팅에 들어와 주세요. 세부 일정과 서울 출발 시각·장소를 공지합니다.",
      "카풀 이용 여부와 숙박 필요 여부는 접수 내용을 보고 함께 조율합니다.",
      "가져올 곡이나 악기가 있으면 편하게 준비해 오세요. 없어도 괜찮습니다.",
    ],
    successFacts: [
      { label: "일시", value: "2027.1.9(토)–10(일)" },
      { label: "장소", value: "강원 홍천 풍천리" },
      { label: "참가비", value: "없음 · 숙식 제공" },
    ],
    chatCta: "오픈채팅으로 이동",
    orgCta: "예술해방전선 보기",
  },
  en: {
    name: "Name or artist name",
    namePlaceholder: "e.g. Hong Gildong, or your band name",
    phone: "Phone number",
    phonePlaceholder: "+82 10-0000-0000",
    email: "Email",
    emailPlaceholder: "hello@example.com",
    roles: "What role will you join in?",
    rolesHint: "Choose as many as you like.",
    participationType: "How would you like to take part?",
    schedule: "When can you join?",
    partialSchedule: "Which dates and times can you join?",
    partialSchedulePlaceholder: "e.g. Jan 9 afternoon through Jan 10 morning",
    carpool: "Will you use the carpool from Seoul?",
    carpoolHint: "Departure time and location will be shared in the open chat after you sign up.",
    lodging: "Do you need a place to stay?",
    existingSongUrl: "If you have a song to bring, share a link",
    existingSongUrlPlaceholder: "YouTube, SoundCloud, Drive link, etc. (optional)",
    existingSongUrlHint: "Leave it blank if not. You’re welcome to start something new on site.",
    instruments: "Instruments or equipment you’ll bring",
    instrumentsPlaceholder: "e.g. acoustic guitar, laptop, mic, camera",
    interests: "What would you like to do?",
    interestsHint: "Choose everything you’re drawn to. It’s fine if you’re not sure yet.",
    intro: "About you and what you’d like to make",
    introHint: "This is only used to match collaborators and prepare — not to select anyone.",
    introPlaceholder: "Tell us about the music you’ve made and what you’d like to try at the camp.",
    privacyTitle: "Consent to collection and use of personal information",
    privacyBody:
      "Your name, phone, email, roles, availability, carpool and lodging needs, and introduction are used only to prepare the camp and contact participants. They are kept until February 28, 2027, and deleted promptly afterward. You may decline, but we won’t be able to process your application without consent.",
    privacyLinkLabel: "Read the privacy policy",
    privacyHref: "/en/privacy",
    agree: "I have read the above and agree to the collection and use of my personal information.",
    requiredHint: "Fields marked with * are required.",
    submit: "Send my application",
    submitting: "Sending…",
    errorFallback: "We couldn’t send your application. Please try again in a moment.",
    successEyebrow: "YOU’RE IN",
    successTitle: (name) => `${name}, your application is in`,
    successBody: "Signing up confirms your place. See you in Pungcheon-ri on January 9.",
    nextTitle: "What happens next",
    nextSteps: [
      "Join the open chat. We’ll share the detailed timetable, Seoul departure time, and meeting point there.",
      "We’ll coordinate carpool and lodging based on what you told us.",
      "Bring a song or instrument if you have one. If not, just bring yourself.",
    ],
    successFacts: [
      { label: "Dates", value: "Jan 9–10, 2027" },
      { label: "Place", value: "Pungcheon-ri, Hongcheon, Gangwon" },
      { label: "Fee", value: "Free · Lodging & meals provided" },
    ],
    chatCta: "Open the chat",
    orgCta: "Visit Art Liberation Front",
  },
};
