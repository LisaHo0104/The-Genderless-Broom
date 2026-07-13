"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { assets, navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1844c9]/10 bg-white/88 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-5 md:h-24">
        <Link href="/" aria-label="Logo" className="flex min-w-0 items-center gap-3">
          <Image
            src={assets.logo}
            alt="STAR"
            width={167}
            height={99}
            priority
            className="h-12 w-auto object-contain md:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold text-[#252847] transition hover:bg-[#f5f7ff] hover:text-[#1844c9]",
                  active && "bg-[#f5f7ff] text-[#1844c9]",
                )}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-5 -bottom-1 h-1 rounded-full bg-[#1844c9]" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1844c9]/15 bg-white text-[#1844c9] shadow-sm lg:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        className={cn(
          "grid overflow-hidden border-t border-[#1844c9]/10 bg-white transition-[grid-template-rows] duration-300 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <nav className="min-h-0 px-4" aria-label="Mobile navigation">
          <div className="section-shell flex flex-col gap-2 py-4">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-4 py-3 text-sm font-semibold leading-snug text-[#252847] break-words whitespace-normal transition",
                    active ? "bg-[#1844c9] text-white" : "bg-[#f7f8ff] hover:bg-[#eef2ff]",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
