import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Enter Valid Full Name").max(100, "Full name is too long"),
  organisation: z
    .string()
    .min(2, "Enter Valid Organisation Name")
    .max(100, "Organisation name is too long"),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .min(7, "Invalid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[+]?[0-9\s\-(). ]+$/, "Please enter a valid phone number"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long (max 2000 characters)"),
  tier: z.string().min(1, "Please select a tier"),
  captchaToken: z.string().min(1, "Please complete the CAPTCHA verification"),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
