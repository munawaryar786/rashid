"use client";

import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/utils";

type AdmissionFormState = {
  studentName: string;
  guardianName: string;
  classApplyingFor: string;
  campusPreference: string;
  phone: string;
  whatsapp: string;
  previousSchool: string;
  message: string;
};

const initialState: AdmissionFormState = {
  studentName: "",
  guardianName: "",
  classApplyingFor: "",
  campusPreference: "",
  phone: "",
  whatsapp: "",
  previousSchool: "",
  message: "",
};

const requiredFields: Array<keyof AdmissionFormState> = [
  "studentName",
  "guardianName",
  "classApplyingFor",
  "campusPreference",
  "phone",
];

export function AdmissionInquiryForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof AdmissionFormState, string>>>({});

  const whatsappMessage = useMemo(() => {
    return [
      "Assalam o Alaikum, I want admission information.",
      `Student: ${form.studentName || "-"}`,
      `Guardian: ${form.guardianName || "-"}`,
      `Class/Program: ${form.classApplyingFor || "-"}`,
      `Campus: ${form.campusPreference || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `WhatsApp: ${form.whatsapp || "-"}`,
      `Previous School: ${form.previousSchool || "-"}`,
      `Message: ${form.message || "-"}`,
    ].join("\n");
  }, [form]);

  function updateField(field: keyof AdmissionFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof AdmissionFormState, string>> = {};
    requiredFields.forEach((field) => {
      if (!form[field].trim()) {
        nextErrors[field] = "This field is required.";
      }
    });

    if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <form className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          error={errors.studentName}
          label="Student name"
          onChange={(value) => updateField("studentName", value)}
          value={form.studentName}
        />
        <Field
          error={errors.guardianName}
          label="Father / guardian name"
          onChange={(value) => updateField("guardianName", value)}
          value={form.guardianName}
        />
        <SelectField
          error={errors.classApplyingFor}
          label="Class applying for"
          onChange={(value) => updateField("classApplyingFor", value)}
          options={["Primary", "Middle", "Matric Science", "FSc Pre-Medical", "FSc Pre-Engineering", "ICS / Computer Science", "MDCAT Preparation", "ECAT Preparation"]}
          value={form.classApplyingFor}
        />
        <SelectField
          error={errors.campusPreference}
          label="Campus preference"
          onChange={(value) => updateField("campusPreference", value)}
          options={["Zain Campus", "Arsh Campus", "Fahad Campus", "Girls Campus", "Need guidance"]}
          value={form.campusPreference}
        />
        <Field
          error={errors.phone}
          inputMode="tel"
          label="Phone number"
          onChange={(value) => updateField("phone", value)}
          value={form.phone}
        />
        <Field
          error={errors.whatsapp}
          inputMode="tel"
          label="WhatsApp number"
          onChange={(value) => updateField("whatsapp", value)}
          value={form.whatsapp}
        />
        <Field
          label="Previous school"
          onChange={(value) => updateField("previousSchool", value)}
          value={form.previousSchool}
        />
        <div />
        <TextareaField
          label="Message"
          onChange={(value) => updateField("message", value)}
          value={form.message}
        />
      </div>

      {submitted && (
        <div className="mt-6 flex gap-3 rounded-lg border border-[#006B3F]/20 bg-[#006B3F]/8 p-4 text-sm font-semibold text-[#006B3F]">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0" />
          Your inquiry is ready. This frontend form does not submit to a server; use WhatsApp or call the admission office.
        </div>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#006B3F] px-6 text-sm font-bold text-white shadow-lg shadow-[#006B3F]/15 transition hover:-translate-y-0.5 hover:bg-[#005232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          type="submit"
        >
          <Send aria-hidden="true" className="h-4 w-4" />
          Check Inquiry
        </button>
        <a
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FACC15] px-6 text-sm font-bold text-[#111827] shadow-lg shadow-[#FACC15]/25 transition hover:-translate-y-0.5 hover:bg-[#eab308] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3F]"
          href={whatsappHref(site.whatsapp, whatsappMessage)}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          WhatsApp Admission Office
        </a>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  inputMode?: "text" | "tel";
};

function Field({ label, value, onChange, error, inputMode = "text" }: FieldProps) {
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

function SelectField({
  label,
  value,
  onChange,
  options,
  error,
}: FieldProps & { options: string[] }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-bold text-[#111827]">{label}</span>
      <select
        className="mt-2 min-h-12 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm text-[#111827] transition focus:border-[#006B3F] focus:outline-none focus:ring-4 focus:ring-[#006B3F]/10"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <span className="mt-2 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

function TextareaField({ label, value, onChange }: Pick<FieldProps, "label" | "value" | "onChange">) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <label className="block md:col-span-2" htmlFor={id}>
      <span className="text-sm font-bold text-[#111827]">{label}</span>
      <textarea
        className="mt-2 min-h-32 w-full resize-y rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] transition focus:border-[#006B3F] focus:outline-none focus:ring-4 focus:ring-[#006B3F]/10"
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
    </label>
  );
}
