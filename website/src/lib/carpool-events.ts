// 공개 카풀 페이지·API가 함께 쓰는 응답 타입. 이 파일은 클라이언트 번들에도 실린다.
// 신청자 이름·연락처는 절대 넣지 않는다.

export interface PublicCarpoolTrip {
  id: string;
  name: string;
  direction: "outbound" | "return";
  departurePlace: string;
  departureAt: string;
  departureTimeLabel: string;
  closesAt: string;
  capacity: number;
  openSeats: number;
  boardedNames: string[];
  notes: string | null;
  takenSeats: number[];
  closed: boolean;
  full: boolean;
}

export interface PublicCarpoolEvent {
  eventKey: string;
  closed: boolean;
  trips: PublicCarpoolTrip[];
}
