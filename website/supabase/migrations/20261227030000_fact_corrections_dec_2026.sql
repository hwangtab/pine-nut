-- 사실 정정 및 잔여 최신화 (2026-12-27)
--
-- 1) 환경영향평가서 기준 훼손 수목은 총 11만 1,999그루이며 잣나무는 49,739그루다
--    (강원도민일보 2026-11-19 기획기사). "잣나무 11만 1,999그루" 서술을 바로잡는다.
-- 2) 문화예술인 공동성명은 문화예술인 623명 + 시민 126명 = 총 748명이다.
-- 3) 운영 DB에만 남아 있던 press.factsheet.items(705회, 11만 1,199그루)를 최신 값으로 교체한다.
-- 4) 7월 16일 보도 문구의 705차를 690여 차로 맞춘다.
-- 재실행 안전: 지정된 키/항목만 값으로 덮어쓴다.

UPDATE public.page_content SET value = $q$[{"title":"이미 시작된 벌목","desc":"2026년 12월 14일, 하부댐 예정지에서 잣나무 벌목이 재개됐습니다. 잣나무를 포함해 모두 11만 1,999그루(잣나무 49,739그루), 153ha의 숲이 사라질 예정이며 산양·까막딱따구리·수달 서식지가 함께 사라집니다"},{"title":"소음·분진","desc":"본공사 84개월(7년) 공사가 예정되어 있습니다. 총사업비 1조 7,429억원 규모의 대규모 장기간 공사로 고령 주민들의 생존권이 위협받습니다"},{"title":"공동체 와해","desc":"찬성과 반대, 수몰과 이주로 수십 년간 이어온 마을 공동체가 해체됩니다"},{"title":"생계 위협","desc":"주민 70%가 잣 생산에 의존. 2024년 10월 이설도로 공사로 2,256그루가 베였고, 2026년 12월에는 하부댐 예정지에서 벌목이 재개되었습니다\n국내 유일한 100년 잣나무숲, 잣 국내 생산량 62%를 담당하는 풍천리가 사라집니다."}]$q$, updated_at = now() WHERE content_key = $q$home.impact.cards$q$;

UPDATE public.page_content SET value = $q$[{"title":"생태계 파괴","description":"나무 11만 1,999그루(잣나무 49,739그루 포함) 벌채 예정. 2026년 12월 14일 하부댐 예정지에서 벌목이 재개됐습니다. 1,800ha 명품숲과 산양(천연기념물)·까막딱따구리·수달 등 멸종위기종 서식지가 사라집니다.","color":"forest","icon":"sparkle"},{"title":"생계 위협","description":"주민 70%가 잣 생산으로 생계 유지. 2024년 10월 이설도로 건설로 2,256그루(10.96ha)가 베였고, 2026년 12월에는 하부댐 예정지에서 벌목이 재개되었습니다.","color":"earth","icon":"money"},{"title":"건강 위협","description":"대규모 공사(84개월 예정-실제 10~15년)로 인한 소음, 분진, 진동이 7년간 이어집니다. 60~80대 고령 주민들의 건강이 심각하게 악화될 수 있습니다.","color":"warm","icon":"heart"},{"title":"공동체 와해","description":"주민들의 삶의 터전 수몰·이주 예정. 수십 년간 함께해온 마을 공동체가 해체됩니다. 한 번 흩어지면 다시 모일 수 없습니다.","color":"sky","icon":"people"}]$q$, updated_at = now() WHERE content_key = $q$story.reasons.cards$q$;

UPDATE public.page_content SET value = $q$[{"label":"위치","value":"강원도 홍천군 화촌면 풍천리"},{"label":"사업자","value":"한국수력원자력(한수원)"},{"label":"시공자","value":"대우건설 컨소시엄"},{"label":"시설 규모","value":"600MW (300MW × 2기)"},{"label":"사업 면적","value":"1,530,279㎡ (약 153ha)"},{"label":"총 사업비","value":"1조 7,429억원"},{"label":"벌채 예정 나무","value":"11만 1,999그루 (잣나무 49,739그루 포함, 환경영향평가서)"},{"label":"잣나무 숲","value":"1,800ha (산림청 지정 '100대 명품숲')"},{"label":"수몰·이주 가구","value":"51가구"},{"label":"주민 생계","value":"약 70%가 잣 생산으로 생계 유지"},{"label":"멸종위기종","value":"산양(천연기념물), 까막딱따구리, 수달, 참매 등이 서식"},{"label":"투쟁 기간","value":"2019년 3월 ~ 현재 (2026년 12월 기준 8년째)"},{"label":"집회 횟수","value":"690여 회 (2026년 12월 기준, 공동대책위·언론 보도)"},{"label":"주민 참여","value":"만장일치 반대"},{"label":"현재 상황","value":"2026년 12월 14일 하부댐 예정지에서 잣나무 벌목 재개"},{"label":"주요 쟁점","value":"생태계 파괴, 소음·분진, 잣 생산지 소멸, 공동체 와해, 생존권 소멸"}]$q$, updated_at = now() WHERE content_key = $q$press.facts.items$q$;

