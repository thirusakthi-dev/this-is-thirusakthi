"use client";

import { useRef, useState } from "react";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

// Get your free key at https://web3forms.com — replace this placeholder
// (set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local, or edit the fallback below).
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY_HERE";

type Status = "idle" | "submitting" | "success" | "error";

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  textarea?: boolean;
}

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  required,
  textarea,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  const shared = {
    id,
    value,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(e.target.value),
    className: cn(
      "peer w-full rounded-lg border bg-surface px-3 text-sm text-text outline-none transition-colors",
      "focus:ring-2 focus:ring-ring",
      error ? "border-danger/60 focus:border-danger" : "border-border focus:border-primary",
      textarea ? "resize-none pb-2 pt-6" : "h-14 pb-1 pt-5",
    ),
  };

  return (
    <div className="relative">
      {textarea ? (
        <textarea {...shared} rows={5} />
      ) : (
        <input {...shared} type={type} />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-3 transition-all",
          floated
            ? "top-2 text-xs text-text-muted peer-focus:text-primary"
            : textarea
              ? "top-4 text-sm text-text-muted"
              : "top-1/2 -translate-y-1/2 text-sm text-text-muted",
        )}
      >
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  // Honeypot: hidden from real users; a value here means a bot filled it.
  const honeypotRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof typeof values) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  function validate() {
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!EMAIL_RE.test(values.email.trim()))
      next.email = "That doesn't look like a valid email.";
    if (!values.message.trim()) next.message = "Please enter a message.";
    return next;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Bot filled the hidden honeypot → silently "succeed" without sending.
    const botcheck = honeypotRef.current?.value ?? "";
    if (botcheck) {
      setStatus("success");
      setValues({ name: "", email: "", subject: "", message: "" });
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New message from ${values.name.trim()} via portfolio`,
          from_name: "Portfolio contact form",
          name: values.name.trim(),
          email: values.email.trim(),
          // Keep the sender's optional subject without overriding the email one.
          "Sender subject": values.subject.trim() || "(none)",
          message: values.message.trim(),
          botcheck, // Web3Forms server-side spam check
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error("Request failed");
      setStatus("success");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface p-10 text-center shadow-soft"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
          <CircleCheck className="h-7 w-7" aria-hidden />
        </span>
        <div>
          <h3 className="font-display text-xl font-semibold text-text">
            Message sent
          </h3>
          <p className="mt-1 text-sm text-text-muted">
            Thanks for reaching out — I&apos;ll get back to you soon.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          required
          value={values.name}
          onChange={set("name")}
          error={errors.name}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          required
          value={values.email}
          onChange={set("email")}
          error={errors.email}
        />
      </div>
      <Field
        id="subject"
        label="Subject"
        value={values.subject}
        onChange={set("subject")}
      />
      <Field
        id="message"
        label="Message"
        required
        textarea
        value={values.message}
        onChange={set("message")}
        error={errors.message}
      />

      {/* Honeypot — visually hidden, not focusable or announced. Bots fill it. */}
      <input
        ref={honeypotRef}
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {/* Polite live region: announces sending; errors use role="alert". */}
      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your message." : ""}
      </p>

      {status === "error" && (
        <p role="alert" className="text-sm text-danger">
          Something went wrong — please try again or email me directly.
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="self-start"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}

export default ContactForm;
