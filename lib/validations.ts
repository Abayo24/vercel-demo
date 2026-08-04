import { z } from "zod";

const kenyanPhone = z
  .string()
  .trim()
  .regex(/^0(7|1)\d{8}$/, "Enter a valid Kenyan number, e.g. 0712345678");

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  phone: kenyanPhone,
  email: z.union([z.string().trim().email("Enter a valid email"), z.literal("")]).optional(),
  county: z.string().min(1, "Select a county"),
  town: z.string().trim().min(2, "Enter your town").max(60),
  address: z.string().trim().min(5, "Enter a delivery address").max(200),
  notes: z.string().trim().max(300).optional(),
  // Honeypot field — real users never fill this in; bots often do.
  company: z.string().max(0, "Spam detected").optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.union([kenyanPhone, z.literal("")]).optional(),
  message: z.string().trim().min(10, "Tell us a bit more").max(1000),
  company: z.string().max(0).optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email(),
  company: z.string().max(0).optional(), // honeypot
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const productFormSchema = z.object({
  name: z.string().trim().min(2).max(100),
  brand: z.string().trim().min(1).max(60),
  category: z.string().min(1),
  price: z.coerce.number().positive("Price must be greater than 0"),
  oldPrice: z.coerce.number().positive().optional().nullable(),
  stock: z.coerce.number().int().min(0),
  flavors: z.string().min(1, "List at least one flavor, comma separated"),
  sizes: z.string().min(1, "List at least one size, comma separated"),
  badge: z.string().optional(),
  benefits: z.string().min(1),
  ingredients: z.string().min(1),
  nutrition: z.string().min(1),
  usage: z.string().min(1),
  warnings: z.string().min(1),
});

export type ProductFormInput = z.infer<typeof productFormSchema>;