UPDATE public.page_content SET value = $q$[{"label":"위치","value":"강원도 홍천군 화촌면 풍천리"},{"label":"사업자","value":"한국수력원자력(한수원)"},{"label":"시공자","value":"대우건설 컨소시엄"},{"label":"시설 규모","value":"600MW (300MW × 2기)"},{"label":"사업 면적","value":"1,530,279㎡ (약 153ha)"},{"label":"총 사업비","value":"1조 7,429억원"},{"label":"벌채 예정 나무","value":"11만 1,999그루 (잣나무 49,739그루 포함, 환경영향평가서)"},{"label":"잣나무 숲","value":"1,800ha (산림청 지정 '100대 명품숲'), 국내 유일·최대 100년 잣나무 숲"},{"label":"수몰 가구 및 이주 가구","value":"51가구"},{"label":"주민 생계","value":"약 70%가 잣 생산으로 생계 유지"},{"label":"멸종위기종","value":"산양(천연기념물), 까막딱따구리, 참매, 수달 등 서식"},{"label":"투쟁 기간","value":"2019년 3월 ~ 현재 (2026년 12월 기준 8년째)"},{"label":"집회 횟수","value":"690여 회 (2026년 12월 기준, 공동대책위·언론 보도)"},{"label":"주민 참여","value":"만장일치 반대"},{"label":"현재 상황","value":"2026년 12월 14일 하부댐 예정지에서 잣나무 벌목 재개"},{"label":"주요 쟁점","value":"생태계 파괴, 소음·분진, 잣 생산지 소멸, 공동체 와해, 생존권 소멸"}]$q$, updated_at = now() WHERE content_key = $q$press.factsheet.items$q$;

UPDATE public.page_content SET value = $q$[{"number":"690여","label":"집회 횟수"},{"number":"11만 1,999그루","label":"벌채 예정 나무 (잣나무 49,739 포함)"},{"number":"51","label":"수몰·이주 가구"},{"number":"8년째","label":"투쟁 기간 (2026년 12월 기준)"}]$q$, updated_at = now() WHERE content_key = $q$press.factsheet.keyNumbers$q$;

UPDATE public.page_content SET value = $q$강원도 홍천군 풍천리 주민들은 2019년부터 한수원의 양수발전소 건설 계획에 맞선 지 8년째입니다. 2026년 12월 14일 하부댐 예정지에서 잣나무 벌목이 재개되었습니다. 이 사업은 산림청이 지정한 '100대 명품숲'을 파괴하고, 나무 11만 1,999그루(잣나무 49,739그루 포함)를 벌채하며, 51가구의 삶의 터전을 수몰시킵니다.$q$, updated_at = now() WHERE content_key = $q$press.factsheet.summary$q$;


UPDATE public.timeline_events
SET title = '문화예술인 623명·시민 126명 등 748명, 풍천리 양수발전소 백지화 촉구',
    description = '문화예술인 623명과 시민 126명, 모두 748명이 공동성명을 내고 풍천리 양수발전소 백지화를 촉구했습니다. 공동성명서는 청와대에 전달되었습니다.',
    updated_at = now()
WHERE title = '문화예술인 748명, 풍천리 양수발전소 백지화 촉구';

UPDATE public.news
SET summary = replace(summary, '705차', '690여 차'),
    content = replace(content, '705차', '690여 차'),
    updated_at = now()
WHERE slug = 'news-2026-07-16-frgtc2';

UPDATE public.page_content
SET value = replace(value, '705차', '690여 차'),
    updated_at = now()
WHERE content_key = 'press.factsheet.items' AND value LIKE '%705%';
