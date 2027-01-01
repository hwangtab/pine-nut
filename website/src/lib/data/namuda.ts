import "server-only";

import { createSupabaseAnonClient } from "@/lib/supabase-anon";
import {
  NAMUDA_SERIES_KEY,
  type NamudaLineup,
  type NamudaOccurrence,
} from "@/lib/namuda";

interface OccurrenceRow {
  id: number;
  starts_at: string;
  venue_name: string;
  venue_address: string | null;
  capacity: number;
  application_opens_at: string;
  application_closes_at: string;
  lineup_published: boolean;
  notes: string | null;
}

interface LineupRow {
  occurrence_id: number;
  team_name: string;
  genre: string;
  slot_label: string | null;
}

export interface NamudaPublicData {
  occurrences: NamudaOccurrence[];
  lineups: NamudaLineup[];
  failed: boolean;
}

/**
 * 공개 페이지용 회차·확정 라인업. 익명 읽기(RLS)로만 조회하며 연락처는 가져오지 않는다.
 * 회차가 지난 것도 호출부에서 걸러 쓸 수 있게 전부 내려준다.
 */
export async function getNamudaPublicData(): Promise<NamudaPublicData> {
  const supabase = createSupabaseAnonClient();
  if (!supabase) return { occurrences: [], lineups: [], failed: true };

  const { data: occurrenceData, error: occurrenceError } = await supabase
    .from("performance_occurrences")
    .select(
      "id, starts_at, venue_name, venue_address, capacity, application_opens_at, application_closes_at, lineup_published, notes",
    )
    .eq("series_key", NAMUDA_SERIES_KEY)
    .eq("active", true)
    .order("starts_at", { ascending: true });
  if (occurrenceError) {
    console.error("namuda: occurrences fetch failed", occurrenceError.message);
    return { occurrences: [], lineups: [], failed: true };
  }

  const { data: lineupData, error: lineupError } = await supabase
    .from("performance_public_lineups")
    .select("occurrence_id, team_name, genre, slot_label")
    .eq("series_key", NAMUDA_SERIES_KEY)
    .order("id", { ascending: true });
  if (lineupError) {
    console.error("namuda: lineups fetch failed", lineupError.message);
  }

  const occurrences: NamudaOccurrence[] = ((occurrenceData ?? []) as OccurrenceRow[]).map((row) => ({
    id: row.id,
    startsAt: row.starts_at,
    venueName: row.venue_name,
    venueAddress: row.venue_address,
    capacity: row.capacity,
    applicationOpensAt: row.application_opens_at,
    applicationClosesAt: row.application_closes_at,
    lineupPublished: row.lineup_published,
    notes: row.notes,
  }));

  const lineups: NamudaLineup[] = ((lineupData ?? []) as LineupRow[]).map((row) => ({
    occurrenceId: row.occurrence_id,
    teamName: row.team_name,
    genre: row.genre,
    slotLabel: row.slot_label,
  }));

  return { occurrences, lineups, failed: false };
}
