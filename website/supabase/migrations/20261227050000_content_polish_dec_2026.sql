-- 전 페이지 내용 개선 (2026-12-27)
--
-- 1) 집회 횟수: 공동대책위 기준 정기 집회 690여 회와 강원생명평화기도회 716차(2026-10-31)를 구분해 병기.
-- 2) 타임라인 12월 항목에 사진 연결, 신규 뉴스에 썸네일 연결.
-- 3) 공사 기간 10~15년 단정 표현을 우려 표현으로 완화.
-- 재실행 안전.

UPDATE public.page_content SET value = $q$[{"label":"위치","value":"강원도 홍천군 화촌면 풍천리"},{"label":"사업자","value":"한국수력원자력(한수원)"},{"label":"시공자","value":"대우건설 컨소시엄"},{"label":"시설 규모","value":"600MW (300MW × 2기)"},{"label":"사업 면적","value":"1,530,279㎡ (약 153ha)"},{"label":"총 사업비","value":"1조 7,429억원"},{"label":"벌채 예정 나무","value":"11만 1,999그루 (잣나무 49,739그루 포함, 환경영향평가서)"},{"label":"잣나무 숲","value":"1,800ha (산림청 지정 '100대 명품숲')"},{"label":"수몰·이주 가구","value":"51가구"},{"label":"주민 생계","value":"약 70%가 잣 생산으로 생계 유지"},{"label":"멸종위기종","value":"산양(천연기념물), 까막딱따구리, 수달, 참매 등이 서식"},{"label":"투쟁 기간","value":"2019년 3월 ~ 현재 (2026년 12월 기준 8년째)"},{"label":"집회 횟수","value":"정기 집회 690여 회 (공동대책위·언론 기준, 2026년 12월) · 강원생명평화기도회 716차 (2026년 10월 31일)"},{"label":"주민 참여","value":"만장일치 반대"},{"label":"현재 상황","value":"2026년 12월 14일 하부댐 예정지에서 잣나무 벌목 재개"},{"label":"주요 쟁점","value":"생태계 파괴, 소음·분진, 잣 생산지 소멸, 공동체 와해, 생존권 소멸"}]$q$, updated_at = now() WHERE content_key = $q$press.facts.items$q$;

UPDATE public.page_content SET value = $q$[{"label":"위치","value":"강원도 홍천군 화촌면 풍천리"},{"label":"사업자","value":"한국수력원자력(한수원)"},{"label":"시공자","value":"대우건설 컨소시엄"},{"label":"시설 규모","value":"600MW (300MW × 2기)"},{"label":"사업 면적","value":"1,530,279㎡ (약 153ha)"},{"label":"총 사업비","value":"1조 7,429억원"},{"label":"벌채 예정 나무","value":"11만 1,999그루 (잣나무 49,739그루 포함, 환경영향평가서)"},{"label":"잣나무 숲","value":"1,800ha (산림청 지정 '100대 명품숲'), 국내 유일·최대 100년 잣나무 숲"},{"label":"수몰 가구 및 이주 가구","value":"51가구"},{"label":"주민 생계","value":"약 70%가 잣 생산으로 생계 유지"},{"label":"멸종위기종","value":"산양(천연기념물), 까막딱따구리, 참매, 수달 등 서식"},{"label":"투쟁 기간","value":"2019년 3월 ~ 현재 (2026년 12월 기준 8년째)"},{"label":"집회 횟수","value":"정기 집회 690여 회 (공동대책위·언론 기준, 2026년 12월) · 강원생명평화기도회 716차 (2026년 10월 31일)"},{"label":"주민 참여","value":"만장일치 반대"},{"label":"현재 상황","value":"2026년 12월 14일 하부댐 예정지에서 잣나무 벌목 재개"},{"label":"주요 쟁점","value":"생태계 파괴, 소음·분진, 잣 생산지 소멸, 공동체 와해, 생존권 소멸"}]$q$, updated_at = now() WHERE content_key = $q$press.factsheet.items$q$;

