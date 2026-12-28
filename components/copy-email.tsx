"use client";

import { useState } from "react";
import { Button } from "./ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  async function copy() {
    setMessage("");
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied.");
    } catch {
      setMessage("Copy failed. Select the address and copy it manually.");
    }
  }

  return (
    <>
      <Button type="button" variant="outline" onClick={copy}>
        Copy email
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        {message}
      </span>
    </>
  );
}
