import z from "zod";

export const createContactSchema = z.object({
    email: z.string().min(1, "The email field is required"),
    phone: z.string().min(1, "The phone field is required"),
    address: z.string().min(1, "The address field is required"),
});

export type CreateContactForm = z.infer<typeof createContactSchema>;

export const updateContactSchema = z.object({
    email: z.string().min(1, "The email field is required"),
    phone: z.string().min(1, "The phone field is required"),
    address: z.string().min(1, "The address field is required"),
});

export type UpdateContactForm = z.infer<typeof updateContactSchema>;