import z from "zod";

export const createSocialMediaSchema = z.object({
    name: z.string().min(1, "The name field is required"),
    url: z.string().min(1, "The url field is required"),
});

export type CreateSocialMediaForm = z.infer<typeof createSocialMediaSchema>;

export const updateSocialMediaSchema = z.object({
    name: z.string().min(1, 'The name field is required'),
    url: z.string().min(1, 'The url field is required'),
});

export type UpdateSocialMediaForm = z.infer<typeof updateSocialMediaSchema>;
