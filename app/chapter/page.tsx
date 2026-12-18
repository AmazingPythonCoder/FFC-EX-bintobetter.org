import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/content/structured-data";
import { chapterFaq, chapterFaqSchema } from "@/content/chapter-faq";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { FormGate } from "@/components/ui/FormGate";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  route: "/chapter",
  title: "Start a Chapter at Your School",
  description:
    "Bring Bin to Better to your school or community. Chapters now run from Mountain House, CA to Kano City and Delhi. Apply to lead local collections, workshops, and cleanups.",
  image: "/og/chapter.jpg",
  imageAlt:
    "Students and parents gathered around a table as a volunteer shows them parts at a Tech to Treasure workshop",
});

// The newest chapters, as each launch was announced on the organisation's
// Instagram. Deliberately framed on the page as "newest", not as the full list:
// the homepage counts 15+ chapters, and listing only these five as though they
// were all of them would contradict it. Cities only — the student directors
// are minors and their names are not published here.
const newestChapters = [
  { city: "Mountain House, California", note: "Announced September 2026" },
  { city: "Kano City, Nigeria", note: "Announced September 2026" },
  { city: "Delhi, India", note: "Announced November 2026" },
  { city: "San Diego, California", note: "Runs Bounce Back · November 2026" },
  { city: "College Station, Texas", note: "Runs Bounce Back · December 2026" },
];

export default function Chapter() {
  return (
    <>
      <Nav />

      <main id="main-content">
      <JsonLd
        data={[
          breadcrumbSchema("Start a Chapter", "/chapter"),
          chapterFaqSchema(),
        ]}
      />

      <Section className="bg-canvas">
        <Reveal>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-6 shrink-0 bg-court" aria-hidden="true" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-court">
              Start a Chapter
            </p>
          </div>
          <h1 className="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.95] tracking-tight text-paper text-balance">
            Chapter Applications
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-paper/70 leading-relaxed">
            Want to bring Bin to Better to your own community? Become a Chapter
            Director and lead local collection drives, workshops, and outreach.
            We&apos;ll help you get started with onboarding, templates, impact
            tracking, partner outreach materials, and regular check-ins.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Eligibility",
                body: "Students should have guardian or school-advisor support when required locally.",
              },
              {
                title: "Commitment",
                body: "Chapters coordinate projects, report impact, follow logo/name rules, and communicate monthly during active periods.",
              },
              {
                title: "Application",
                body: "The Google Form asks about location, team, program interests, advisor support, and expected launch timeline.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-paper/15 p-5">
                <h2 className="font-display text-xl font-bold text-paper">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-paper">
              Where We Are
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-paper/65">
              Bin to Better started in the San Francisco Bay Area, which is
              still home base for our collections, workshops, and cleanups.
              Chapters have since started across the United States and abroad.
              Our newest:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {newestChapters.map((chapter) => (
                <li key={chapter.city} className="border-l-2 border-court pl-4">
                  <p className="font-medium text-paper">{chapter.city}</p>
                  <p className="mt-0.5 font-mono text-xs text-paper/55">
                    {chapter.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-paper/55">
            Applications are currently open. Reviews are handled by the Bin to
            Better leadership team. If you cannot use Google Forms, email us at{" "}
            <a
              href="mailto:outreach@bintobetter.org"
              className="text-paper underline underline-offset-4 hover:text-court focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-court"
            >
              outreach@bintobetter.org
            </a>
            .
          </p>
          <div className="mt-8">
            <FormGate
              href="https://forms.gle/uYgLC6x7NCxwbada9"
              what="the chapter application"
              className="inline-flex items-center rounded-[3px] bg-court px-5 py-2.5 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-[transform,translate,scale,box-shadow,filter] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[1px] hover:brightness-95 hover:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.18)] active:translate-y-[1px] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            >
              Apply to lead a chapter
            </FormGate>
          </div>
        </Reveal>
      </Section>

      {/* Questions people search before applying. The FAQPage markup above is
          built from the same array, so what is marked up is exactly what is
          shown — see content/chapter-faq.ts. */}
      <Section className="bg-paper">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="Starting a Chapter: FAQ"
            tone="light"
            align="left"
          />
        </Reveal>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
          {chapterFaq.map((item, i) => (
            <Reveal key={item.question} delay={60 + i * 40}>
              <div>
                <h3 className="text-lg font-bold leading-snug text-ink">
                  {item.question}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/70">{item.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      </main>


      <Footer />
    </>
  );
}
