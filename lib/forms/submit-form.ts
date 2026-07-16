/**
 * Safe form submission abstraction.
 *
 * This project ships without a backend. If a Formspree endpoint is supplied
 * via NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT / NEXT_PUBLIC_FORMSPREE_CATERING_ENDPOINT
 * (see DEPLOYMENT_GUIDE.md), submissions POST there directly from the
 * browser - no secret keys are involved, so this is safe to expose as a
 * public env var. Without an endpoint configured, this function returns
 * "not-configured" instead of pretending to send anything, and the forms
 * fall back to a mailto: link so the enquiry still reaches the business.
 */
export type SubmitResult =
  | { status: "success" }
  | { status: "error"; message: string }
  | { status: "not-configured" };

export async function submitForm(
  endpoint: string | undefined,
  payload: Record<string, unknown>
): Promise<SubmitResult> {
  if (!endpoint) {
    return { status: "not-configured" };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "We couldn't submit the form. Please try again or contact us directly.",
      };
    }

    return { status: "success" };
  } catch {
    return {
      status: "error",
      message: "We couldn't submit the form. Please check your connection and try again.",
    };
  }
}
