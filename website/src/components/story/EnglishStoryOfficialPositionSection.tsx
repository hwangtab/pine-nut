"use client";

import { EditableList, EditableText } from "@/components/editable";

export function EnglishStoryOfficialPositionSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 bg-[var(--color-bg)]">
      <div className="max-w-3xl mx-auto">
        <EditableText
          contentKey="en.storyPage.official.heading"
          defaultValue="What the Government and KHNP Say"
          as="h2"
          page="en/story"
          section="official"
          className="font-serif-display text-2xl md:text-3xl font-bold text-[var(--color-forest)] mb-6"
        />
        <EditableText
          contentKey="en.storyPage.official.intro"
          defaultValue="Alongside the residents' case, here is what the government and KHNP have said publicly. Readers can judge the claims for themselves."
          as="p"
          page="en/story"
          section="official"
          className="text-[var(--color-text-muted)] leading-relaxed mb-10"
        />
        <EditableList
          contentKey="en.storyPage.official.items"
          defaultItems={[
            {
              title: "Ministry of Climate, Energy and Environment · August 5, 2026 meeting",
              text: "Kyunghyang Shinmun reported that the minister said he could not confirm any illegality that would justify halting construction. The ministry cited nearly 300 billion KRW in sunk costs if the project were stopped and said it would continue to push ahead.",
            },
            {
              title: "Ministry of Climate, Energy and Environment · December 15, 2026 briefing",
              text: "\"Opponents say most residents are against the project, but their evidence is unclear. The project is proceeding lawfully after Hongcheon County's hosting application, resident briefings, and other steps to gather opinions.\"",
            },
            {
              title: "Korea Hydro & Nuclear Power (KHNP) · December 15, 2026 statement",
              text: "\"The Pungcheon-ri pumped-storage project is being pursued lawfully under the national power supply plan and Hongcheon County's own wish to host it. We will strengthen communication on residents' concerns and work with the region for mutual benefit.\"",
            },
            {
              title: "Residents' reply",
              text: "Residents say that claims of lawful procedure cannot explain eight years of opposition or the forest being cut right now. They demand an immediate halt to logging, cancellation of the project, and genuine discussion in the government–civil society working group.",
            },
          ]}
          page="en/story"
          section="official"
          fields={[
            { key: "title", label: "Title" },
            { key: "text", label: "Text", type: "textarea" },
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
          Summarized from Kyunghyang Shinmun reports of{" "}
          <a href="https://khan.co.kr/article/202608051628011" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">August 5, 2026</a>{" "}
          and{" "}
          <a href="https://khan.co.kr/article/202612151631001" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--color-forest)]">December 15, 2026</a>.
          The residents&apos; reply is the site&apos;s summary of their public position, not a direct quotation.
        </p>
      </div>
    </section>
  );
}
