-- 송캠프 역할 선택지 확장(사진 촬영·그림·시각예술 추가)에 맞춰 roles 개수 상한을 11 → 20으로 올린다.
-- 역할 값 자체는 코드(ROLE_OPTIONS)가 검증하고, DB는 배열 길이와 최소 1개만 보장한다.
-- 기존 신청 행은 11개 이하이므로 그대로 제약을 통과한다.

ALTER TABLE songcamp_applications
  DROP CONSTRAINT IF EXISTS songcamp_applications_roles_check;

ALTER TABLE songcamp_applications
  ADD CONSTRAINT songcamp_applications_roles_check
  CHECK (cardinality(roles) BETWEEN 1 AND 20);
