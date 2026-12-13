import z from "zod";

export const createMissionSchema = z.object({
    description: z.string().min(1, "The description field is required"),
    title: z.string().min(1, "The sub title field is required"),
    sort_order: z.string()
        .min(1, 'The sort order field is required')
        .refine(
            (value) => Number(value) > 0,
            'sort order must be at least 1',
        ),
});

export type CreateMissionForm = z.infer<typeof createMissionSchema>;

export const updateMissionSchema = z.object({
    description: z.string().min(1, "The description field is required"),
    title: z.string().min(1, "The sub title field is required"),
    sort_order: z.string()
        .min(1, 'The sort order field is required')
        .refine(
            (value) => Number(value) > 0,
            'sort order must be at least 1',
        ),
});

export type UpdateMissionForm = z.infer<typeof updateMissionSchema>;
