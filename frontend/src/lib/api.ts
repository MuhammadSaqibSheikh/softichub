import type { ContactApiResult, ContactFormErrors, ContactFormValues } from "@/types";

/**
 * API client for the Django backend. All network access is kept here so UI
 * components never deal with URLs, fetch or response parsing.
 */
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(
  /\/+$/,
  "",
);
const REQUEST_TIMEOUT_MS = 20_000;

interface ApiErrorBody {
  success?: boolean;
  message?: string;
  code?: string;
  errors?: Record<string, string[] | string>;
}

function toFieldErrors(errors: ApiErrorBody["errors"]): ContactFormErrors | undefined {
  if (!errors) return undefined;
  const result: ContactFormErrors = {};
  for (const [field, messages] of Object.entries(errors)) {
    const message = Array.isArray(messages) ? messages[0] : messages;
    if (message) result[field as keyof ContactFormValues] = String(message);
  }
  return Object.keys(result).length ? result : undefined;
}

export async function submitContact(values: ContactFormValues): Promise<ContactApiResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}/api/contact/`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim(),
        service: values.service,
        budget: values.budget,
        message: values.message.trim(),
        website: values.website,
      }),
      signal: controller.signal,
    });

    let body: ApiErrorBody = {};
    try {
      body = (await response.json()) as ApiErrorBody;
    } catch {
      /* non-JSON response (e.g. proxy error) — handled below */
    }

    if (response.ok && body.success !== false) {
      return {
        ok: true,
        message: body.message ?? "Thank you! Your message has been sent.",
      };
    }

    if (response.status === 400) {
      return {
        ok: false,
        code: body.code ?? "validation_error",
        message: body.message ?? "Please check the highlighted fields and try again.",
        fieldErrors: toFieldErrors(body.errors),
      };
    }

    if (response.status === 429) {
      return {
        ok: false,
        code: "rate_limited",
        message:
          body.message ?? "You're sending messages too quickly. Please wait a moment and try again.",
      };
    }

    return {
      ok: false,
      code: body.code ?? "server_error",
      message:
        body.message ?? "Something went wrong on our side. Please try again in a few minutes.",
    };
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === "AbortError";
    return {
      ok: false,
      code: aborted ? "timeout" : "network_error",
      message: aborted
        ? "The request took too long. Please check your connection and try again."
        : "We couldn't reach the server. Please check your internet connection and try again.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
