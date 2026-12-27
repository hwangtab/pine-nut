-- 풍천리 현황 최신화 후속 (2026-12-27)
--
-- 1) 후원 페이지에 운영 화면까지 노출되던 "(미완성)" 메모를 제거한다.
-- 2) 서명 성명서 '국가폭력' 문단 끝에 2026년 12월 14일 하부댐 예정지 벌목 재개 사실을 덧붙인다.
--    이미 같은 문장이 있으면 건드리지 않는다(재실행 안전).

UPDATE public.page_content
SET value = replace(value, '(미완성)', ''),
    updated_at = now()
WHERE content_key = 'donate.campaign.text'
  AND value LIKE '%(미완성)%';

UPDATE public.page_content
SET value = value || ' 2026년 12월 12일 정부는 실무 협의체 구성을 약속했지만, 그 이틀 뒤인 12월 14일 한수원은 하부댐 예정지에서 잣나무 벌목을 재개했습니다.',
    updated_at = now()
WHERE content_key = 'petition.statement.block4.violence'
  AND value NOT LIKE '%하부댐 예정지에서 잣나무 벌목을 재개%';
