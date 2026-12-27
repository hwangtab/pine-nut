-- 2026-12 타임라인 항목 사진 연결 보정 (2026-12-27)
--
-- 직전 마이그레이션(20261227050000)이 제목 앞에 날짜가 붙은 형태를 찾았으나
-- 실제 DB 제목에는 날짜가 없다. 제목과 날짜를 함께 걸어 사진을 연결한다.

UPDATE public.timeline_events
SET image_url = 'https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261215-logging-khan.jpg',
    image_alt = '2026년 12월 14일 하부댐 예정지 인근에서 베어져 쓰러진 잣나무들',
    updated_at = now()
WHERE date = '2026년 12월 14일'
  AND title = '하부댐 예정지 잣나무 벌목 재개 — “실무협의체 약속 이틀 만에”'
  AND (image_url IS NULL OR image_url LIKE '%20261215-logging-khan.jpg');

UPDATE public.timeline_events
SET image_url = 'https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/20261216-county-press-conference-yna.jpg',
    image_alt = '2026년 12월 16일 홍천군청 앞에서 열린 기자회견에 모인 주민과 시민단체',
    updated_at = now()
WHERE date = '2026년 12월 16~18일'
  AND title = '농민·노동·시민·종교계 잇단 성명과 기자회견'
  AND (image_url IS NULL OR image_url LIKE '%20261216-county-press-conference-yna.jpg');
