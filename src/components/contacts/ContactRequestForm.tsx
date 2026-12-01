"use client";

import { type FormEvent, useState } from "react";
import { contactsData } from "@/data/contacts";
import { SectionHeader } from "@/components/common/SectionHeader";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactRequestForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitMessage(null);
    setSubmitError(null);

    try {
      const payload = new FormData(event.currentTarget);
      payload.set("name", formState.name);
      payload.set("company", formState.company);
      payload.set("phone", formState.phone);
      payload.set("email", formState.email);
      payload.set("message", formState.message);
      if (attachment) {
        payload.set("attachment", attachment);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error("Не удалось отправить заявку. Попробуйте позже.");
      }

      setFormState(initialState);
      setAttachment(null);
      setFileInputKey((previous) => previous + 1);
      setSubmitMessage("Заявка отправлена. Мы свяжемся с вами в ближайшее время.");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Произошла ошибка при отправке формы.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFieldChange(fieldName: keyof FormState, value: string) {
    setFormState((previousState) => ({
      ...previousState,
      [fieldName]: value,
    }));
  }

  return (
    <div>
      <SectionHeader index="02" eyebrow="Заявка" title={contactsData.form.title} subtitle={contactsData.form.subtitle} />

      <form className="space-y-4" onSubmit={handleSubmit}>
        {contactsData.form.fields.map((field) => (
          <div key={field.name}>
            <label className="block font-mono-tech text-sm text-muted-foreground tracking-widest uppercase mb-2">
              {field.label}
              {field.required && <span className="text-[var(--accent)] ml-1">*</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                required={field.required}
                rows={5}
                value={formState[field.name]}
                onChange={(event) => handleFieldChange(field.name, event.target.value)}
                className="w-full bg-surface border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                placeholder={`Введите ${field.label.toLowerCase()}...`}
              />
            ) : (
              <input
                type={field.type}
                name={field.name}
                required={field.required}
                value={formState[field.name]}
                onChange={(event) => handleFieldChange(field.name, event.target.value)}
                className="w-full bg-surface border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-[var(--accent)] transition-colors"
                placeholder={`Введите ${field.label.toLowerCase()}...`}
              />
            )}
          </div>
        ))}

        <div>
          <label className="block font-mono-tech text-sm text-muted-foreground tracking-widest uppercase mb-2">
            Файл (опционально)
          </label>
          <input
            key={fileInputKey}
            type="file"
            name="attachment"
            accept=".dwg,.dxf,.step,.stp,.pdf,.jpg,.jpeg,.png"
            onChange={(event) => setAttachment(event.target.files?.[0] ?? null)}
            className="w-full bg-surface border border-border px-4 py-3 text-sm text-foreground file:mr-4 file:border-0 file:bg-(--accent) file:px-3 file:py-1 file:text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
          />
        </div>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
          aria-hidden="true"
          onChange={() => {
            // Honeypot поле: реальный пользователь его не видит.
          }}
        />

        <p className="font-mono-tech text-sm text-muted-foreground">{contactsData.form.note}</p>

        {submitMessage && <p className="text-sm text-green-400">{submitMessage}</p>}
        {submitError && <p className="text-sm text-red-400">{submitError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[var(--accent)] text-white py-4 font-inter text-sm font-600 hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Отправляем..." : contactsData.form.submitButton}
        </button>
      </form>
    </div>
  );
}
