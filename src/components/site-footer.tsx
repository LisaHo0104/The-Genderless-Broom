import { socialItems } from "@/lib/content";
import { SocialIcon } from "@/components/social-icon";

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-[#1844c9]/10 bg-white">
      <div className="section-shell flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-3xl text-[#252847] sm:text-4xl">Contact us</h2>
        <div className="flex flex-wrap items-center gap-3" aria-label="Social links">
          {socialItems.map((item) => (
            <span
              key={item.kind}
              aria-label={item.label}
              title={item.label}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#1844c9]/10 bg-[#f7f8ff] text-[#1844c9] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1844c9] hover:text-white"
            >
              <SocialIcon kind={item.kind} />
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
