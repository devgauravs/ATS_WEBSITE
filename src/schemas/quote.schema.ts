import { z } from "zod";

export const QUOTE_SERVICES = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Digital Marketing",
  "Cloud Solutions",
  "IT Consulting",
] as const;

export const QUOTE_BUDGETS = [
  "Under $5K",
  "$5K – $15K",
  "$15K – $50K",
  "$50K+",
] as const;

export const quoteSchema = z.object({
  services: z.array(z.string()).min(1, "Please select at least one service."),
  budget: z.string().min(1, "Please choose an estimated budget range."),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid work email."),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  timeline: z.string().trim().max(60).optional().or(z.literal("")),
  overview: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your project.")
    .max(2000),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
