-- 풍천리 현황 최신화 (2026-12-27)
--
-- 2026년 7월 장관 방문·공사 중단, 8월 공사 강행 입장, 11~12월 시민사회 연대,
-- 12월 14일 하부댐 예정지 벌목 재개를 타임라인·뉴스·관리자 편집값(page_content)에 반영한다.
-- 기준일 2026년 12월. 집회 횟수는 공대위·언론 보도 기준 "690여 회"로 통일하고,
-- 반대위 기도회 기준 705차와 섞어 쓰지 않는다.
--
-- 재실행 안전: 타임라인은 제목 기준 NOT EXISTS, 뉴스는 slug ON CONFLICT,
-- page_content는 content_key ON CONFLICT 로만 쓴다.

-- 1) 타임라인: 기존 항목 갱신
UPDATE public.timeline_events
SET title = '본공사 착공 — 84개월 대규모 공사 시작',
    description = '2026년 1월 홍천 양수발전소 본공사가 시작되었습니다. 84개월에 걸친 공사가 시작되면 마을과 주변 환경에 돌이킬 수 없는 변화가 시작됩니다. 이설도로에 이어 댐 부지 곳곳에서 공사가 확대되었습니다.',
    updated_at = now()
WHERE title = '본공사 착공 예정/주민투쟁으로 연기';

UPDATE public.timeline_events
SET title = '김성환 기후에너지환경부 장관, 풍천리 현장 방문',
    description = '김성환 장관이 풍천리를 직접 찾아 “여기는 애초에 사업을 추진하지 않았어야 할 지역 같다”며 절차상 위법성 등을 검토하겠다고 밝혔습니다. 한수원에는 한 달간 공사 중단을 요청했습니다.',
    category = '회의',
    updated_at = now()
WHERE date = '2026년 7월 4일';

UPDATE public.timeline_events
SET date = '2026년 12월 현재',
    title = '투쟁 계속, 전국 148개 단체 연대',
    description = '2019년부터 이어온 투쟁은 8년째, 정기 집회는 690여 차례에 이르렀습니다. 2026년 12월 현재 하부댐 예정지에서 벌목이 진행되는 가운데, 전국 148개 단체가 연대하며 풍천리의 싸움은 지역을 넘어 전국적인 환경·주민권 이슈로 확산되고 있습니다.',
    updated_at = now()
WHERE title IN ('투쟁 계속, 전국 140여 개 단체 연대', '투쟁 계속, 전국 148개 단체 연대');

-- 2) 타임라인: 새 항목 추가 (제목 기준 중복 방지, 정렬 순서는 현재 최대값 뒤에 붙인다)
INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 7월 6일$q$, 2026, $q$한 달간 공사 중단 — 주민들 “백지화해야”$q$, $q$정부의 요청으로 공사가 한 달간 중단되었습니다. 풍천리 주민들은 이를 계기로 사업 백지화를 촉구했으나, 정부는 대규모 국책사업을 백지화할 경우 막대한 매몰 비용과 신뢰성 하락 부담이 크다며 전면 재검토는 쉽지 않다는 입장을 밝혔습니다.$q$, $q$기타$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$한 달간 공사 중단 — 주민들 “백지화해야”$q$ AND NOT is_deleted
);

INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 11월$q$, 2026, $q$문화예술인 748명, 풍천리 양수발전소 백지화 촉구$q$, $q$문화예술인 748명이 공동성명을 내고 풍천리 양수발전소 백지화를 촉구했습니다. 공동성명서는 청와대에 전달되었습니다.$q$, $q$연대$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$문화예술인 748명, 풍천리 양수발전소 백지화 촉구$q$ AND NOT is_deleted
);

INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 11월 26일$q$, 2026, $q$전국환경비상시국회의, 청와대·기후부에 공사 중단 서한$q$, $q$공대위는 종교환경회의, 설악산국립공원지키기국민행동 등 시민사회단체와 함께 '전국환경비상시국회의'를 조직하고, 청와대와 기후에너지환경부에 전국 대규모 개발사업에 대한 재검증과 공사 중단을 촉구하는 서한을 보냈습니다.$q$, $q$연대$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$전국환경비상시국회의, 청와대·기후부에 공사 중단 서한$q$ AND NOT is_deleted
);

INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 12월 12일$q$, 2026, $q$김성환 장관 답신 — 국장급 전담자·실무 협의체 약속$q$, $q$김성환 장관이 시국회의에 답신을 보내 “돌이킬 수 없는 생태계 훼손만큼은 막아야 한다는 문제의식에 깊이 공감한다”며 “시민사회의 의견을 적극적으로 듣겠다”고 밝혔습니다. 정부와 시민사회가 함께 대안을 찾도록 국장급 전담자를 지정하고 실무 협의체를 구성하겠다고도 했습니다.$q$, $q$회의$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$김성환 장관 답신 — 국장급 전담자·실무 협의체 약속$q$ AND NOT is_deleted
);

INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 12월 14일$q$, 2026, $q$하부댐 예정지 잣나무 벌목 재개 — “실무협의체 약속 이틀 만에”$q$, $q$한수원이 14일 새벽 풍천리 양수발전소 하부댐 예정지 인근에서 잣나무 벌목을 재개했습니다. 공대위는 이설도로 공사를 넘어 본격적인 댐 공사가 시작된 것으로 의심했습니다. 한수원은 이달 말까지 관련 벌목을 마치겠다고 밝혔습니다. 채효정 편집위원장은 “장관이 협의체를 약속한 주말이 지나자마자 기습적으로 공사가 시작됐다. 이는 폭거”라고 말했습니다.$q$, $q$집회$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$하부댐 예정지 잣나무 벌목 재개 — “실무협의체 약속 이틀 만에”$q$ AND NOT is_deleted
);

INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 12월 16~18일$q$, 2026, $q$농민·노동·시민·종교계 잇단 성명과 기자회견$q$, $q$홍천군농민회·민주노총 강원본부 등이 벌목 중단을 요구했고, 16일에는 강원공동행동·반대위·공대위가 홍천군청 앞에서 기자회견을 열었습니다. 17일 춘천시민연대·춘천공동행동이 성명을 냈고, 18일에는 강원기독교교회협의회 등이 청와대 분수대 앞에서 긴급 기자회견을 열었습니다.$q$, $q$연대$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$농민·노동·시민·종교계 잇단 성명과 기자회견$q$ AND NOT is_deleted
);

INSERT INTO public.timeline_events (date, year, title, description, category, sort_order)
SELECT $q$2026년 12월 22~25일$q$, 2026, $q$경복궁 연대공연, 성탄절 연합예배로 이어진 연대$q$, $q$12월 22~23일 경복궁 서십자각 농성장에서 ‘아직 살아남은 풍천리 숲을 위하여 노래해’ 연대공연이 열렸고, 25일에는 풍천리 양수발전소 백지화 투쟁과 연대하는 성탄절 연합예배가 진행되었습니다.$q$, $q$연대$q$,
       COALESCE((SELECT max(sort_order) + 1 FROM public.timeline_events), 0)
WHERE NOT EXISTS (
  SELECT 1 FROM public.timeline_events WHERE title = $q$경복궁 연대공연, 성탄절 연합예배로 이어진 연대$q$ AND NOT is_deleted
);

-- "현재" 항목은 새로 붙인 12월 항목들 뒤, 타임라인 맨 끝에 오도록 정렬 순서를 옮긴다.
UPDATE public.timeline_events
SET sort_order = (SELECT max(sort_order) + 1 FROM public.timeline_events),
    updated_at = now()
WHERE title = '투쟁 계속, 전국 148개 단체 연대'
  AND NOT is_deleted;

