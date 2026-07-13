"use client";

import { useState } from "react";

type ContactFormProps = {
  title: string;
  messageLabel: "Message" | "Feedback";
};

export function ContactForm({ title, messageLabel }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="soft-shadow grid gap-4 rounded-2xl border border-[#1844c9]/10 bg-white p-5 sm:p-7"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h2 className="font-display text-3xl text-[#252847]">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#4e516a]">
          First name
          <input
            className="h-12 rounded-xl border border-[#1844c9]/15 bg-[#f7f8ff] px-4 text-base text-[#252847] outline-none transition focus:border-[#1844c9] focus:bg-white"
            name="firstName"
            type="text"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#4e516a]">
          Last name
          <input
            className="h-12 rounded-xl border border-[#1844c9]/15 bg-[#f7f8ff] px-4 text-base text-[#252847] outline-none transition focus:border-[#1844c9] focus:bg-white"
            name="lastName"
            type="text"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-[#4e516a]">
        Email
        <input
          className="h-12 rounded-xl border border-[#1844c9]/15 bg-[#f7f8ff] px-4 text-base text-[#252847] outline-none transition focus:border-[#1844c9] focus:bg-white"
          name="email"
          type="email"
        />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-[#4e516a]">
        {messageLabel}
        <textarea
          className="min-h-28 resize-y rounded-xl border border-[#1844c9]/15 bg-[#f7f8ff] px-4 py-3 text-base text-[#252847] outline-none transition focus:border-[#1844c9] focus:bg-white"
          name={messageLabel.toLowerCase()}
        />
      </label>
      <button
        type="submit"
        className="inline-flex h-12 w-fit items-center justify-center rounded-full bg-[#252847] px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1844c9] focus:outline-none focus:ring-4 focus:ring-[#95a9f0]/50"
      >
        Send
      </button>
      <span className="sr-only" aria-live="polite">
        {submitted ? "Sent" : ""}
      </span>
    </form>
  );
}
