"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { SelectInput } from "@/components/ui/SelectInput";
import { TextArea } from "@/components/ui/TextArea";
import { TextInput } from "@/components/ui/TextInput";
import { budgetOptions, MESSAGE_MAX_LENGTH, serviceOptions } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { useContactForm } from "@/hooks/useContactForm";

export function ContactForm() {
  // Service pages link here with ?service=<slug> to pre-select the dropdown.
  const requested = useSearchParams().get("service") ?? "";
  const initialService = serviceOptions.some((option) => option.value === requested) ? requested : "";

  const { values, errors, status, feedback, isSubmitting, handleChange, handleBlur, handleSubmit, reset } =
    useContactForm({ service: initialService });

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="success"
          role="status"
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[28rem] flex-col items-center justify-center px-4 py-10 text-center"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 16 }}
            className="grid size-20 place-items-center rounded-full bg-brand text-white shadow-[0_16px_50px_-10px_rgba(125,51,255,0.9)]"
          >
            <CircleCheck aria-hidden className="size-10" strokeWidth={1.75} />
          </motion.span>
          <h2 className="type-h2 mt-8">Message sent</h2>
          <p className="type-lead mt-4 max-w-md">{feedback}</p>
          <Button variant="secondary" className="mt-9" arrow={false} onClick={reset}>
            Send another message
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-describedby={status === "error" ? "form-feedback" : undefined}
          className="space-y-6"
        >
          {status === "error" && feedback && (
            <motion.div
              id="form-feedback"
              role="alert"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3.5 text-sm text-red-100"
            >
              <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-red-300" />
              <div>
                <p>{feedback}</p>
                {(feedback.toLowerCase().includes("email us") || feedback.toLowerCase().includes("email directly")) && (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 inline-block font-semibold text-white underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                )}
              </div>
            </motion.div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <FormField id="name" label="Full name" required error={errors.name}>
              <TextInput
                id="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!errors.name}
                placeholder="Jane Cooper"
                autoComplete="name"
                maxLength={100}
                required
              />
            </FormField>
            <FormField id="email" label="Email address" required error={errors.email}>
              <TextInput
                id="email"
                type="email"
                inputMode="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!errors.email}
                placeholder="jane@company.com"
                autoComplete="email"
                required
              />
            </FormField>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <FormField id="company" label="Company name" optionalLabel error={errors.company}>
              <TextInput
                id="company"
                value={values.company}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!errors.company}
                placeholder="Your company"
                autoComplete="organization"
                maxLength={120}
              />
            </FormField>
            <FormField id="service" label="Service required" required error={errors.service}>
              <SelectInput
                id="service"
                value={values.service}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!errors.service}
                options={serviceOptions}
                placeholder="Select a service"
                required
              />
            </FormField>
          </div>

          <FormField id="budget" label="Project budget" optionalLabel error={errors.budget}>
            <SelectInput
              id="budget"
              value={values.budget}
              onChange={handleChange}
              onBlur={handleBlur}
              options={budgetOptions}
              placeholder="Select an approximate budget"
            />
          </FormField>

          <FormField
            id="message"
            label="Message"
            required
            error={errors.message}
            hint={`${values.message.length}/${MESSAGE_MAX_LENGTH}`}
          >
            <TextArea
              id="message"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              invalid={!!errors.message}
              placeholder="Tell us about your project, the problem you want to solve and any timelines."
              maxLength={MESSAGE_MAX_LENGTH}
              required
            />
          </FormField>

          {/* Honeypot: invisible to people, tempting to bots. */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" size="lg" loading={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? "Sending…" : "Send Message"}
            </Button>
            <p className="text-xs leading-relaxed text-white/40 sm:max-w-[16rem]">
              Your details are used only to reply to your inquiry.
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
