-- 관리자 서명 현황(/admin/signatures) 집계 보조 인덱스.
--
-- signature_admin_stats() RPC가 지역 분포·공개 동의율·중복 후보를 매 페이지 로드마다
-- signatures 전체에서 계산한다. 현재 인덱스는 created_at / region_top 단일 컬럼뿐이라
-- (region_top <> '미상' + count / name_public 필터)와 (name, region_top, region_sub
-- GROUP BY)가 순차 스캔·정렬로 처리된다. 서명 수가 커질수록 느려지지 않도록
-- 집계에 쓰이는 컬럼 조합을 인덱스로 덮는다. (함수 정의·반환 형태는 변경 없음)
CREATE INDEX IF NOT EXISTS idx_signatures_region_name_public
  ON signatures (region_top, name_public);

CREATE INDEX IF NOT EXISTS idx_signatures_duplicate_group
  ON signatures (name, region_top, region_sub);