UPDATE public.page_content SET value = $q$[{"title":"생태계 파괴","description":"나무 11만 1,999그루(잣나무 49,739그루 포함) 벌채 예정. 2026년 12월 14일 하부댐 예정지에서 벌목이 재개됐습니다. 1,800ha 명품숲과 산양(천연기념물)·까막딱따구리·수달 등 멸종위기종 서식지가 사라집니다.","color":"forest","icon":"sparkle"},{"title":"생계 위협","description":"주민 70%가 잣 생산으로 생계 유지. 2024년 10월 이설도로 건설로 2,256그루(10.96ha)가 베였고, 2026년 12월에는 하부댐 예정지에서 벌목이 재개되었습니다.","color":"earth","icon":"money"},{"title":"건강 위협","description":"대규모 공사(84개월 예정)로 인한 소음, 분진, 진동이 장기간 이어질 수 있습니다. 60~80대 고령 주민들의 건강이 심각하게 악화될 수 있다는 우려가 있습니다.","color":"warm","icon":"heart"},{"title":"공동체 와해","description":"주민들의 삶의 터전 수몰·이주 예정. 수십 년간 함께해온 마을 공동체가 해체됩니다. 한 번 흩어지면 다시 모일 수 없습니다.","color":"sky","icon":"people"}]$q$, updated_at = now() WHERE content_key = $q$story.reasons.cards$q$;

UPDATE public.page_content SET value = $q$[{"year":"2019","text":"풍천리양수발전소건설반대대책위원회를 결성했습니다. 이창후 총무와 전임 위원장들,  주민 등이 중심이 되어 주민 만장일치로 건설 반대를 결의했습니다."},{"year":"매주","text":"홍천군청 앞에서 정기 집회를 이어왔습니다. 비가 오나 눈이 오나, 무더위와 한파 속에서도 쉬지 않았습니다. 정기 집회 690여 차(공동대책위 기준, 2026년 12월), 강원생명평화기도회는 2026년 10월 31일 716차를 맞았습니다."},{"year":"2024.7","text":"홍천군청 2층에서 경찰과 대치하는 사건이 발생했습니다. 이 과정에서 7명의 주민(60~80대)이 퇴거불응 혐의로 기소되어, 벌금 200~300만원이 부과 되었습니다. 총 1,800만원. 항소심 재판중(2026년 3월 기준)"},{"year":"연대","text":"전국 148개 단체가 연대했습니다. 양수발전소신규건설반대전국네트워크, 기독교환경운동연대, 강원기독교교회협의회 강원생태네트워크, 기후정의동맹 등이 함께하고 있습니다. 홍천에서는 홍천시민사회연석회의, 홍천군현안문제해결을위한 공동대책위, 홍천군 농민회, 농민약국, 강원예수살기등이 함께 하며, 아울러 강원지역 시민사회단체가 함께 하고 있습니다."},{"year":"2026.12","text":"정부가 실무 협의체 구성을 약속한 지 이틀 만인 12월 14일, 한수원이 하부댐 예정지에서 잣나무 벌목을 재개했습니다. 주민과 농민·노동·시민·종교계는 잇따라 성명과 기자회견으로 벌목 중단과 백지화를 요구하고 있습니다."},{"year":"상경","text":"대통령실과 정부 청사 앞까지 올라가 목소리를 냈습니다.홍천에서 해결되지 않는 정책적인 문제를 지속적으로 요구하고 요구하고 요구했습니다. "},{"year":"원칙","text":"모든 투쟁은 비폭력 직접행동으로 이루어졌습니다. 주민들은 폭력이 아니라 목소리로 싸웠습니다. \n우리들의 무기는 사랑입니다."}]$q$, updated_at = now() WHERE content_key = $q$story.battle.timeline$q$;


UPDATE public.timeline_events
SET image_url = $q$https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-khan.jpg$q$,
    image_alt = $q$2026년 12월 14일 하부댐 예정지 인근에서 베어져 쓰러진 잣나무들$q$,
    updated_at = now()
WHERE title = $q$2026년 12월 14일 하부댐 예정지 잣나무 벌목 재개 — “실무협의체 약속 이틀 만에”$q$;

UPDATE public.timeline_events
SET image_url = $q$https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261216-county-press-conference-yna.jpg$q$,
    image_alt = $q$2026년 12월 16일 홍천군청 앞에서 열린 기자회견에 모인 주민과 시민단체$q$,
    updated_at = now()
WHERE title = $q$2026년 12월 16~18일 농민·노동·시민·종교계 잇단 성명과 기자회견$q$;

UPDATE public.news SET thumbnail_url = $q$https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-khan.jpg$q$, updated_at = now() WHERE slug = 'khan-logging-resumes-december-2026';
UPDATE public.news SET thumbnail_url = $q$https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-pressian.jpg$q$, updated_at = now() WHERE slug IN ('yna-logging-halt-demanded-december-2026','pressian-logging-resumed-resistance-december-2026');
UPDATE public.news SET thumbnail_url = $q$https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261216-county-press-conference-yna.jpg$q$, updated_at = now() WHERE slug = 'yna-civic-groups-cancel-december-2026';
UPDATE public.news SET thumbnail_url = $q$https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20260805-minister-meeting-khan.jpg$q$, updated_at = now() WHERE slug = 'khan-minister-no-illegality-august-2026';

