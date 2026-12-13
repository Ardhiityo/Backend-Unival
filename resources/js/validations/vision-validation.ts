import z from "zod";

export const createVisionSchema = z.object({
    description: z.string().min(1, "The description field is required"),
    sub_description: z.string().min(1, "The sub description field is required")
});

export type CreateVisionForm = z.infer<typeof createVisionSchema>;

export const updateVisionSchema = z.object({
    description: z.string().min(1, "The description field is required"),
    sub_description: z.string().min(1, "The sub description field is required")
});

export type UpdateVisionForm = z.infer<typeof updateVisionSchema>;
