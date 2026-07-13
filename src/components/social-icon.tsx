import type { socialItems } from "@/lib/content";

type SocialKind = (typeof socialItems)[number]["kind"];

export function SocialIcon({ kind }: { kind: SocialKind }) {
  if (kind === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M14.5 8.1h2.2V4.3a28.5 28.5 0 0 0-3.2-.2c-3.2 0-5.4 1.9-5.4 5.5v3.1H4.5V17h3.6v6.7h4.4V17h3.5l.6-4.3h-4.1V10c0-1.2.3-1.9 2-1.9Z" />
      </svg>
    );
  }

  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5a3 3 0 0 0-2.1 2.1C2 9 2 12.7 2 12.7s0 3.7.4 5.5a3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1c.4-1.8.4-5.5.4-5.5s0-3.7-.4-5.5ZM10 16.1V9.3l5.8 3.4-5.8 3.4Z" />
      </svg>
    );
  }

  if (kind === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d="M16.6 2c.4 3.1 2.1 5 5.1 5.2v4.2a8.8 8.8 0 0 1-5-1.6v6.4c0 4.1-2.7 6.8-6.8 6.8a6.7 6.7 0 0 1-6.7-6.6c0-4.3 3.6-7.3 7.8-6.5v4.4c-1.9-.6-3.5.5-3.5 2.1 0 1.4 1.1 2.4 2.5 2.4 1.7 0 2.5-1 2.5-2.9V2h4.1Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Zm5-2.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
    </svg>
  );
}
