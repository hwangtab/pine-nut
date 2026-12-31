-- 행사 공용 카풀(운행 편 + 좌석 예약). 기존 목자르기 카풀(carpool_riders)은 과거 기록으로 두고,
-- 새 행사들은 event_key + trip 단위로 차량·좌석을 관리한다.
-- 쓰기는 API(service role)만 하고, 읽기·삭제는 관리자만 한다.

CREATE TABLE carpool_trips (
  id                   TEXT PRIMARY KEY,
  event_key            TEXT NOT NULL,
  name                 TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 80),
  direction            TEXT NOT NULL DEFAULT 'outbound' CHECK (direction IN ('outbound', 'return')),
  departure_place      TEXT NOT NULL,
  departure_at         TIMESTAMPTZ NOT NULL,
  departure_time_label TEXT NOT NULL,
  closes_at            TIMESTAMPTZ NOT NULL,
  capacity             SMALLINT NOT NULL CHECK (capacity BETWEEN 1 AND 20),
  open_seats           SMALLINT NOT NULL CHECK (open_seats BETWEEN 0 AND 20),
  boarded_names        TEXT[] NOT NULL DEFAULT '{}',
  notes                TEXT,
  active               BOOLEAN NOT NULL DEFAULT true,
  sort_order           INTEGER NOT NULL DEFAULT 0,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT carpool_trips_open_seats_within_capacity CHECK (open_seats <= capacity)
);

CREATE INDEX idx_carpool_trips_event ON carpool_trips (event_key, sort_order);

CREATE TABLE carpool_bookings (
  id          BIGSERIAL PRIMARY KEY,
  event_key   TEXT NOT NULL,
  direction   TEXT NOT NULL CHECK (direction IN ('outbound', 'return')),
  trip_id     TEXT NOT NULL REFERENCES carpool_trips(id) ON DELETE CASCADE,
  seat_no     SMALLINT NOT NULL CHECK (seat_no BETWEEN 1 AND 20),
  name        TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 40),
  phone       TEXT NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 15),
  ip_hash     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  -- 같은 차량의 같은 좌석은 한 명만
  CONSTRAINT carpool_bookings_seat_unique UNIQUE (trip_id, seat_no),
  -- 같은 행사·같은 방향에서는 한 번호로 한 자리만 (왕복은 방향이 달라 각각 가능)
  CONSTRAINT carpool_bookings_phone_unique UNIQUE (event_key, direction, phone)
);

CREATE INDEX idx_carpool_bookings_event_recent ON carpool_bookings (event_key, ip_hash, created_at DESC);

ALTER TABLE carpool_trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE carpool_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "carpool_trips_admin_select" ON carpool_trips
  FOR SELECT TO authenticated USING (is_active_admin());
CREATE POLICY "carpool_trips_editor_write" ON carpool_trips
  FOR ALL TO authenticated USING (admin_can_edit()) WITH CHECK (admin_can_edit());

CREATE POLICY "carpool_bookings_admin_select" ON carpool_bookings
  FOR SELECT TO authenticated USING (is_active_admin());
CREATE POLICY "carpool_bookings_editor_update" ON carpool_bookings
  FOR UPDATE TO authenticated USING (admin_can_edit()) WITH CHECK (admin_can_edit());
CREATE POLICY "carpool_bookings_editor_delete" ON carpool_bookings
  FOR DELETE TO authenticated USING (admin_can_edit());

-- 송캠프(2027-01-09 ~ 10) 1월 9일 서울 출발 카풀.
-- 연신내 5인승: 황경하·세민 확정 / 광화문 향린교회 앞 9인승: 삼각전파사 확정.
-- 1월 10일 귀환 카풀은 운행 정보가 정해지면 같은 event_key('songcamp-2027')에 direction='return'으로 추가한다.
INSERT INTO carpool_trips (
  id, event_key, name, direction, departure_place, departure_at, departure_time_label,
  closes_at, capacity, open_seats, boarded_names, notes, active, sort_order
) VALUES
(
  'songcamp-20270109-yeonsinnae',
  'songcamp-2027',
  '연신내 5인승',
  'outbound',
  '연신내역',
  '2027-01-09T10:00:00+09:00',
  '오전 10시',
  '2027-01-09T09:00:00+09:00',
  5,
  3,
  ARRAY['황경하', '세민'],
  '황경하·세민 탑승 확정',
  true,
  1
),
(
  'songcamp-20270109-gwanghwamun',
  'songcamp-2027',
  '광화문 향린교회 앞 9인승',
  'outbound',
  '광화문 향린교회 앞',
  '2027-01-09T10:00:00+09:00',
  '오전 10시',
  '2027-01-09T09:00:00+09:00',
  9,
  7,
  ARRAY['삼각전파사'],
  '삼각전파사 탑승 확정',
  true,
  2
)
ON CONFLICT (id) DO NOTHING;
