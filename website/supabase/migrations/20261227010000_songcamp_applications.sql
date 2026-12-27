-- 풍천리 송캠프(2027-01-09 ~ 01-10) 참가 신청.
-- 심사·선발이 없으므로 상태 컬럼을 두지 않는다. 쓰기는 /api/songcamp(service role)만 하고,
-- 읽기·수정·삭제는 관리자만 한다. 신청 정보는 2027-02-28 이후 관리자가 파기한다.

CREATE TABLE songcamp_applications (
  id                BIGSERIAL PRIMARY KEY,
  locale            TEXT NOT NULL DEFAULT 'ko' CHECK (locale IN ('ko', 'en')),
  name              TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 40),
  phone             TEXT NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 15),
  email             TEXT NOT NULL CHECK (char_length(email) BETWEEN 3 AND 120 AND position('@' IN email) > 1),
  roles             TEXT[] NOT NULL CHECK (cardinality(roles) BETWEEN 1 AND 11),
  participation_type TEXT NOT NULL CHECK (participation_type IN ('existing', 'new', 'both')),
  schedule          TEXT NOT NULL CHECK (schedule IN ('both', 'day1', 'day2', 'partial')),
  partial_schedule  TEXT CHECK (partial_schedule IS NULL OR char_length(partial_schedule) <= 200),
  carpool           TEXT NOT NULL CHECK (carpool IN ('yes', 'no', 'undecided')),
  lodging           TEXT NOT NULL CHECK (lodging IN ('yes', 'no')),
  existing_song_url TEXT CHECK (existing_song_url IS NULL OR char_length(existing_song_url) <= 500),
  instruments       TEXT CHECK (instruments IS NULL OR char_length(instruments) <= 300),
  interests         TEXT[] NOT NULL DEFAULT '{}',
  intro             TEXT CHECK (intro IS NULL OR char_length(intro) <= 1000),
  consent_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip_hash           TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- 같은 번호로 두 번 접수되지 않게 한다. 내용 변경은 오픈채팅으로 안내한다.
  CONSTRAINT songcamp_applications_phone_unique UNIQUE (phone)
);

CREATE INDEX idx_songcamp_applications_ip_recent
  ON songcamp_applications (ip_hash, created_at DESC);

ALTER TABLE songcamp_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "songcamp_applications_admin_select" ON songcamp_applications
  FOR SELECT TO authenticated USING (is_active_admin());

CREATE POLICY "songcamp_applications_editor_update" ON songcamp_applications
  FOR UPDATE TO authenticated USING (admin_can_edit()) WITH CHECK (admin_can_edit());

CREATE POLICY "songcamp_applications_editor_delete" ON songcamp_applications
  FOR DELETE TO authenticated USING (admin_can_edit());
