"use client";

import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { assets, aboutContent } from "@/lib/content";

export function AboutVideoScroll() {
  return (
    <section className="overflow-hidden border-y border-[#1844c9]/10 bg-white">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-5 px-4 pb-16 sm:pb-20">
            <h2 className="font-display text-4xl font-bold leading-tight text-[#252847] sm:text-5xl md:text-7xl">
              {aboutContent.title}
            </h2>
            <p className="max-w-3xl text-center text-sm font-black uppercase leading-6 text-[#1844c9] sm:text-base">
              {aboutContent.heading}
            </p>
          </div>
        }
      >
        <video
          className="h-full w-full rounded-xl bg-black object-contain"
          autoPlay
          controls
          muted
          playsInline
          preload="metadata"
        >
          <source src={assets.aboutVideo} type="video/mp4" />
        </video>
      </ContainerScroll>
    </section>
  );
}
