import { MESSAGE_MAX_LENGTH, MESSAGE_MIN_LENGTH } from "@/config/contact";
import type { ContactFormErrors, ContactFormValues } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim()) && value.trim().length <= 254;
}

export const EMPTY_FORM: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  website: "",
};

/** Validates a single field and returns an error message (or undefined). */
export function validateField(
  field: keyof ContactFormValues,
  values: ContactFormValues,
): string | undefined {
  const value = values[field].trim();

  switch (field) {
    case "name":
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Your name looks too short.";
      if (value.length > 100) return "Please keep your name under 100 characters.";
      return undefined;
    case "email":
      if (!value) return "Please enter your email address.";
      if (!isValidEmail(value)) return "Please enter a valid email address.";
      return undefined;
    case "company":
      if (value.length > 120) return "Please keep this under 120 characters.";
      return undefined;
    case "service":
      if (!value) return "Please choose the service you're interested in.";
      return undefined;
    case "message":
      if (!value) return "Please tell us a little about your project.";
      if (value.length < MESSAGE_MIN_LENGTH)
        return `Please write at least ${MESSAGE_MIN_LENGTH} characters.`;
      if (value.length > MESSAGE_MAX_LENGTH)
        return `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;
      return undefined;
    default:
      return undefined;
  }
}

const VALIDATED_FIELDS: (keyof ContactFormValues)[] = [
  "name",
  "email",
  "company",
  "service",
  "message",
];

export function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const field of VALIDATED_FIELDS) {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  }
  return errors;
}
