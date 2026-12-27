import type { Metadata } from "next";
import SubHero from "@/components/SubHero";
import { EditableLink, EditableText, EditableRichText } from "@/components/editable";
import ManagedSection from "@/components/builder/ManagedSection";
import OrderedSectionGroup from "@/components/builder/OrderedSectionGroup";
import { OG_SITE_EN_BASE } from "@/lib/i18n/seo-en";
import { SITE_URL } from "@/lib/site-config";
import {
  EnglishHelpCards,
  EnglishNumbersSection,
  EnglishStakeSection,
} from "./EnglishSectionsClient";

export const metadata: Metadata = {
  title: "Save Pungcheon-ri — Stop the Pumped-Storage Power Plant",
  description:
    "Elderly villagers in Pungcheon-ri, South Korea, are fighting to protect their pine nut forests and community from a destructive pumped-storage power plant.",
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      ko: "/",
    },
  },
  openGraph: {
    ...OG_SITE_EN_BASE,
    title: "Save Pungcheon-ri — Stop the Pumped-Storage Power Plant",
    description:
      "An 8-year fight to protect a village, a forest, and a way of life. Learn how you can help.",
    url: `${SITE_URL}/en`,
  },
  twitter: {
    card: "summary_large_image",
  },
};

const EN_SECTION_ORDER = ["story", "numbers", "stake", "help"] as const;

export default function EnglishPage() {
  return (
    <article>
      <SubHero
        imageUrl="https://hxcoeowfjanltwrsqhyz.supabase.co/storage/v1/object/public/images/press/ie003535387_std.jpg"
        imageContentKey="en.hero.image"
        imagePage="en"
        imageSection="hero"
        title={<EditableText contentKey="en.hero.title" defaultValue="Save Pungcheon-ri" as="span" page="en" section="hero" />}
        subtitle={<EditableText contentKey="en.hero.subtitle" defaultValue="An 8-Year Fight to Protect a Village, a Forest, and a Way of Life" as="span" page="en" section="hero" />}
        eyebrow={<EditableText contentKey="en.hero.eyebrow" defaultValue="English Summary" as="span" page="en" section="hero" />}
      />

      <OrderedSectionGroup page="en" defaultOrder={[...EN_SECTION_ORDER]}>
      <ManagedSection
        page="en"
        sectionId="story"
        htmlId="story"
        visibilityContentKey="en.story.visibility"
        section="story"
        defaultClassName="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 bg-[var(--color-bg)]"
      >
          <div className="max-w-3xl mx-auto">
            <EditableText
              contentKey="en.story.title"
              defaultValue="The Story"
              as="h2"
              page="en"
              section="story"
              className="font-serif-display text-2xl md:text-3xl font-bold text-[var(--color-forest)] mb-10"
            />
            <EditableRichText
              contentKey="en.story.body"
              defaultValue={`Pungcheon-ri is a small mountain village in Hongcheon County, Gangwon Province, South Korea, nestled in a 1,800-hectare pine nut forest — the largest in South Korea and one of the Korea Forest Service's designated "Top 100 Forests." Century-old Korean pine nut trees grow along the slopes of Mt. Gari, and the forest is home to endangered species including the goral (natural monument), black woodpecker, and otter. About 70% of residents depend on pine nut production for their livelihoods.

In 2019, Korea Hydro & Nuclear Power (KHNP) selected the area for a 600MW pumped-storage hydroelectric power plant (2 x 300MW) after Hongcheon County applied to host the project. The total cost is 1.7429 trillion KRW, covering 153 hectares of project area. Construction is contracted to the Daewoo E&C consortium (Daewoo E&C, DL E&C, Hyosung) at 615.5 billion KRW. Main construction began in January 2026, and on December 14, 2026, KHNP resumed felling pine trees near the planned lower dam site. Under the environmental impact assessment, 111,999 trees — including 49,739 pines — are slated to be felled, and 51 households face submersion and relocation.

The villagers voted unanimously to oppose the project. Since then, they have held about 690 weekly protests in front of the county office, traveled to Seoul to petition the National Assembly and government ministries, and built alliances with 148 organizations nationwide.

7 residents (ages 60-80) have been criminally charged with refusal to vacate after a standoff at Hongcheon County Hall in July 2024. Despite the personal cost, they have not backed down. Their fight is conducted entirely through lawful, democratic means.`}
              page="en"
              section="story"
              renderMode="paragraphs"
              className="space-y-6 text-[var(--color-text)] leading-relaxed text-base md:text-lg"
            />
          </div>
      </ManagedSection>

      <ManagedSection
        page="en"
        sectionId="numbers"
        htmlId="numbers"
        visibilityContentKey="en.numbers.visibility"
        section="numbers"
        defaultClassName="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 bg-[var(--color-bg-warm)]"
      >
          <div className="max-w-4xl mx-auto">
            <EditableText
              contentKey="en.numbers.title"
              defaultValue="By the Numbers"
              as="h2"
              page="en"
              section="numbers"
              className="font-serif-display text-2xl md:text-3xl font-bold text-[var(--color-forest)] mb-12"
            />
            <EnglishNumbersSection />
          </div>
      </ManagedSection>

      <ManagedSection
        page="en"
        sectionId="stake"
        htmlId="stake"
        visibilityContentKey="en.stake.visibility"
        section="stake"
        defaultClassName="scroll-mt-24 py-20 md:py-28 px-4 sm:px-6 bg-[var(--color-bg)]"
      >
          <div className="max-w-4xl mx-auto">
            <EditableText
              contentKey="en.stake.title"
              defaultValue="What's at Stake"
              as="h2"
              page="en"
              section="stake"
              className="font-serif-display text-2xl md:text-3xl font-bold text-[var(--color-forest)] mb-12"
            />
            <EnglishStakeSection />
          </div>
      </ManagedSection>

      <ManagedSection
        page="en"
        sectionId="help"
        htmlId="help"
        visibilityContentKey="en.help.visibility"
        section="help"
        defaultClassName="scroll-mt-24 ridge-tail px-4 sm:px-6 bg-[var(--color-forest)] text-white"
      >
          <div className="max-w-3xl mx-auto text-center">
            <EditableText
              contentKey="en.help.title"
              defaultValue="How You Can Help"
              as="h2"
              page="en"
              section="help"
              className="font-serif-display font-bold text-3xl md:text-4xl mb-6"
            />
            <EditableText
              contentKey="en.help.subtitle"
              defaultValue="International attention can make a difference. Here is how you can support the residents of Pungcheon-ri."
              as="p"
              page="en"
              section="help"
              className="text-white/80 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl mx-auto"
            />
            <EnglishHelpCards />
            <EditableLink
              contentKey="en.cta.href"
              defaultHref="/en/petition"
              page="en"
              section="help"
              className="inline-flex items-center justify-center px-10 py-4 rounded-xl bg-white text-[var(--color-forest)] font-bold text-lg hover:bg-white/90 transition-colors min-h-[52px]"
            >
              <EditableText contentKey="en.cta.button" defaultValue="Sign the Petition" as="span" page="en" section="help" />
            </EditableLink>
          </div>
      </ManagedSection>
      </OrderedSectionGroup>
    </article>
  );
}
