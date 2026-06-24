"use client";

import { CheckCircle2, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";

type ContactState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const initialState: ContactState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactState, string>>>({});

  function updateField(field: keyof ContactState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof ContactState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "This field is required.";
    if (!form.phone.trim()) nextErrors.phone = "This field is required.";
    if (!form.message.trim()) nextErrors.message = "This field is required.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  const mailBody = encodeURIComponent(
    [`Name: ${form.name}`, `Phone: ${form.phone}`, `Email: ${form.email || "-"}`, "", form.message].join("\n"),
  );

  return (
    <form className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <ContactField error={errors.name} label="Name" onChange={(value) => updateField("name", value)} value={form.name} />
        <ContactField
          error={errors.phone}
          inputMode="tel"
          label="Phone number"
          onChange={(value) => updateField("phone", value)}
          value={form.phone}
        />
        <ContactField
          error={errors.email}
          inputMode="email"
          label="Email"
          onChange={(value) => updateField("email", value)}
          value={form.email}
        />
        <div />
        <label className="block md:col-span-2" htmlFor="contact-message">
          <span className="text-sm font-bold text-[#111827]">Message</span>
          <textarea
            className="mt-2 min-h-36 w-full resize-y rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] transition focus:border-[#006B3F] focus:outline-none focus:ring-4 focus:ring-[#006B3F]/10"
            id="contact-message"
            onChange={(event) => updateField("message", event.target.value)}
            value={form.message}
          />
          {errors.message && <span className="mt-2 block text-xs font-semibold text-red-600">{errors.message}</span>}
        </label>
      </div>

      {submitted && (
        <div className="mt-6 flex gap-3 rounded-lg border border-[#006B3F]/20 bg-[#006B3F]/8 p-4 text-sm font-semibold text-[#006B3F]">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0" />
          Message checked. This is frontend-only, so use call, WhatsApp or mailto to contact the office.
        </div>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#006B3F] px-6 text-sm font-bold text-white shadow-lg shadow-[#006B3F]/15 transition hover:-translate-y-0.5 hover:bg-[#005232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          type="submit"
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          Check Message
        </button>
        <a
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FACC15] px-6 text-sm font-bold text-[#111827] shadow-lg shadow-[#FACC15]/25 transition hover:-translate-y-0.5 hover:bg-[#eab308] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3F]"
          href={`mailto:info@rashidminhasschool.com.pk?subject=Website Contact Inquiry&body=${mailBody}`}
        >
          <Mail aria-hidden="true" className="h-4 w-4" />
          Mailto Fallback
        </a>
      </div>
    </form>
  );
}

type ContactFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  inputMode?: "text" | "tel" | "email";
};

function ContactField({ label, value, onChange, error, inputMode = "text" }: ContactFieldProps) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-bold text-[#111827]">{label}</span>
      <input
        className="mt-2 min-h-12 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm text-[#111827] transition focus:border-[#006B3F] focus:outline-none focus:ring-4 focus:ring-[#006B3F]/10"
        id={id}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
      {error && <span className="mt-2 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}
