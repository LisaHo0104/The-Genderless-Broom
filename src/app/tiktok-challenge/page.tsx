import type { Metadata } from "next";
import Image from "next/image";
import { JoinButton } from "@/components/join-button";
import { FloatFrame, Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/spotlight";
import { assets, tiktokContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "TikTok Challenge | The Genderless Broom",
};

export default function TikTokChallengePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white pb-0 pt-8 sm:pb-12 sm:pt-14">
        <Spotlight />
        <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="max-w-3xl">
            <h1 className="font-display text-6xl leading-[0.9] text-[#252847] sm:text-7xl lg:text-8xl">
              {tiktokContent.title}
            </h1>
            <div className="mt-8 h-1 w-20 rounded-full bg-[#ffeb76]" />
            <p className="mt-8 max-w-2xl text-lg font-black uppercase leading-8 text-[#1844c9] sm:text-xl">
              {tiktokContent.headline}
            </p>
            <p className="mt-3 max-w-2xl text-base font-bold leading-7 text-[#252847] sm:text-lg">
              {tiktokContent.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <FloatFrame className="mx-auto max-w-[260px] sm:max-w-[640px]">
              <div className="soft-shadow relative overflow-hidden rounded-[28px] border border-[#1844c9]/15 bg-[#1844c9] p-2">
                <Image
                  src={assets.tiktokCampaign}
                  alt="TikTok Challenge campaign poster"
                  width={779}
                  height={779}
                  priority
                  className="aspect-square w-full rounded-[22px] object-cover"
                />
              </div>
            </FloatFrame>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[#1844c9]/10 bg-white py-0 sm:py-10">
        <div className="section-shell">
          <Reveal>
            <p className="mx-auto max-w-5xl text-base leading-8 text-[#4e516a] sm:text-lg sm:leading-9">
              {tiktokContent.body}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f8faff] py-16 sm:py-20">
        <div aria-hidden="true" className="blueprint-grid absolute inset-0 opacity-55" />
        <div aria-hidden="true" className="absolute -left-28 bottom-0 h-72 w-72 rounded-full border border-[#95a9f0]/25" />
        <div className="section-shell relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-4xl leading-tight text-[#252847] sm:text-5xl">
              {tiktokContent.stepsTitle}
            </h2>
          </Reveal>

          <div className="relative mt-12 grid gap-5 lg:grid-cols-4">
            <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-11 hidden h-px bg-[#1844c9]/20 lg:block" />
            {tiktokContent.steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05}>
                <article className="relative h-full rounded-2xl border border-[#1844c9]/10 bg-white p-6 text-center soft-shadow">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#1844c9] font-display text-3xl font-bold text-white shadow-[0_14px_35px_rgba(24,68,201,0.26)]">
                    {step.number}
                  </div>
                  <h3 className="mt-5 text-lg font-black text-[#1844c9]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#4e516a]">{step.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex justify-center">
            <div className="flex flex-col items-center gap-7 rounded-[28px] border border-[#1844c9]/10 bg-white/86 px-6 py-8 shadow-[0_24px_70px_rgba(24,68,201,0.12)] backdrop-blur sm:flex-row sm:px-9">
              <Image
                src={assets.tiktokIcon}
                alt="TikTok"
                width={93}
                height={95}
                loading="eager"
                className="h-16 w-auto object-contain"
              />
              <JoinButton />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
