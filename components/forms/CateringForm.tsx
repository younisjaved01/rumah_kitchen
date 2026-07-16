"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import {
  cateringSchema,
  cateringEnquiryTypes,
  type CateringFormInput,
  type CateringFormValues,
} from "@/lib/validation/catering";
import { submitForm, type SubmitResult } from "@/lib/forms/submit-form";
import { buildMailtoLink } from "@/lib/forms/mailto";
import { business } from "@/data/business";
import { Field } from "@/components/forms/Field";
import { FormStatus } from "@/components/forms/FormStatus";
import { inputClass, inputErrorClass } from "@/components/forms/inputStyles";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const CATERING_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_CATERING_ENDPOINT;

export function CateringForm() {
  const [result, setResult] = useState<SubmitResult | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<CateringFormInput, unknown, CateringFormValues>({
    resolver: zodResolver(cateringSchema),
  });

  async function onSubmit(values: CateringFormValues) {
    if (values.company) {
      setResult({ status: "success" });
      reset();
      return;
    }

    const { company: _company, ...payload } = values;
    void _company;
    const outcome = await submitForm(CATERING_ENDPOINT, payload);
    setResult(outcome);
    if (outcome.status === "success") reset();
  }

  const values = getValues();
  const mailtoHref = buildMailtoLink({
    to: business.contactEmailPlaceholder,
    subject: `Catering enquiry - ${values.enquiryType || "General"}`,
    body: [
      values.message ?? "",
      "",
      `From: ${values.fullName ?? ""} (${values.email ?? ""})`,
      values.phone ? `Phone: ${values.phone}` : "",
      values.eventDate ? `Event date: ${values.eventDate}` : "",
      values.guestCount ? `Guests: ${values.guestCount}` : "",
      values.dietaryRequirements ? `Dietary requirements: ${values.dietaryRequirements}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="catering-company">Company</label>
        <input id="catering-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" required error={errors.fullName?.message}>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            className={cn(inputClass, errors.fullName && inputErrorClass)}
            {...register("fullName")}
          />
        </Field>
        <Field label="Email" htmlFor="email" required error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={cn(inputClass, errors.email && inputErrorClass)}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" htmlFor="phone" required error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className={cn(inputClass, errors.phone && inputErrorClass)}
            {...register("phone")}
          />
        </Field>
        <Field label="Event date" htmlFor="eventDate" required error={errors.eventDate?.message}>
          <input
            id="eventDate"
            type="date"
            aria-invalid={!!errors.eventDate}
            className={cn(inputClass, errors.eventDate && inputErrorClass)}
            {...register("eventDate")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Number of guests" htmlFor="guestCount" required error={errors.guestCount?.message}>
          <input
            id="guestCount"
            type="number"
            min={1}
            aria-invalid={!!errors.guestCount}
            className={cn(inputClass, errors.guestCount && inputErrorClass)}
            {...register("guestCount")}
          />
        </Field>
        <Field label="Enquiry type" htmlFor="enquiryType" required error={errors.enquiryType?.message}>
          <select
            id="enquiryType"
            defaultValue=""
            aria-invalid={!!errors.enquiryType}
            className={cn(inputClass, errors.enquiryType && inputErrorClass)}
            {...register("enquiryType")}
          >
            <option value="" disabled>
              Select an option
            </option>
            {cateringEnquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Dietary requirements"
        htmlFor="dietaryRequirements"
        hint="Optional - let us know of any dietary needs for your group"
        error={errors.dietaryRequirements?.message}
      >
        <input
          id="dietaryRequirements"
          type="text"
          className={cn(inputClass, errors.dietaryRequirements && inputErrorClass)}
          {...register("dietaryRequirements")}
        />
      </Field>

      <Field label="Message" htmlFor="message" required error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us about your event and what you're after"
          aria-invalid={!!errors.message}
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
        {isSubmitting ? "Sending…" : "Send Catering Enquiry"}
      </Button>
    </form>
  );
}