-- 3) 뉴스: 8월 5일 장관 면담, 12월 벌목 재개 관련 보도 6건 추가
INSERT INTO public.news (slug, title, summary, content, date, category, source_url, source_name)
VALUES ($q$khan-logging-resumes-december-2026$q$, $q$8년째 주민 반대에도 베어지는 숲…홍천 풍천리 양수발전소 예정지 벌목 재개$q$, $q$한수원이 12월 14일 새벽 하부댐 예정지 인근에서 잣나무 벌목을 재개했다. 공대위는 본격적인 댐 공사가 시작된 것으로 의심하며 반발했다.$q$, $q$강원 홍천 풍천리 양수발전소 건설 예정지에서 12월 14일 벌목 작업이 재개되면서 주민들과 환경단체가 반발하고 있습니다. 풍천리 양수발전소 백지화 공동대책위원회(공대위)에 따르면 전날 새벽 하부댐 예정지 인근에서 잣나무 벌목 작업이 진행됐습니다. 공대위는 이설도로 공사를 넘어 본격적인 댐 공사가 시작된 것으로 의심하고 있습니다.

주민들과 지역 농민회·노동단체·종교·환경단체 등은 잇따라 성명을 내고 반발했습니다. 홍천현안해결을위한공동대책협의회는 “마을 주민 95%가 반대 서명에 참여하고 690여 차례 집회를 이어왔지만 주민의 뜻은 끝내 받아들여지지 않았다”며 “주민의 삶터를 짓밟는 이 벌목을 강력히 규탄한다”고 주장했습니다. 홍천군농민회는 “양수발전소가 들어서면 풍천리는 수몰되고 11만 그루 넘는 나무가 베어질 것”이라며 벌목과 착공 중단을 요구했습니다.

한수원은 2032년 완공을 목표로 풍천리에 600MW 규모 양수발전소 건설을 추진하고 있으며, 이달 말까지 관련 벌목을 마치겠다고 밝혔습니다. 한수원은 “사업은 국가 전력수급기본계획과 홍천군의 자율적인 유치 의사를 반영해 적법하게 추진되고 있다”며 “주민들께서 우려하시는 부분에 대해서는 소통을 강화하고 지역과 상생협력해 사업을 추진하겠다”고 밝혔습니다.

앞서 김성환 기후에너지환경부 장관은 7월 4일 풍천리를 방문해 절차상 위법성 등을 검토하겠다며 한수원에 한 달간 공사 중단을 요청했으나, 8월 5일 사업을 중단할 정도의 위법성은 없고 사업 중단 시 3,000억 원에 가까운 매몰 비용이 발생한다며 공사 중단이 어렵다고 주민들에게 전했습니다.$q$, $q$2026-12-15$q$, $q$언론보도$q$, $q$https://khan.co.kr/article/202612151631001$q$, $q$경향신문$q$)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  date = EXCLUDED.date,
  category = EXCLUDED.category,
  source_url = EXCLUDED.source_url,
  source_name = EXCLUDED.source_name,
  is_deleted = FALSE,
  updated_at = now();

INSERT INTO public.news (slug, title, summary, content, date, category, source_url, source_name)
VALUES ($q$yna-logging-halt-demanded-december-2026$q$, $q$홍천 양수발전소 '기습 벌목'…노동·농민단체 "공사 중단하라"$q$, $q$민주노총 강원지역본부 등 노동·농민단체가 12월 15일 성명을 내고 한수원의 기습 벌목을 규탄하며 공사 중단을 요구했다.$q$, $q$민주노총 강원지역본부는 12월 15일 성명을 내고 “한국수력원자력이 전날 오전 6시 30분부터 풍천리 양수발전소 하부댐 인근 도로변에서 기습적인 벌목을 강행했다”며 “주민 절대다수가 반대하고 오랜 기간 양수발전소 반대 투쟁을 이어온 상황에서 벌어진 일”이라고 지적했습니다.

노동·농민단체들은 이날 공사 중단과 사업 전면 재검토를 요구했습니다. 이들은 주민들의 삶의 터전인 잣나무 숲이 벌목으로 훼손되고 있다며, 한수원이 주민과의 대화 없이 공사를 밀어붙이고 있다고 비판했습니다.$q$, $q$2026-12-15$q$, $q$언론보도$q$, $q$https://yna.co.kr/view/AKR20261215109800062$q$, $q$연합뉴스$q$)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  date = EXCLUDED.date,
  category = EXCLUDED.category,
  source_url = EXCLUDED.source_url,
  source_name = EXCLUDED.source_name,
  is_deleted = FALSE,
  updated_at = now();

INSERT INTO public.news (slug, title, summary, content, date, category, source_url, source_name)
VALUES ($q$yna-civic-groups-cancel-december-2026$q$, $q$강원 시민단체 "주민 삶터 파괴하는 홍천양수발전소 백지화하라"$q$, $q$벌목이 이어지자 춘천시민연대와 춘천공동행동 등 강원 시민단체들이 잇따라 성명을 내고 사업 백지화를 촉구했다.$q$, $q$주민 반대에도 강원 홍천군 화촌면 풍천리 양수발전소 부지에서 벌목 작업이 지속되면서 시민단체들이 잇따라 사업 백지화를 촉구하고 나섰습니다.

춘천시민연대는 12월 17일 성명을 내고 “기후 위기 대응과 에너지 전환이라는 정책적 목표로 특정 지역과 주민의 일방적인 희생을 정당화할 수 없다”며 “풍천리의 잣나무숲과 주민들의 삶을 파괴하면서까지 양수발전소를 건설해야 하는 이유가 무엇인지, 다른 대안은 충분히 검토했는지 정부는 책임 있게 답해야 한다”고 강조했습니다. 그러면서 “이 같은 국가사업 추진 방식은 비단 홍천군만의 문제로 끝나지 않을 것”이라고 덧붙였습니다.

춘천공동행동도 이날 성명을 통해 “지난 8년간 양수발전소 건설 백지화를 외쳐 온 주민들의 절박한 호소에도 불구하고 정부와 한수원은 주민들의 삶터를 파괴하고 있다”고 비판했습니다.

전날인 16일에는 강원공동행동과 풍천리양수발전소건설반대위원회, 홍천군현안문제해결을위한 공동대책협의회, 홍천군농민회 등이 홍천군청 앞에서 기자회견을 열고 “한수원은 즉각 벌목과 착공을 중단하고, 이재명 대통령은 8년간 이어진 주민 호소에 직접 답하라”고 요구했습니다.$q$, $q$2026-12-17$q$, $q$언론보도$q$, $q$https://yna.co.kr/view/AKR20261217160700062$q$, $q$연합뉴스$q$)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  date = EXCLUDED.date,
  category = EXCLUDED.category,
  source_url = EXCLUDED.source_url,
  source_name = EXCLUDED.source_name,
  is_deleted = FALSE,
  updated_at = now();

INSERT INTO public.news (slug, title, summary, content, date, category, source_url, source_name)
VALUES ($q$pressian-logging-resumed-resistance-december-2026$q$, $q$"풍천리가 李 대통령거요, 김성환 장관 거요?"…양수발전소 건설 재개에 주민 반발 격화$q$, $q$벌목이 재개된 뒤 주민과 시민사회의 반발이 거세지고 있다. 한수원은 이달 말까지 벌목을 완료할 예정이라고 밝혔다.$q$, $q$주민들이 8년째 양수발전소 건설 반대 투쟁을 이어온 풍천리에 본격적인 벌목 작업이 시작되면서, 이를 저지하려는 주민과 시민사회의 저항이 거세지고 있습니다.

한국수력원자력은 12월 18일 오전 풍천리 양수발전소 하부댐 부지에서 벌목 작업을 재개했습니다. 지난 14일 벌목이 추진되는 사실을 인지한 주민과 반대위가 거세게 반발하며 한 차례 중단됐으나, 이날 다시 본격적인 벌목이 시작됐습니다. 한수원은 이달 말까지 관련 벌목 작업을 모두 완료할 예정이라고 밝혔습니다.

같은 날 서울 청와대 앞에서는 ‘풍천리 양수발전소 백지화를 촉구하는 그리스도인 기자회견’이 열렸습니다. 참석자들은 풍천리 나무는 풍천리의 것이며, 숲과 생태계, 주민의 바람막이가 돼야 할 정부가 오히려 숲을 베고 있다고 비판했습니다.$q$, $q$2026-12-18$q$, $q$언론보도$q$, $q$https://www.pressian.com/pages/articles/2026121818134176427$q$, $q$프레시안$q$)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  date = EXCLUDED.date,
  category = EXCLUDED.category,
  source_url = EXCLUDED.source_url,
  source_name = EXCLUDED.source_name,
  is_deleted = FALSE,
  updated_at = now();

INSERT INTO public.news (slug, title, summary, content, date, category, source_url, source_name)
VALUES ($q$nocutnews-christian-press-conference-december-2026$q$, $q$홍천군 풍천리 양수발전소 사업지 기습 벌목…풍천리 주민·교계 백지화 강경 투쟁$q$, $q$강원기독교교회협의회와 고난받는이들과함께 등이 12월 18일 청와대 분수대 앞에서 긴급 기자회견을 열고 벌목 중단과 백지화를 촉구했다.$q$, $q$강원도 홍천군 풍천리 양수발전소 건설에 반대해 온 풍천리 주민들과 교계 단체들이 12월 18일 청와대 분수대 앞에서 긴급 기자회견을 열고, 풍천리 벌목을 즉각 중단하고 양수발전소를 백지화하라고 촉구했습니다.

강원기독교교회협의회와 고난받는이들과함께, 풍천리양수발전소건설반대위원회가 함께한 이날 기자회견에서 참석자들은 숲과 생태계, 주민의 바람막이가 돼야 할 정부가 벌목을 강행하고 있다고 비판했습니다. 이들은 벌목 중단과 함께 사업 전면 백지화를 요구했습니다.$q$, $q$2026-12-18$q$, $q$언론보도$q$, $q$https://nocutnews.co.kr/news/6625171$q$, $q$노컷뉴스$q$)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  date = EXCLUDED.date,
  category = EXCLUDED.category,
  source_url = EXCLUDED.source_url,
  source_name = EXCLUDED.source_name,
  is_deleted = FALSE,
  updated_at = now();

INSERT INTO public.news (slug, title, summary, content, date, category, source_url, source_name)
VALUES ($q$khan-minister-no-illegality-august-2026$q$, $q$기후부 장관, 풍천리 양수발전소 “위법성 확인 못 해”···공사 재개될 듯$q$, $q$김성환 장관이 8월 5일 풍천리 주민들을 만나 “발전소 건설 공사를 중지할 만한 위법성을 확인하지 못했다”고 밝힌 것으로 파악됐다.$q$, $q$김성환 기후에너지환경부 장관이 8월 5일 강원 홍천 풍천리 양수발전소 건설에 반대하는 주민들을 만나 “발전소 건설 공사를 중지할 만한 위법성을 확인하지 못했다”고 밝힌 것으로 파악됐습니다.

장관은 지난 7월 4일 풍천리를 방문해 절차상 위법성 등을 검토하겠다며 한수원에 한 달간 공사 중단을 요청했지만, 한 달 만에 공사 재개 쪽으로 입장을 정리한 것입니다. 정부는 사업을 중단할 정도의 절차적 하자나 위법성이 있었다고 보기 어렵고, 사업 중단 시 3,000억 원에 가까운 매몰 비용이 발생한다고 판단한 것으로 전해졌습니다.

이에 대해 풍천리 주민들은 8년째 백지화를 요구해온 만큼 강한 반발을 나타냈습니다.$q$, $q$2026-08-05$q$, $q$언론보도$q$, $q$https://khan.co.kr/article/202608051628011$q$, $q$경향신문$q$)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  date = EXCLUDED.date,
  category = EXCLUDED.category,
  source_url = EXCLUDED.source_url,
  source_name = EXCLUDED.source_name,
  is_deleted = FALSE,
  updated_at = now();

-- 4) 관리자 편집값(page_content): 최신 사실과 공용 숫자로 갱신
INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.hero.title$q$, $q$text$q$, $q$지금, 풍천리의 숲이 베어지고 있습니다$q$, $q$home$q$, $q$hero$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.hero.subtitle$q$, $q$text$q$, $q$강원도 홍천, 잣나무 숲이 품은 마을 풍천리. 8년을 지켜온 숲에 양수발전소 공사가 들어와, 2026년 12월 하부댐 예정지의 잣나무가 베이기 시작했습니다$q$, $q$home$q$, $q$hero$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.hero.counters$q$, $q$list$q$, $q$[{"target":"8","suffix":"년+","label":"투쟁 기간"},{"target":"690","suffix":"여 회","label":"집회 횟수"},{"target":"148","suffix":"개+","label":"연대 단체"}]$q$, $q$home$q$, $q$hero$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.hope.subtitle$q$, $q$text$q$, $q$2019년부터 2026년 12월까지, 690여 차례. 일흔 넘은 어르신들이 매주 버스에 올라 홍천군청 앞에 섰습니다. 지팡이를 짚고서라도, 단 한 주도 거르지 않았습니다.$q$, $q$home$q$, $q$hope$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.hope.cards$q$, $q$list$q$, $q$[{"title":"690여 차 집회","desc":"비가 오나 눈이 오나, 매주 한자리에 모여 평화로운 기도회와 집회를 이어왔습니다."},{"title":"148개 단체 연대","desc":"전국의 환경·시민단체가 풍천리와 함께합니다"},{"title":"시민공모전 대상","desc":"한국내셔널트러스트 '이곳만은 지키자' 시민공모전 대상 수상"},{"title":"'우리가 나무다' 풍천리를 지키는 나무들 19번의 행동","desc":"홍천 풍천리 양수발전소 건설을 막기 위해 지난 3월부터 진행했습니다.\n함께한 모든 나무들이 역사가 됩니다. "}]$q$, $q$home$q$, $q$hope$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.impact.cards$q$, $q$list$q$, $q$[{"title":"이미 시작된 벌목","desc":"2026년 12월 14일, 하부댐 예정지에서 잣나무 벌목이 재개됐습니다. 모두 11만 1,999그루, 153ha의 숲이 사라질 예정이며 산양·까막딱따구리·수달 서식지가 함께 사라집니다"},{"title":"소음·분진","desc":"본공사 84개월(7년) 공사예정, 총사업비 1조 7,429억원 규모. 대규모 장기간 공사로 고령 주민들의 생존권이 위협받습니다"},{"title":"공동체 와해","desc":"찬성과 반대, 수몰과 이주로 수십 년간 이어온 마을 공동체가 해체됩니다"},{"title":"생계 위협","desc":"주민 70%가 잣 생산에 의존. 2024년 10월 이설도로 공사로 2,256그루가 베였고, 2026년 12월에는 하부댐 예정지에서 벌목이 재개되었습니다\n국내 유일한 100년 잣나무숲, 잣 국내 생산량 62%를 담당하는 풍천리가 사라집니다."}]$q$, $q$home$q$, $q$impact$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$home.stats.items$q$, $q$list$q$, $q$[{"number":"2019년~","label":"투쟁 시작"},{"number":"690여 회","label":"집회 횟수 (2026.12 기준)"},{"number":"148개+","label":"연대 단체"},{"number":"약 11만 1,999그루","label":"상부댐과 하부댐으로 사라질 나무"}]$q$, $q$home$q$, $q$stats$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$story.battle.timeline$q$, $q$list$q$, $q$[{"year":"2019","text":"풍천리양수발전소건설반대대책위원회를 결성했습니다. 이창후 총무와 전임 위원장들,  주민 등이 중심이 되어 주민 만장일치로 건설 반대를 결의했습니다."},{"year":"매주","text":"홍천군청 앞에서 집회를 이어왔습니다. 비가 오나 눈이 오나, 무더위와 한파 속에서도 쉬지 않았습니다. 2026년 12월 기준 690여 차, 계속"},{"year":"2024.7","text":"홍천군청 2층에서 경찰과 대치하는 사건이 발생했습니다. 이 과정에서 7명의 주민(60~80대)이 퇴거불응 혐의로 기소되어, 벌금 200~300만원이 부과 되었습니다. 총 1,800만원. 항소심 재판중(2026년 3월 기준)"},{"year":"연대","text":"전국 148개 단체가 연대했습니다. 양수발전소신규건설반대전국네트워크, 기독교환경운동연대, 강원기독교교회협의회 강원생태네트워크, 기후정의동맹 등이 함께하고 있습니다. 홍천에서는 홍천시민사회연석회의, 홍천군현안문제해결을위한 공동대책위, 홍천군 농민회, 농민약국, 강원예수살기등이 함께 하며, 아울러 강원지역 시민사회단체가 함께 하고 있습니다."},{"year":"2026.12","text":"정부가 실무 협의체 구성을 약속한 지 이틀 만인 12월 14일, 한수원이 하부댐 예정지에서 잣나무 벌목을 재개했습니다. 주민과 농민·노동·시민·종교계는 잇따라 성명과 기자회견으로 벌목 중단과 백지화를 요구하고 있습니다."},{"year":"상경","text":"대통령실과 정부 청사 앞까지 올라가 목소리를 냈습니다.홍천에서 해결되지 않는 정책적인 문제를 지속적으로 요구하고 요구하고 요구했습니다. "},{"year":"원칙","text":"모든 투쟁은 비폭력 직접행동으로 이루어졌습니다. 주민들은 폭력이 아니라 목소리로 싸웠습니다. \n우리들의 무기는 사랑입니다."}]$q$, $q$story$q$, $q$battle$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$story.reasons.cards$q$, $q$list$q$, $q$[{"title":"생태계 파괴","description":"잣나무 11만 1,999그루 벌채 예정. 2026년 12월 14일 하부댐 예정지에서 벌목이 재개됐습니다. 1,800ha 명품숲과 산양(천연기념물)·까막딱따구리·수달 등 멸종위기종 서식지가 사라집니다.","color":"forest","icon":"sparkle"},{"title":"생계 위협","description":"주민 70%가 잣 생산으로 생계 유지. 2024년 10월 이설도로 건설로 2,256그루(10.96ha)가 베였고, 2026년 12월에는 하부댐 예정지에서 벌목이 재개되었습니다.","color":"earth","icon":"money"},{"title":"건강 위협","description":"대규모 공사(84개월 예정-실제 10~15년)로 인한 소음, 분진, 진동이 7년간 이어집니다. 60~80대 고령 주민들의 건강이 심각하게 악화될 수 있습니다.","color":"warm","icon":"heart"},{"title":"공동체 와해","description":"주민들의 삶의 터전 수몰·이주 예정. 수십 년간 함께해온 마을 공동체가 해체됩니다. 한 번 흩어지면 다시 모일 수 없습니다.","color":"sky","icon":"people"}]$q$, $q$story$q$, $q$reasons$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$press.facts.items$q$, $q$list$q$, $q$[{"label":"위치","value":"강원도 홍천군 화촌면 풍천리"},{"label":"사업자","value":"한국수력원자력(한수원)"},{"label":"시공자","value":"대우건설 컨소시엄"},{"label":"시설 규모","value":"600MW (300MW × 2기)"},{"label":"사업 면적","value":"1,530,279㎡ (약 153ha)"},{"label":"총 사업비","value":"1조 7,429억원"},{"label":"벌채 예정 잣나무","value":"11만 1,999그루"},{"label":"잣나무 숲","value":"1,800ha (산림청 지정 '100대 명품숲')"},{"label":"수몰·이주 가구","value":"51가구"},{"label":"주민 생계","value":"약 70%가 잣 생산으로 생계 유지"},{"label":"멸종위기종","value":"산양(천연기념물), 까막딱따구리, 수달, 참매 등이 서식"},{"label":"투쟁 기간","value":"2019년 3월 ~ 현재 (2026년 12월 기준 8년째)"},{"label":"집회 횟수","value":"690여 회 (2026년 12월 기준)"},{"label":"주민 참여","value":"만장일치 반대"},{"label":"현재 상황","value":"2026년 12월 14일 하부댐 예정지에서 잣나무 벌목 재개"},{"label":"주요 쟁점","value":"생태계 파괴, 소음·분진, 잣 생산지 소멸, 공동체 와해"}]$q$, $q$press$q$, $q$facts$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$press.factsheet.keyNumbers$q$, $q$list$q$, $q$[{"number":"690여","label":"집회 횟수"},{"number":"11만 1,999그루","label":"벌채 예정 잣나무"},{"number":"51","label":"수몰·이주 가구"},{"number":"8년째","label":"투쟁 기간"}]$q$, $q$press$q$, $q$factsheet$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$press.factsheet.summary$q$, $q$text$q$, $q$강원도 홍천군 풍천리 주민들은 2019년부터 한수원의 양수발전소 건설 계획에 맞선 지 8년째입니다. 2026년 12월 14일 하부댐 예정지에서 잣나무 벌목이 재개되었습니다. 이 사업은 산림청이 지정한 '100대 명품숲'을 파괴하고, 11만 1,999그루의 잣나무를 벌채하며, 51가구의 삶의 터전을 수몰시킵니다.$q$, $q$press$q$, $q$factsheet$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$petition.statement.block1.p2$q$, $q$text$q$, $q$국내 잣 생산량의 62%가 풍천리 농민들의 땀으로 이루어집니다. 대한민국 최고의 잣종실이 이곳에서 생산됩니다.$q$, $q$petition$q$, $q$statement$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$petition.statement.block2.p1$q$, $q$text$q$, $q$이곳에 600MW 규모의 양수발전소가 추진되고 있습니다. 사업이 진행되면 나무 11만 1,999그루가 사라집니다. 이설도로 공사로 2,256그루가 이미 쓰러졌고, 2026년 12월 14일에는 하부댐 예정지에서 잣나무 벌목이 재개되었습니다.$q$, $q$petition$q$, $q$statement$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$petition.statement.block2.p3$q$, $q$text$q$, $q$물에 잠기거나 집을 떠나야 하는 주민은 51가구입니다. 피해가 있는 하부댐 하류지역은 포함하지도 않았습니다. 풍천리 사람들은 2019년부터 2026년 12월 현재까지 8년째 국가와 지자체에 호소하고 있습니다. 대부분은 이 마을에서 평생을 산 노인들입니다.$q$, $q$petition$q$, $q$statement$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();

INSERT INTO public.page_content (content_key, content_type, value, page, section)
VALUES ($q$petition.statement.block4.p1$q$, $q$text$q$, $q$우리가 정부에 요구하는 것은 ‘사실 확인’입니다. 그래서 만장일치토론회도 제안했습니다. 그리고 2026년 12월, 하부댐 예정지에서 진행 중인 벌목의 즉각 중단을 요구합니다.$q$, $q$petition$q$, $q$statement$q$)
ON CONFLICT (content_key) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = now();
