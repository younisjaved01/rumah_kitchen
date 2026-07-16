"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation/contact";
import { submitForm, type SubmitResult } from "@/lib/forms/submit-form";
import { buildMailtoLink } from "@/lib/forms/mailto";
import { business } from "@/data/business";
import { Field } from "@/components/forms/Field";
import { FormStatus } from "@/components/forms/FormStatus";
import { inputClass, inputErrorClass } from "@/components/forms/inputStyles";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT;

export function ContactForm() {
  const [result, setResult] = useState<SubmitResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactFormValues) {
    if (values.company) {
      // Honeypot triggered - silently pretend success without submitting.
      setResult({ status: "success" });
      reset();
      return;
    }

    const { company: _company, ...payload } = values;
    void _company;
    const outcome = await submitForm(CONTACT_ENDPOINT, payload);
    setResult(outcome);
    if (outcome.status === "success") reset();
  }

  const values = getValues();
  const mailtoHref = buildMailtoLink({
    to: business.contactEmailPlaceholder,
    subject: values.subject || "Website enquiry",
    body: `${values.message ?? ""}\n\nFrom: ${values.name ?? ""} (${values.email ?? ""})${
      values.phone ? `\nPhone: ${values.phone}` : ""
    }`,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot field - hidden from real users, left blank by them */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required error={errors.name?.message}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputClass, errors.name && inputErrorClass)}
            {...register("name")}
          />
        </Field>
        <Field label="Email" htmlFor="email" required error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputClass, errors.email && inputErrorClass)}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Phone" htmlFor="phone" hint="Optional" error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          className={cn(inputClass, errors.phone && inputErrorClass)}
          {...register("phone")}
        />
      </Field>

      <Field label="Subject" htmlFor="subject" required error={errors.subject?.message}>
        <input
          id="subject"
          type="text"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={cn(inputClass, errors.subject && inputErrorClass)}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" htmlFor="message" required error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass, errors.message && inputErrorClass)}
          {...register("message")}
        />
      </Field>

      <FormStatus result={result} mailtoHref={mailtoHref} />

      <Button
        type="submit"
        disabled={isSubmitting}
        icon={isSubmitting ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
      >
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
