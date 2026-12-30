import { z } from "zod";
import { budgetOptions } from "@/config/site";
import { services } from "@/data/services";

export const serviceOptions = [...services.map((service) => service.title), "Something else"];

/** Shared by the form and the server, so both apply the same rules. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100, "Use 100 characters or fewer."),
  email: z.email("Enter an email address like name@company.com.").max(200),
  phone: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\+?[\d\s()-]{7,20}$/.test(value), "Enter a phone number, with the country code if you can."),
  company: z.string().trim().max(120, "Use 120 characters or fewer."),
  service: z.string().refine((value) => serviceOptions.includes(value), "Choose a service."),
  budget: z
    .string()
    .refine(
      (value) => (budgetOptions as readonly string[]).includes(value),
      "Choose a budget range.",
    ),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more: at least 20 characters.")
    .max(4000, "Use 4,000 characters or fewer."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult =
  | { ok: true }
  | {
      ok: false;
      reason: "invalid" | "rate-limited" | "not-configured" | "failed";
      errors?: Partial<Record<keyof ContactInput, string>>;
    };
