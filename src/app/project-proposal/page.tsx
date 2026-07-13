import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Project Proposal | The Genderless Broom",
};

const proposalDocUrl = "https://docs.google.com/document/d/1whfg2zvHECPtSsn6_NMKshONCgclkyM0IMKpk91v23U/mobilebasic";

export default function ProjectProposalPage() {
  return (
    <main className="bg-[#f8faff]">
      <section className="relative overflow-hidden bg-white py-10 sm:py-14">
        <div aria-hidden="true" className="dot-field absolute left-0 top-0 h-72 w-72 opacity-80" />
        <div aria-hidden="true" className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-[#ffeb76]/45 blur-3xl" />
        <Reveal className="section-shell relative">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#1844c9]">Project Proposal</p>
              <h1 className="mt-4 font-display text-4xl leading-tight text-[#252847] sm:text-6xl">
                Google Doc Preview
              </h1>
              <p className="mt-4 text-base leading-8 text-[#4e516a] sm:text-lg">
                Preview the full campaign proposal below, or open the original Google Doc in a new tab.
              </p>
            </div>
            <a
              href={proposalDocUrl}
              target="_blank"
              rel="noreferrer"
              className="moving-border inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#1844c9] px-8 text-sm font-bold text-white shadow-[0_18px_40px_rgba(24,68,201,0.25)] transition hover:-translate-y-0.5 sm:w-fit"
            >
              Open Google Doc
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="soft-shadow mt-8 overflow-hidden rounded-[28px] border border-[#1844c9]/10 bg-white">
            <div className="flex flex-col gap-3 border-b border-[#1844c9]/10 bg-[#f8faff] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm font-bold text-[#252847]">KẾ HOẠCH TỔNG: CHỔI KHÔNG GIỚI TÍNH</p>
              <a
                href={proposalDocUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-black text-[#1844c9] hover:underline"
              >
                Open source document
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
            <iframe
              src={proposalDocUrl}
              title="Project Proposal Google Doc preview"
              className="h-[72svh] min-h-[620px] w-full bg-white"
            />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
