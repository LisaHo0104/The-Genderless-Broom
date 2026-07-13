import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { assets, exhibitionContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "\"Chổi\" Exhibition | The Genderless Broom",
};

export default function ExhibitionPage() {
  return (
    <main>
      <PageHero
        title={exhibitionContent.title}
        body={exhibitionContent.body}
        image={assets.exhibition}
        imageAlt="Chổi Exhibition"
        imageFit="contain"
        imageWidth={2500}
        imageHeight={2500}
      />

      <section className="border-y border-[#1844c9]/10 bg-[#f8faff] py-12 sm:py-16">
        <div className="section-shell flex justify-center">
          <Reveal className="w-full max-w-2xl">
            <Link
              href={exhibitionContent.href}
              target="_blank"
              rel="noreferrer"
              className="moving-border inline-flex min-h-16 w-full items-center justify-center gap-4 rounded-full bg-[#1844c9] px-6 py-5 text-center text-sm font-extrabold text-white shadow-[0_24px_60px_rgba(24,68,201,0.3)] transition hover:-translate-y-0.5 min-[420px]:text-base min-[560px]:min-h-20 min-[560px]:px-8 min-[560px]:text-xl sm:px-12 sm:py-6 sm:text-2xl"
            >
              {exhibitionContent.cta}
              <ArrowUpRight className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-[#1844c9]/10 bg-[#f8faff] py-16 sm:py-20">
        <div className="section-shell max-w-3xl">
          <Reveal>
            <ContactForm title={exhibitionContent.formTitle} messageLabel="Feedback" />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
