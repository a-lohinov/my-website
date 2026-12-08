"use client";

import { Button } from "@ui-sdk/react/button";
import { useEffect, useRef, useState } from "react";
import { CopyIcon, OutlineCopyIcon } from "./icons";

const messages = {
  copied: "Email address copied.",
  failed: "Couldn't copy the email address. You can select it in the contact section.",
};

export function CopyEmail({ email, showAddress = false }: { email: string; showAddress?: boolean }) {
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

  const defaultLabel = showAddress ? email : "Copy email";
  const label = feedback === "copied" ? "Copied" : feedback === "failed" ? "Couldn't copy" : defaultLabel;

  return (
    <>
      <Button
        className={showAddress ? "control copy-control copy-address" : "control copy-control"}
        aria-label={showAddress ? `Copy ${email}` : "Copy email"}
        onClick={copyEmail}
        pendingAnnouncement="Copying email address"
      >
        {showAddress ? <CopyIcon /> : <OutlineCopyIcon />}
        <span aria-hidden="true">{label}</span>
      </Button>
      <span className="visually-hidden" role="status">
        {feedback && messages[feedback]}
      </span>
    </>
  );
}
