import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { assets, daysContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "\"Quét Sạch Định Kiến\" Days | The Genderless Broom",
};

export default function DaysPage() {
  return (
    <main>
      <PageHero
        title={daysContent.title}
        body={daysContent.body}
        image={assets.days}
        imageAlt="Quét sạch định kiến Days"
        imageFit="contain"
        imageWidth={2500}
        imageHeight={2500}
      />

      <section className="border-y border-[#1844c9]/10 bg-[#f8faff] py-16 sm:py-20">
        <div className="section-shell grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {daysContent.details.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-[#1844c9]/10 bg-white p-6 soft-shadow">
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl text-[#f4659d]">{item.number}</span>
                  <h2 className="text-xl font-black text-[#252847]">{item.title}</h2>
                </div>
                <div className="mt-5 space-y-3">
                  {item.lines.map((line) => (
                    <p key={line} className="text-sm leading-7 text-[#4e516a]">
                      {line}
                    </p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell">
          <Reveal>
            <h2 className="font-display text-5xl text-[#252847] sm:text-6xl">{daysContent.timelineTitle}</h2>
          </Reveal>
          <div className="mt-10 grid gap-4">
            {daysContent.timeline.map((item, index) => (
              <Reveal key={item.time} delay={index * 0.03}>
                <article className="grid gap-4 rounded-2xl border border-[#1844c9]/10 bg-[#f8faff] p-5 sm:grid-cols-[170px_1fr] sm:items-start">
                  <h3 className="text-lg font-black text-[#1844c9]">{item.time}</h3>
                  <p className="text-base leading-8 text-[#4e516a]">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
