-- 주말 공연 회차 정원(5팀)을 동시에 확정하더라도 넘지 않도록 DB에서 막는다.
-- 관리자 둘이 거의 같은 순간에 확정 버튼을 눌러도, 회차별 advisory lock으로 한 건씩 처리된다.

CREATE OR REPLACE FUNCTION enforce_performance_capacity()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  cap INTEGER;
  confirmed_count INTEGER;
  needs_check BOOLEAN;
BEGIN
  -- 확정 상태가 새로 생기거나 다른 회차에서 넘어올 때만 검사한다.
  -- 이미 확정된 신청의 시간 메모만 고치는 UPDATE는 막지 않는다.
  IF TG_OP = 'INSERT' THEN
    needs_check := NEW.status = 'confirmed';
  ELSE
    needs_check := NEW.status = 'confirmed'
      AND (OLD.status IS DISTINCT FROM 'confirmed'
        OR OLD.occurrence_id IS DISTINCT FROM NEW.occurrence_id);
  END IF;

  IF needs_check THEN
    PERFORM pg_advisory_xact_lock(NEW.occurrence_id);

    SELECT capacity INTO cap
    FROM performance_occurrences
    WHERE id = NEW.occurrence_id;

    SELECT count(*) INTO confirmed_count
    FROM performance_applications
    WHERE occurrence_id = NEW.occurrence_id
      AND status = 'confirmed'
      AND id <> NEW.id;

    IF confirmed_count >= cap THEN
      RAISE EXCEPTION 'performance_capacity_full' USING ERRCODE = 'P0001';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER performance_applications_capacity_guard
  BEFORE INSERT OR UPDATE OF status, occurrence_id ON performance_applications
  FOR EACH ROW
  EXECUTE FUNCTION enforce_performance_capacity();
