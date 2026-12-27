-- 뉴스 썸네일 누락 4건 보충 (2026-12-27)
-- 유튜브 영상 2건은 공식 썸네일, 강원일보·노컷뉴스 1건은 각 기사 대표 이미지를
-- Supabase Storage(images/news)에 업로드한 뒤 연결한다. 이미 썸네일이 있으면 건드리지 않는다.

UPDATE public.news SET thumbnail_url = 'https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/news/20261218-nocut-christian-press-conference.jpg', updated_at = now()
WHERE slug = 'nocutnews-christian-press-conference-december-2026' AND (thumbnail_url IS NULL OR thumbnail_url = '');

UPDATE public.news SET thumbnail_url = 'https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/news/20260820-saeal-media-youtube.jpg', updated_at = now()
WHERE slug = 'news-2026-08-20-mepc3c' AND (thumbnail_url IS NULL OR thumbnail_url = '');

UPDATE public.news SET thumbnail_url = 'https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/news/20260716-chuncheon-mbc-youtube.jpg', updated_at = now()
WHERE slug = 'news-2026-07-16-frgtc2' AND (thumbnail_url IS NULL OR thumbnail_url = '');

UPDATE public.news SET thumbnail_url = 'https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/news/20260704-kwnews-construction-halt.jpg', updated_at = now()
WHERE slug = 'news-2026-07-04-kv0t9l' AND (thumbnail_url IS NULL OR thumbnail_url = '');
