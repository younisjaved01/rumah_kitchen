import { CheckCircle2, AlertTriangle, Mail } from "lucide-react";
import type { SubmitResult } from "@/lib/forms/submit-form";

export function FormStatus({
  result,
  mailtoHref,
}: {
  result: SubmitResult | null;
  mailtoHref: string;
}) {
  if (!result) return null;

  if (result.status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-xl bg-leaf/10 px-4 py-3 text-sm text-leaf-dark"
      >
        <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden />
        <p>Thanks — your message has been sent. We&apos;ll be in touch soon.</p>
      </div>
    );
  }

  if (result.status === "error") {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-xl bg-chilli/10 px-4 py-3 text-sm text-chilli"
      >
        <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden />
        <p>{result.message}</p>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl bg-turmeric/10 px-4 py-3 text-sm text-turmeric-dark"
    >
      <Mail size={20} className="mt-0.5 shrink-0" aria-hidden />
      <p>
        Online form submission isn&apos;t connected yet.{" "}
        <a href={mailtoHref} className="font-semibold underline underline-offset-2">
          Click here to send this as an email
        </a>{" "}
        instead, or call us directly.
      </p>
    </div>
  );
}
