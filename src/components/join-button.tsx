"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { tiktokContent } from "@/lib/content";

export function JoinButton() {
  const [status, setStatus] = useState("");

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(tiktokContent.hashtags);
      setStatus("Hashtags copied");
    } catch {
      setStatus("");
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={handleClick}
        className="moving-border inline-flex min-h-12 items-center gap-3 rounded-full bg-[#1844c9] px-7 py-3 text-sm font-bold text-white shadow-[0_18px_40px_rgba(24,68,201,0.25)] transition hover:-translate-y-0.5 hover:bg-[#0f36af] focus:outline-none focus:ring-4 focus:ring-[#95a9f0]/50 sm:text-base"
      >
        <span>{tiktokContent.cta}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <span className="sr-only" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
