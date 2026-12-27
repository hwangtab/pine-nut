"use client";

import { SITE_HOST } from "@/lib/site-config";
import { EditableText, EditableRichText, EditableList } from "@/components/editable";
import PressContactSection from "@/components/press/PressContactSection";
import PressDocumentShell from "@/components/press/PressDocumentShell";
import PressRichCallout from "@/components/press/PressRichCallout";
import PressSectionHeading from "@/components/press/PressSectionHeading";

const factSheetData = [
  { label: "위치", value: "강원도 홍천군 화촌면 풍천리" },
  { label: "사업자", value: "한국수력원자력(한수원)" },
  { label: "시공자", value: "대우건설 컨소시엄" },
  { label: "시설 규모", value: "600MW (300MW × 2기)" },
  { label: "사업 면적", value: "1,530,279㎡ (약 153ha)" },
  { label: "총 사업비", value: "1조 7,429억원" },
  { label: "벌채 예정 나무", value: "11만 1,999그루 (잣나무 49,739그루 포함)" },
  { label: "잣나무 숲", value: "1,800ha (산림청 지정 '100대 명품숲')" },
  { label: "수몰·이주 가구", value: "51가구" },
  { label: "주민 생계", value: "약 70%가 잣 생산으로 생계 유지" },
  { label: "멸종위기종", value: "산양(천연기념물), 까막딱따구리, 수달 서식" },
  { label: "투쟁 기간", value: "2019년 3월 ~ 현재 (2026년 12월 기준 8년째)" },
  { label: "집회 횟수", value: "정기 집회 690여 회 (공동대책위·언론 기준, 2026년 12월) · 강원생명평화기도회 716차 (2026년 10월 31일)" },
  { label: "주민 참여", value: "만장일치 반대" },
  {
    label: "현재 상황",
    value: "2026년 12월 14일 하부댐 예정지에서 잣나무 벌목 재개",
  },
  {
    label: "주요 쟁점",
    value: "생태계 파괴, 소음·분진, 잣 생산지 소멸, 공동체 와해",
  },
];

const keyNumbers = [
  { number: "690여", label: "집회 횟수" },
  { number: "11만 1,999", label: "벌채 예정 나무 (잣나무 49,739 포함)" },
  { number: "51", label: "수몰 가구" },
  { number: "8년째", label: "투쟁 기간" },
];

