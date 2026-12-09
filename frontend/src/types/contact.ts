export interface SelectOption {
  value: string;
  label: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  /** Honeypot — real visitors never see or fill this field. */
  website: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";

export interface ContactApiResult {
  ok: boolean;
  message: string;
  fieldErrors?: ContactFormErrors;
  code?: string;
}
