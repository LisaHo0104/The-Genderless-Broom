import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { assets } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Our Campaign Proposal | The Genderless Broom",
};

export default function HomePage() {
  return (
    <main>
      <section className="relative grid min-h-[calc(100svh-5rem)] place-items-center overflow-hidden bg-white py-16">
        <div aria-hidden="true" className="dot-field absolute left-0 top-0 h-72 w-72 opacity-80" />
        <div aria-hidden="true" className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-[#ffeb76]/45 blur-3xl" />
        <div aria-hidden="true" className="absolute -left-24 bottom-4 h-80 w-80 rounded-full bg-[#95a9f0]/25 blur-3xl" />
        <Reveal className="section-shell flex max-w-3xl flex-col items-center text-center">
          <Image
            src={assets.logo}
            alt="STAR"
            width={334}
            height={198}
            priority
            className="mb-8 h-auto w-48 sm:w-60"
          />
          <h1 className="font-display text-5xl leading-tight text-[#252847] sm:text-7xl">
            Our Campaign Proposal
          </h1>
          <video
            className="mt-8 aspect-video w-full max-w-xl rounded-xl border border-[#1844c9]/10 bg-white object-cover shadow-[0_24px_70px_rgba(24,68,201,0.14)]"
            autoPlay
            controls
            muted
            playsInline
            preload="metadata"
            poster={assets.introPoster}
            aria-label="Campaign introduction video"
          >
            <source src={assets.introVideo} type="video/mp4" />
          </video>
          <Link
            href="/about-us"
            className="moving-border mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1844c9] px-8 text-sm font-bold text-white shadow-[0_18px_40px_rgba(24,68,201,0.25)] transition hover:-translate-y-0.5"
          >
            {"It's your 'broom'!"}
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
