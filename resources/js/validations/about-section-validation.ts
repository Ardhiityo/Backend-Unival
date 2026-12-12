import z from 'zod';

export const createAboutSectionSchema = z.object({
    title: z.string().min(1, 'The title field is required'),
    description: z.string().min(1, 'The description field is required'),
    founder: z.string().min(1, 'The founder field is required'),
    years_of_service: z
        .string()
        .min(1, 'The Years of Service field is required')
        .refine(
            (value) => Number(value) > 0,
            'Years of Service must be at least 1',
        ),
    founded_year: z
        .string()
        .min(1, 'The Founded Year field is required')
        .refine(
            (value) => Number(value) > 0,
            'The Founded Year must be at least 1',
        ),
    campus_area: z
        .string()
        .min(1, 'The Campus Area field is required')
        .refine((value) => Number(value) > 0, 'Campus Area must be at least 1'),
});

export type CreateAboutSectionForm = z.infer<typeof createAboutSectionSchema>;


export const updateAboutSectionSchema = z.object({
    title: z.string().min(1, 'The title field is required'),
    description: z.string().min(1, 'The description field is required'),
    founder: z.string().min(1, 'The founder field is required'),
    years_of_service: z
        .string()
        .min(1, 'The Years of Service field is required')
        .refine(
            (value) => Number(value) > 0,
            'Years of Service must be at least 1',
        ),
    founded_year: z
        .string()
        .min(1, 'The Founded Year field is required')
        .refine(
            (value) => Number(value) > 0,
            'The Founded Year must be at least 1',
        ),
    campus_area: z
        .string()
        .min(1, 'The Campus Area field is required')
        .refine((value) => Number(value) > 0, 'Campus Area must be at least 1'),
});

export type UpdateAboutSectionForm = z.infer<typeof updateAboutSectionSchema>;


export const updateAboutSectionImageSchema = z.object({
    founder_image_url: z.file().mime(["image/jpeg", "image/png", "image/webp"]).nullable(),
    video_profile_url: z.string().min(1, 'The video profile url field is required'),
});

export type UpdateAboutSectionImageForm = z.infer<typeof updateAboutSectionImageSchema>;


export const updateAboutSectionLabelSchema = z.object({
    founder_label_title: z.string().min(1, 'The founder label title field is required'),
    founder_label_description: z.string().min(1, 'The founder label description field is required'),
});

export type UpdateAboutSectionLabelForm = z.infer<typeof updateAboutSectionLabelSchema>;