export default function FactsheetPage() {
  return (
    <PressDocumentShell
      section="factsheet"
      downloadKind="factsheet"
      header={{
        title: { contentKey: "press.factsheet.header.title", defaultValue: "핵심 팩트시트" },
        subtitle: {
          contentKey: "press.factsheet.header.subtitle",
          defaultValue: "풍천리 양수발전소 반대 투쟁 핵심 요약",
        },
        eyebrow: { contentKey: "press.factsheet.header.eyebrow", defaultValue: "팩트시트" },
      }}
      action={{
        pdfLabel: { contentKey: "press.factsheet.pdf", defaultValue: "PDF로 저장" },
        backHrefKey: "press.factsheet.backHref",
        backDefaultHref: "/press",
        backLabel: { contentKey: "press.factsheet.back", defaultValue: "자료실로 돌아가기" },
      }}
    >
        {/* Document header */}
        <header className="mb-10 border-b-2 border-[var(--color-forest)] pb-6">
          <EditableText
            contentKey="press.factsheet.eyebrow"
            defaultValue="FACT SHEET"
            as="p"
            page="press"
            section="factsheet"
            className="text-sm font-semibold text-[var(--color-forest)] tracking-wider uppercase mb-2"
          />
          <EditableRichText
            contentKey="press.factsheet.title"
            defaultValue="풍천리 양수발전소 반대 투쟁\n핵심 팩트시트"
            page="press"
            section="factsheet"
          >
            {(value) => (
              <h1 className="text-2xl md:text-3xl font-extrabold text-[var(--color-text)] leading-tight mb-3">
                {value.split("\n").map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </h1>
            )}
          </EditableRichText>
          <EditableText
            contentKey="press.factsheet.publishInfo"
            defaultValue="발행: 풍천리 주민회 | 2026년 3월"
            as="p"
            page="press"
            section="factsheet"
            className="text-sm text-[var(--color-text-muted)]"
          />
        </header>

        <PressRichCallout
          contentKey="press.factsheet.summary"
          defaultValue="강원도 홍천군 풍천리 주민들은 2019년부터 한수원의 양수발전소 건설 계획에 맞서 8년째 투쟁하고 있습니다. 이 사업은 산림청이 지정한 '100대 명품숲'을 파괴하고, 나무 11만 1,999그루(잣나무 49,739그루 포함)를 벌채하며, 51가구의 삶의 터전을 수몰시킵니다."
          section="factsheet"
          className="text-base text-[var(--color-text)] leading-relaxed"
        />

        <p className="mb-8 text-sm leading-relaxed text-[var(--color-text-muted)]">
          주요 출처:{" "}
          <a href="https://www.kado.net/news/curationView.html?idxno=2085808" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">강원도민일보 2026-11-19 기획기사</a>(환경영향평가서 수목 수치) ·{" "}
          <a href="https://khan.co.kr/article/202612151631001" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">경향신문 2026-12-15</a>(벌목 재개·집회 690여 회) ·{" "}
          <a href="https://yna.co.kr/view/AKR20261217160700062" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">연합뉴스 2026-12-17</a>(시민단체 성명) ·{" "}
          <a href="https://khan.co.kr/article/202608051628011" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">경향신문 2026-08-05</a>(장관 면담)
        </p>

        {/* Fact table */}
        <section className="mb-8">
          <PressSectionHeading
            contentKey="press.factsheet.tableTitle"
            defaultValue="사업 개요 및 현황"
            section="factsheet"
            className="mb-4"
          />
          <EditableList
            contentKey="press.factsheet.items"
            defaultItems={factSheetData}
            page="press"
            section="factsheet"
            fields={[
              { key: "label", label: "항목" },
              { key: "value", label: "내용" },
            ]}
          >
            {(items) => (
              <div className="bg-white rounded-xl border border-[var(--color-border)] overflow-hidden">
                <div className="divide-y divide-[var(--color-border)]">
                  {items.map((fact, i) => (
                    <div
                      key={fact.label}
                      className={`flex flex-col sm:flex-row sm:items-center px-5 py-3 gap-1 sm:gap-4 ${
                        i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg)]"
                      }`}
                    >
                      <dt className="text-sm font-bold text-[var(--color-forest)] sm:w-40 shrink-0">
                        {fact.label}
                      </dt>
                      <dd className="text-sm text-[var(--color-text)] font-medium">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </EditableList>
        </section>

        {/* Key numbers highlight */}
        <section className="mb-8">
          <PressSectionHeading
            contentKey="press.factsheet.keyNumbersTitle"
            defaultValue="핵심 수치"
            section="factsheet"
            className="mb-4"
          />
          <EditableList
            contentKey="press.factsheet.keyNumbers"
            defaultItems={keyNumbers}
            page="press"
            section="factsheet"
            fields={[
              { key: "number", label: "숫자" },
              { key: "label", label: "설명" },
            ]}
          >
            {(items) => (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {items.map((item) => (
                  <div
                    key={item.label}
                    className="text-center p-4 bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)]"
                  >
                    <p className="text-2xl font-extrabold text-[var(--color-forest)]">
                      {item.number}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </EditableList>
        </section>

        <PressContactSection
          section="factsheet"
          visibilityContentKey="press.factsheet.contact.visibility"
          titleContentKey="press.factsheet.contactTitle"
          titleDefaultValue="문의"
          detailsContentKey="press.factsheet.contactDetails"
          detailsDefaultValue={`풍천리 주민회\n캠페인 페이지: campaigns.do/campaigns/1328\n웹사이트: ${SITE_HOST}`}
          accent="sky"
          titleMarginClassName="mb-4"
        />

        {/* Footer */}
        <footer className="pt-6 border-t border-[var(--color-border)]">
          <EditableText
            contentKey="press.factsheet.footer"
            defaultValue={`풍천리를 지켜주세요 | ${SITE_HOST} | 2026년 3월 발행`}
            as="p"
            page="press"
            section="factsheet"
            className="text-xs text-[var(--color-text-muted)] text-center"
          />
        </footer>
    </PressDocumentShell>
  );
}
