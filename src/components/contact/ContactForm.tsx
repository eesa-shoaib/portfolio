import { useState, type FormEvent } from "react";

import { contactLinks } from "../../lib/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const MIN_MESSAGE = 20;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Enter your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (message.length < MIN_MESSAGE) {
      nextErrors.message = `Message must be at least ${MIN_MESSAGE} characters.`;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please fix the highlighted fields.");
      return;
    }

    const to = contactLinks.find((link) => link.id === "email")?.value ?? "";
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    setStatus("Email client opened. If nothing happened, email me directly.");
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field id="name" label="Name" error={errors.name} type="text" autoComplete="name" />
      <Field id="email" label="Email" error={errors.email} type="email" autoComplete="email" />
      <Field
        id="message"
        label="Message"
        error={errors.message}
        multiline
        placeholder={`At least ${MIN_MESSAGE} characters`}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base-300 pt-4">
        <p aria-live="polite" className="font-mono text-xs uppercase tracking-wide text-base-content/80">
          {status}
        </p>
        <button
          type="submit"
          className="border border-primary bg-primary px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-primary-content hover:opacity-90"
        >
          Send message
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  multiline?: boolean;
};

function Field({ id, label, error, type = "text", placeholder, autoComplete, multiline }: FieldProps) {
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div>
      <label htmlFor={id} className="block font-mono text-xs uppercase tracking-wide text-base-content/80">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="mt-1 w-full border border-base-300 bg-base-100 px-3 py-2 text-sm placeholder:text-base-content/70"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="mt-1 w-full border border-base-300 bg-base-100 px-3 py-2 text-sm placeholder:text-base-content/70"
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-1 font-mono text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
