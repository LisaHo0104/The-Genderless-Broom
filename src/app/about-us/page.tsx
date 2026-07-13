import type { Metadata } from "next";
import Image from "next/image";
import { AboutVideoScroll } from "@/components/about-video-scroll";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { aboutContent, assets } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us | The Genderless Broom",
};

export default function AboutPage() {
  return (
    <main>
      <AboutVideoScroll />

      <section className="border-y border-[#1844c9]/10 bg-[#f8faff] py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight text-[#1844c9] sm:text-5xl">
              {aboutContent.heading}
            </h2>
            <p className="mt-4 text-xl font-semibold text-[#252847]">{aboutContent.subtitle}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-base leading-8 text-[#4e516a] sm:text-lg">{aboutContent.body}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
          <Reveal>
            <div className="soft-shadow relative overflow-hidden rounded-[28px] border border-[#1844c9]/10 bg-[#1844c9] p-2">
              <Image
                src={assets.about}
                alt="The Genderless Broom campaign"
                width={2480}
                height={3508}
                className="mx-auto h-auto max-h-[760px] w-auto max-w-full rounded-[22px] object-contain"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl border border-[#1844c9]/10 bg-white p-7 soft-shadow">
            <h3 className="text-sm font-black uppercase text-[#1844c9]">{aboutContent.lodestarTitle}</h3>
            <p className="mt-5 font-display text-3xl leading-tight text-[#252847] sm:text-4xl">
              {aboutContent.lodestarQuote}
            </p>
            <p className="mt-4 text-base font-semibold text-[#4e516a]">
              {"\"Cầm chổi là cầm quyền bình đẳng\""}
            </p>
            <p className="text-base text-[#4e516a]">(Holding a broom is holding the power of equality)</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-[#1844c9]/10 bg-[#f8faff] py-16 sm:py-20">
        <div className="section-shell max-w-3xl">
          <Reveal>
            <ContactForm title={aboutContent.formTitle} messageLabel="Message" />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
