"use client";

import { EditableList, EditableText } from "@/components/editable";

export function StoryOfficialPositionSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-[var(--color-bg)]">
      <div className="max-w-3xl mx-auto">
        <EditableText
          contentKey="story.official.heading"
          defaultValue="정부와 한수원은 이렇게 말합니다"
          as="h2"
          page="story"
          section="official"
          className="font-serif-display text-2xl md:text-3xl font-bold text-[var(--color-forest)] mb-6"
        />
        <EditableText
          contentKey="story.official.intro"
          defaultValue="주민들의 주장과 함께, 정부와 한수원이 공개적으로 밝힌 입장도 그대로 적었습니다. 어느 쪽 말이 맞는지는 읽는 분이 판단해 주세요."
          as="p"
          page="story"
          section="official"
          className="text-[var(--color-text-muted)] leading-relaxed mb-10"
        />
        <EditableList
          contentKey="story.official.items"
          defaultItems={[
            {
              title: "기후에너지환경부 · 2026년 8월 5일 장관 면담",
              text: "경향신문은 장관이 “발전소 건설 공사를 중지할 만한 위법성을 확인하지 못했다”고 밝힌 것으로 보도했습니다. 사업을 중단하면 약 3,000억 원의 매몰 비용이 발생한다는 점을 들어 계속 추진하겠다고 밝혔습니다.",
            },
            {
              title: "기후에너지환경부 · 2026년 12월 15일 언론 브리핑",
              text: "“건설 반대 측은 주민 대부분이 반대한다고 하지만 근거가 불명확하다. 주민 의견 수렴을 한 홍천군의 유치 신청, 주민 설명회 등을 거쳐 적법하게 절차를 진행 중이다.”",
            },
            {
              title: "한국수력원자력 · 2026년 12월 15일 입장",
              text: "“풍천리 양수발전소 사업은 국가의 전력수급기본계획 및 홍천군의 자율적인 유치 의사를 반영해 적법하게 추진되고 있다. 사업 추진 과정에서 주민들께서 우려하시는 부분에 대해서는 소통을 강화하고 지역과 상생협력해 사업을 추진하겠다.”",
            },
            {
              title: "주민들의 답",
              text: "주민들은 절차가 적법하다는 말만으로는 8년의 반대와 지금 베어지는 숲을 설명할 수 없다며, 벌목 즉각 중단과 사업 백지화, 실무 협의체의 실질적 논의를 요구하고 있습니다.",
            },
          ]}
          page="story"
          section="official"
          fields={[
            { key: "title", label: "제목" },
            { key: "text", label: "내용", type: "textarea" },
          ]}
        >
          {(items) => (
            <div className="space-y-6">
              {items.map((item, index) => (
                <div key={index} className="paper p-6 md:p-8">
                  <div className="relative z-[1]">
                    <h3 className="font-serif-display font-bold text-lg md:text-xl mb-3 text-[var(--color-text)]">
                      {item.title}
                    </h3>
                    <p className="leading-relaxed text-[var(--color-text)]/85 [overflow-wrap:anywhere]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </EditableList>
        <p className="mt-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
          위 정부·한수원 발언은 경향신문{" "}
          <a href="https://khan.co.kr/article/202608051628011" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">2026년 8월 5일</a>{" "}
          ·{" "}
          <a href="https://khan.co.kr/article/202612151631001" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">12월 15일</a>{" "}
          보도를 요약한 것입니다. ‘주민들의 답’은 주민들이 공개적으로 밝혀온 입장을 사이트에서 정리한 글이며 직접 인용이 아닙니다.
        </p>
      </div>
    </section>
  );
}
