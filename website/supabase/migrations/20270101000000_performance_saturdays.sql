-- 매주 토요일 ‘우리가 나무다’ 문화제 출연 신청.
-- 회차(performance_occurrences)마다 출연 정원 5팀. 신청은 API(service role)만 쓰고,
-- 신청자 명단은 관리자만 읽는다. 공개 라인업은 개인정보 없는 별도 뷰로만 노출한다.

CREATE TABLE performance_occurrences (
  id                     BIGSERIAL PRIMARY KEY,
  series_key             TEXT NOT NULL,
  starts_at              TIMESTAMPTZ NOT NULL,
  venue_name             TEXT NOT NULL,
  venue_address          TEXT,
  capacity               SMALLINT NOT NULL DEFAULT 5 CHECK (capacity BETWEEN 1 AND 10),
  application_opens_at   TIMESTAMPTZ NOT NULL,
  application_closes_at  TIMESTAMPTZ NOT NULL,
  lineup_published       BOOLEAN NOT NULL DEFAULT false,
  active                 BOOLEAN NOT NULL DEFAULT true,
  notes                  TEXT,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT performance_occurrences_series_start_unique UNIQUE (series_key, starts_at),
  CONSTRAINT performance_occurrences_window_check CHECK (application_closes_at <= starts_at)
);

CREATE INDEX idx_performance_occurrences_series_start
  ON performance_occurrences (series_key, starts_at);

CREATE TABLE performance_applications (
  id             BIGSERIAL PRIMARY KEY,
  occurrence_id  BIGINT NOT NULL REFERENCES performance_occurrences(id) ON DELETE CASCADE,
  locale         TEXT NOT NULL DEFAULT 'ko' CHECK (locale IN ('ko', 'en')),
  team_name      TEXT NOT NULL CHECK (char_length(btrim(team_name)) BETWEEN 1 AND 80),
  contact_name   TEXT NOT NULL CHECK (char_length(btrim(contact_name)) BETWEEN 1 AND 40),
  phone          TEXT NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 15),
  email          TEXT CHECK (email IS NULL OR (char_length(email) <= 120 AND position('@' IN email) > 1)),
  genre          TEXT NOT NULL,
  member_count   SMALLINT NOT NULL CHECK (member_count BETWEEN 1 AND 30),
  meal_count     SMALLINT NOT NULL DEFAULT 0 CHECK (meal_count BETWEEN 0 AND 30),
  links          TEXT CHECK (links IS NULL OR char_length(links) <= 500),
  intro          TEXT NOT NULL CHECK (char_length(btrim(intro)) BETWEEN 1 AND 1000),
  needs          TEXT CHECK (needs IS NULL OR char_length(needs) <= 500),
  status         TEXT NOT NULL DEFAULT 'submitted'
                 CHECK (status IN ('submitted', 'confirmed', 'waitlisted', 'declined')),
  slot_label     TEXT CHECK (slot_label IS NULL OR char_length(slot_label) <= 40),
  consent_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip_hash        TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT performance_applications_occurrence_phone_unique UNIQUE (occurrence_id, phone)
);

CREATE INDEX idx_performance_applications_occurrence_status
  ON performance_applications (occurrence_id, status, created_at);
CREATE INDEX idx_performance_applications_ip_recent
  ON performance_applications (ip_hash, created_at DESC);

ALTER TABLE performance_occurrences ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_applications ENABLE ROW LEVEL SECURITY;

-- 회차 정보는 공개 페이지에서 익명으로 읽는다 (활성 회차만).
CREATE POLICY "performance_occurrences_public_read" ON performance_occurrences
  FOR SELECT TO anon, authenticated USING (active = true);
CREATE POLICY "performance_occurrences_admin_select" ON performance_occurrences
  FOR SELECT TO authenticated USING (is_active_admin());
CREATE POLICY "performance_occurrences_editor_write" ON performance_occurrences
  FOR ALL TO authenticated USING (admin_can_edit()) WITH CHECK (admin_can_edit());

-- 신청서에는 연락처가 있으므로 관리자만 읽고, 쓰기는 service role API만 한다.
CREATE POLICY "performance_applications_admin_select" ON performance_applications
  FOR SELECT TO authenticated USING (is_active_admin());
CREATE POLICY "performance_applications_editor_update" ON performance_applications
  FOR UPDATE TO authenticated USING (admin_can_edit()) WITH CHECK (admin_can_edit());
CREATE POLICY "performance_applications_editor_delete" ON performance_applications
  FOR DELETE TO authenticated USING (admin_can_edit());

-- 공개 라인업: 라인업 공개된 회차의 확정 팀 이름·장르·시간만 노출한다. 연락처 없음.
CREATE VIEW performance_public_lineups WITH (security_barrier = true) AS
SELECT
  a.id,
  a.occurrence_id,
  o.series_key,
  o.starts_at,
  a.team_name,
  a.genre,
  a.slot_label
FROM performance_applications a
JOIN performance_occurrences o ON o.id = a.occurrence_id
WHERE a.status = 'confirmed'
  AND o.lineup_published = true
  AND o.active = true;

GRANT SELECT ON performance_public_lineups TO anon, authenticated;

-- 2027년 1~2월 토요일 회차. 1월 9일은 송캠프 주말이라 제외.
INSERT INTO performance_occurrences (
  series_key, starts_at, venue_name, venue_address, capacity,
  application_opens_at, application_closes_at, lineup_published, active, notes
) VALUES
(
  'uri-ga-namuda', '2027-01-16T12:30:00+09:00', '풍천리 마을회관 앞', '강원특별자치도 홍천군 화촌면 풍천리', 5,
  '2026-12-31T00:00:00+09:00', '2027-01-14T23:59:59+09:00', false, true, '첫 회차'
),
(
  'uri-ga-namuda', '2027-01-23T12:30:00+09:00', '풍천리 마을회관 앞', '강원특별자치도 홍천군 화촌면 풍천리', 5,
  '2026-12-31T00:00:00+09:00', '2027-01-21T23:59:59+09:00', false, true, NULL
),
(
  'uri-ga-namuda', '2027-01-30T12:30:00+09:00', '풍천리 마을회관 앞', '강원특별자치도 홍천군 화촌면 풍천리', 5,
  '2026-12-31T00:00:00+09:00', '2027-01-28T23:59:59+09:00', false, true, NULL
),
(
  'uri-ga-namuda', '2027-02-06T12:30:00+09:00', '풍천리 마을회관 앞', '강원특별자치도 홍천군 화촌면 풍천리', 5,
  '2026-12-31T00:00:00+09:00', '2027-02-04T23:59:59+09:00', false, true, NULL
),
(
  'uri-ga-namuda', '2027-02-13T12:30:00+09:00', '풍천리 마을회관 앞', '강원특별자치도 홍천군 화촌면 풍천리', 5,
  '2026-12-31T00:00:00+09:00', '2027-02-11T23:59:59+09:00', false, true, NULL
)
ON CONFLICT (series_key, starts_at) DO NOTHING;
