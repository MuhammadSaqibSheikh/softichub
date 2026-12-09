import type { SelectOption } from "@/types";
import { allServices } from "./services";

/** Keep these `value`s in sync with backend/contact/choices.py */
export const serviceOptions: SelectOption[] = [
  ...allServices.map((service) => ({ value: service.slug, label: service.title })),
  { value: "other", label: "Other / Not sure yet" },
];

export const budgetOptions: SelectOption[] = [
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-15k", label: "$5,000 – $15,000" },
  { value: "15k-50k", label: "$15,000 – $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "not-sure", label: "Not sure yet" },
];

export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 5000;

export const inquirySteps = [
  {
    title: "Share your idea",
    description:
      "Tell us what you want to build or improve — a rough outline is perfectly fine.",
  },
  {
    title: "We review it carefully",
    description:
      "Our team reads every inquiry and thinks about how AI and software can help.",
  },
  {
    title: "Let's talk it through",
    description:
      "We reply by email to discuss your goals, scope and the best way forward.",
  },
];

export const inquiryTips = [
  "What problem are you trying to solve?",
  "Who will use the product or workflow?",
  "Any timelines, tools or systems involved?",
];
