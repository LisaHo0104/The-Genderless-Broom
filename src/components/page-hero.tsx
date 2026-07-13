import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  body?: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageWidth?: number;
  imageHeight?: number;
  children?: React.ReactNode;
};

export function PageHero({
  title,
  body,
  image,
  imageAlt,
  imageFit = "cover",
  imageWidth,
  imageHeight,
  children,
}: PageHeroProps) {
  const contain = imageFit === "contain";

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div aria-hidden="true" className="dot-field absolute left-0 top-0 h-56 w-56 opacity-80" />
      <div aria-hidden="true" className="absolute -right-28 top-16 h-80 w-80 rounded-full bg-[#ffeb76]/45 blur-3xl" />
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal className="space-y-6">
          <h1 className="font-display text-5xl leading-[0.95] text-[#252847] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {body ? (
            <p className="max-w-2xl text-base leading-8 text-[#4e516a] sm:text-lg">{body}</p>
          ) : null}
          {children}
        </Reveal>
        <Reveal delay={0.08}>
          <div
            className={cn(
              "soft-shadow relative overflow-hidden rounded-[28px] border border-[#1844c9]/10",
              contain ? "bg-[#1844c9] p-2" : "bg-[#f7f8ff]",
            )}
          >
            <Image
              src={image}
              alt={imageAlt}
              width={imageWidth ?? (contain ? 2480 : 1240)}
              height={imageHeight ?? (contain ? 3508 : 900)}
              className={cn(
                "w-full",
                contain
                  ? "mx-auto h-auto max-h-[760px] w-auto max-w-full rounded-[22px] object-contain"
                  : "h-full max-h-[520px] object-cover",
              )}
              priority
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
