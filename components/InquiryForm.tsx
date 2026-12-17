"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

export function InquiryForm({
  dict,
  locale,
  paintingTitle,
}: {
  dict: Dictionary;
  locale: Locale;
  paintingTitle?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "emailed" | "recorded" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(dict.form.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(dict.form.invalidEmail);
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          paintingTitle,
          locale,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; emailed?: boolean };
      if (!response.ok || !data.ok) {
        setStatus("error");
        return;
      }
      setStatus(data.emailed ? "emailed" : "recorded");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      {paintingTitle ? (
        <p className="meta">
          {dict.form.painting}: {paintingTitle}
        </p>
      ) : null}
      <label>
        {dict.form.name}
        <input value={name} onChange={(event) => setName(event.target.value)} name="name" autoComplete="name" />
      </label>
      <label>
        {dict.form.email}
        <input value={email} onChange={(event) => setEmail(event.target.value)} name="email" type="email" autoComplete="email" />
      </label>
      <label>
        {dict.form.message}
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} name="message" />
      </label>
      {error ? <p className="note bad">{error}</p> : null}
      {status === "emailed" ? <p className="note ok">{dict.form.emailed}</p> : null}
      {status === "recorded" ? <p className="note ok">{dict.form.recorded}</p> : null}
      {status === "error" ? <p className="note bad">{dict.form.error}</p> : null}
      <button className="send" type="submit" disabled={status === "sending"}>
        {status === "sending" ? dict.form.sending : dict.form.send}
      </button>
    </form>
  );
}
