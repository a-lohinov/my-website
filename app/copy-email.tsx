"use client";

import { useEffect, useRef, useState } from "react";
import { CopyIcon } from "./icons";

const messages = {
  copied: "Email address copied.",
  failed: "Couldn't copy the email address. You can select it in the contact section.",
};

export function CopyEmail({ email }: { email: string }) {
  const [feedback, setFeedback] = useState<keyof typeof messages | null>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyEmail() {
    let result: keyof typeof messages;

    try {
      await navigator.clipboard.writeText(email);
      result = "copied";
    } catch {
      result = "failed";
    }

    clearTimeout(reset.current);
    setFeedback(result);
    reset.current = setTimeout(() => setFeedback(null), 2200);
  }

  const label = feedback === "copied" ? "Copied" : feedback === "failed" ? "Couldn't copy" : email;

  return (
    <>
      <button
        className="control copy-control"
        type="button"
        aria-label={`Copy email address ${email}`}
        onClick={copyEmail}
      >
        <CopyIcon />
        <span aria-hidden="true">{label}</span>
      </button>
      <span className="visually-hidden" role="status">
        {feedback && messages[feedback]}
      </span>
    </>
  );
}
