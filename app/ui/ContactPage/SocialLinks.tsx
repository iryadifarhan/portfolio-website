"use client";

import { ClipboardCheck, Mail } from "lucide-react";
import { useState } from "react";
import { LINKS } from "../../data/links";

export default function SocialLinks({ email }: { email: string }) {
  const [copyStatus, setCopyStatus] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Couldn’t copy automatically. Select the address to copy it.");
    }
  };

  return (
    <aside className="min-w-0 space-y-6">
      <section>
        <h2 className="text-lg font-medium text-foreground/80">Mail</h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <a href={`mailto:${email}`} className="inline-flex min-w-0 items-center gap-2 underline-offset-4 hover:underline">
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            <span className="break-all">{email}</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy email address"
            title="Copy email address"
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-md border border-foreground/30 hover:bg-foreground/5"
          >
            <ClipboardCheck className="size-4" aria-hidden="true" />
          </button>
        </div>
        <p role="status" className="mt-1 min-h-5 text-sm text-foreground/75">{copyStatus}</p>
      </section>

      <section>
        <h2 className="text-lg font-medium text-foreground/80">Socials</h2>
        <ul className="mt-3 space-y-1">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
