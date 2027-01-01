"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const CARPOOL_NOTICE_MESSAGE = `[풍천리 송캠프] 카풀 좌석 신청을 열었습니다.
1월 9일(토) 오전 10시, 연신내역 또는 광화문 향린교회 앞 출발입니다.
아래 페이지에서 차량과 좌석을 골라 신청해주세요. 송캠프 신청에 등록한 휴대폰 번호로 신청할 수 있습니다.

https://pungcheonri.vercel.app/songcamp/carpool

좌석 변경·문의: https://open.kakao.com/o/gOmnoUHi`;

export default function SongcampCarpoolNoticeBox() {
  const [copied, setCopied] = useState(false);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(CARPOOL_NOTICE_MESSAGE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <details className="mb-6 rounded-2xl border border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-5">
      <summary className="cursor-pointer text-[15px] font-bold text-[var(--color-admin-text)]">
        카풀 안내 문자 문안 보기
      </summary>
      <div className="mt-4">
        <pre className="whitespace-pre-wrap rounded-xl border border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] p-4 font-sans text-[14px] leading-relaxed text-[var(--color-admin-text)]">
          {CARPOOL_NOTICE_MESSAGE}
        </pre>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--color-admin-border)] bg-[var(--color-admin-bg)] px-4 py-2 text-sm font-semibold text-[var(--color-admin-text)] transition-colors hover:border-[var(--color-forest)]/50"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "복사됨" : "문자 문안 복사"}
          </button>
          <span className="text-sm text-[var(--color-admin-muted)]">
            맥 메시지 스크립트로 3분 간격 발송할 수 있습니다.
          </span>
        </div>
      </div>
    </details>
  );
}
