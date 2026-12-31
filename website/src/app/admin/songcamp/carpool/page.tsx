import { getAdminContext } from "@/lib/actions/auth";
import { formatCarpoolPhone } from "@/lib/carpool";
import {
  SONGCAMP_CARPOOL_EVENT_KEY,
  SONGCAMP_CARPOOL_KO_PATH,
  SONGCAMP_DATA_RETENTION_END,
} from "@/lib/songcamp";
import SongcampCarpoolCancelButton from "./SongcampCarpoolCancelButton";

export const dynamic = "force-dynamic";

interface TripRow {
  id: string;
  name: string;
  departure_place: string;
  departure_at: string;
  departure_time_label: string;
  closes_at: string;
  capacity: number;
  open_seats: number;
  boarded_names: string[];
  notes: string | null;
  active: boolean;
  sort_order: number;
}

interface BookingRow {
  id: number;
  trip_id: string;
  seat_no: number;
  name: string;
  phone: string;
  created_at: string;
}

function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default async function AdminSongcampCarpoolPage() {
  const { supabase } = await getAdminContext();

  const { data: tripData, error: tripError } = await supabase
    .from("carpool_trips")
    .select(
      "id, name, departure_place, departure_at, departure_time_label, closes_at, capacity, open_seats, boarded_names, notes, active, sort_order",
    )
    .eq("event_key", SONGCAMP_CARPOOL_EVENT_KEY)
    .order("sort_order", { ascending: true });
  const trips = (tripData ?? []) as TripRow[];

  const { data: bookingData, error: bookingError } = await supabase
    .from("carpool_bookings")
    .select("id, trip_id, seat_no, name, phone, created_at")
    .eq("event_key", SONGCAMP_CARPOOL_EVENT_KEY)
    .order("created_at", { ascending: true });
  const bookings = (bookingData ?? []) as BookingRow[];

  const error = tripError ?? bookingError;
  const totalOpenSeats = trips.reduce((sum, trip) => sum + trip.open_seats, 0);
  const totalBoarded = trips.reduce((sum, trip) => sum + (trip.boarded_names ?? []).length, 0);

  return (
    <div className="mx-auto max-w-4xl p-6 md:p-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-admin-text)]">송캠프 카풀</h1>
          <p className="mt-1 text-[var(--color-admin-muted)]">
            신청 {bookings.length}명 / 빈자리 {Math.max(totalOpenSeats - bookings.length, 0)}석 (확정 탑승{" "}
            {totalBoarded}명 별도) ·{" "}
            <a href={SONGCAMP_CARPOOL_KO_PATH} target="_blank" className="underline">
              신청 페이지
            </a>{" "}
            ·{" "}
            <a href="/admin/songcamp" className="underline">
              송캠프 신청
            </a>
          </p>
        </div>
        {bookings.length > 0 && (
          <a
            href="/api/admin/songcamp/carpool/export"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-forest)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-forest-light)]"
          >
            CSV 내보내기
          </a>
        )}
      </div>

      <div className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-5 py-4 text-sm leading-relaxed text-[var(--color-admin-muted)]">
        송캠프는 1월 9일(토) 출발 편만 등록되어 있습니다. 1월 10일(일) 귀환 카풀은 운행 정보가 정해지면
        같은 행사에 추가합니다. 신청자 이름·연락처는 카풀 연락에만 쓰고, <b>{SONGCAMP_DATA_RETENTION_END}</b> 이후
        남은 정보는 모두 삭제해주세요.
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
          카풀 명단을 불러오지 못했습니다: {error.message}
        </div>
      )}

      {!error && trips.length === 0 && (
        <div className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] px-6 py-12 text-center text-[var(--color-admin-muted)]">
          등록된 카풀 운행 편이 없습니다.
        </div>
      )}

      <div className="space-y-5">
        {trips.map((trip) => {
          const list = bookings.filter((booking) => booking.trip_id === trip.id);
          const remaining = Math.max(trip.open_seats - list.length, 0);
          return (
            <section
              key={trip.id}
              className="rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-admin-border)] pb-3">
                <h2 className="text-lg font-bold text-[var(--color-admin-text)]">
                  {trip.departure_place} · {trip.name}
                </h2>
                <span className="text-sm text-[var(--color-admin-muted)]">
                  {trip.departure_time_label} 출발 · 마감 {formatDateTime(trip.closes_at)} ·{" "}
                  <b className="text-[var(--color-admin-text)]">
                    신청 {list.length}/{trip.open_seats}석 · {remaining}석 남음
                  </b>
                </span>
              </div>

              <p className="mt-3 text-sm font-semibold text-[var(--color-admin-muted)]">확정 탑승</p>
              <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {(trip.boarded_names ?? []).map((name) => (
                  <li key={name} className="font-semibold text-[var(--color-admin-text)]">
                    {name}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm font-semibold text-[var(--color-admin-muted)]">좌석 신청</p>
              {list.length === 0 ? (
                <p className="mt-1 text-sm text-[var(--color-admin-muted)]">아직 신청자가 없습니다.</p>
              ) : (
                <ul className="mt-1 divide-y divide-[var(--color-admin-border)]">
                  {list.map((booking) => (
                    <li key={booking.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                      <span className="min-w-0">
                        <span className="mr-2 text-sm text-[var(--color-admin-muted)]">
                          {booking.seat_no}번
                        </span>
                        <b className="text-[var(--color-admin-text)]">{booking.name}</b>{" "}
                        <a href={`tel:${booking.phone}`} className="ml-2 text-[var(--color-sky)]">
                          {formatCarpoolPhone(booking.phone)}
                        </a>
                        <span className="ml-2 text-xs text-[var(--color-admin-muted)]">
                          {formatDateTime(booking.created_at)}
                        </span>
                      </span>
                      <SongcampCarpoolCancelButton
                        id={booking.id}
                        name={booking.name}
                        tripName={trip.name}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
