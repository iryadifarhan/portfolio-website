"use client";

import { useRef, useState, type FormEvent } from "react";

const fieldClass = "w-full min-w-0 rounded-xl border border-black/10 bg-foreground/5 px-4 dark:border-white/10";

export default function Form({ email }: { email: string }) {
  const draftLink = useRef<HTMLAnchorElement>(null);
  const [draftRequested, setDraftRequested] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const link = draftLink.current;
    if (!link) return;

    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const replyTo = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`From: ${replyTo}\r\n\r\n${message.replace(/\r?\n/g, "\r\n")}`);

    link.href = `mailto:${email}?subject=${subject}&body=${body}`;
    link.click();
    setDraftRequested(true);
  };

  return (
    <section className="min-w-0" aria-labelledby="direct-mail-heading">
      <h2 id="direct-mail-heading" className="text-lg font-medium text-foreground/80">Direct Mail Form</h2>

      <form action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={handleSubmit} className="mt-3 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="name"
            placeholder="Name"
            autoComplete="name"
            aria-label="Your name"
            className={`${fieldClass} h-12`}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            autoComplete="email"
            aria-label="Your email"
            className={`${fieldClass} h-12`}
            required
          />
        </div>

        <textarea
          name="message"
          placeholder="Message"
          rows={8}
          aria-label="Your message"
          className={`${fieldClass} block resize-y py-4`}
          required
        />

        <button
          type="submit"
          aria-describedby="direct-mail-status"
          className="h-12 w-full cursor-pointer rounded-xl bg-foreground font-medium tracking-tight text-background hover:opacity-90"
        >
          Submit
        </button>
      </form>

      <p id="direct-mail-status" role="status" className="mt-2 text-sm text-foreground/70">
        {draftRequested ? "Review and send the draft in your email app." : "Opens a draft in your email app."}
      </p>
      <a ref={draftLink} hidden />
    </section>
  );
}
