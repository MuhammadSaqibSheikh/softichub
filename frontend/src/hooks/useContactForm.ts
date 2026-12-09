"use client";

import { useCallback, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { submitContact } from "@/lib/api";
import { EMPTY_FORM, validateField, validateForm } from "@/lib/validation";
import type { ContactFormErrors, ContactFormStatus, ContactFormValues } from "@/types";

type FieldName = keyof ContactFormValues;

/** All state and behaviour of the contact form, kept out of the JSX. */
export function useContactForm(initial?: Partial<ContactFormValues>) {
  const [values, setValues] = useState<ContactFormValues>({ ...EMPTY_FORM, ...initial });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const submitting = useRef(false); // guards against double submits

  const setField = useCallback((field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  }, []);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setField(event.target.name as FieldName, event.target.value);
    },
    [setField],
  );

  const handleBlur = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const field = event.target.name as FieldName;
      setValues((current) => {
        const error = validateField(field, current);
        setErrors((previous) => ({ ...previous, [field]: error }));
        return current;
      });
    },
    [],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (submitting.current) return;

      const validation = validateForm(values);
      if (Object.keys(validation).length > 0) {
        setErrors(validation);
        setStatus("error");
        setFeedback("Please fix the highlighted fields and try again.");
        const first = Object.keys(validation)[0];
        (event.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
        return;
      }

      submitting.current = true;
      setStatus("submitting");
      setFeedback("");
      setErrors({});

      const result = await submitContact(values);

      if (result.ok) {
        setStatus("success");
        setFeedback(result.message);
        setValues({ ...EMPTY_FORM });
      } else {
        setStatus("error");
        setFeedback(result.message);
        if (result.fieldErrors) setErrors(result.fieldErrors);
      }
      submitting.current = false;
    },
    [values],
  );

  const reset = useCallback(() => {
    setValues({ ...EMPTY_FORM });
    setErrors({});
    setStatus("idle");
    setFeedback("");
  }, []);

  return {
    values,
    errors,
    status,
    feedback,
    isSubmitting: status === "submitting",
    setField,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  };
}
