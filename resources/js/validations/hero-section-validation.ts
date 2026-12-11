import z from 'zod';

export const createHeroSectionSchema = z.object({
    accreditation: z.string().min(1, 'The accreditation field is required'),
    label: z.string().min(1, 'The label field is required'),
    title: z.string().min(1, 'The title field is required'),
    description: z.string().min(1, 'The description field is required'),
    total_industry_partner: z
        .string()
        .min(1, 'The total industry partner field is required')
        .refine(
            (value) => Number(value) > 0,
            'Total industry partner must be at least 1',
        ),
    total_number_of_graduate: z
        .string()
        .min(1, 'The total number of graduate field is required')
        .refine(
            (value) => Number(value) > 0,
            'total number of graduate must be at least 1',
        ),
});

export type CreateHeroSectionForm = z.infer<typeof createHeroSectionSchema>;


export const updateHeroSectionSchema = z.object({
    accreditation: z.string().min(1, 'The accreditation field is required'),
    label: z.string().min(1, 'The label field is required'),
    title: z.string().min(1, 'The title field is required'),
    description: z.string().min(1, 'The description field is required'),
    total_industry_partner: z
        .string()
        .min(1, 'The total industry partner field is required')
        .refine(
            (value) => Number(value) > 0,
            'Total industry partner must be at least 1',
        ),
    total_number_of_graduate: z
        .string()
        .min(1, 'The total number of graduate field is required')
        .refine(
            (value) => Number(value) > 0,
            'total number of graduate must be at least 1',
        ),
});

export type UpdateHeroSectionForm = z.infer<typeof updateHeroSectionSchema>;


export const updateHeroSectionLabelSchema = z.object({
    title_label_top_image: z
        .string()
        .min(1, 'The title label top image field is required'),
    description_label_top_image: z
        .string()
        .min(1, 'The description label top image field is required'),
    title_label_bottom_image: z
        .string()
        .min(1, 'The title label bottom image field is required'),
    description_label_bottom_image: z
        .string()
        .min(1, 'The description label bottom image field is required'),
});

export type UpdateHeroSectionLabelForm = z.infer<
    typeof updateHeroSectionLabelSchema
>;


export const updateHeroImageSchema = z.object({
    image: z.file().mime(['image/jpeg', 'image/png', 'image/webp']).nullable(),
});

export type UpdateHeroImageForm = z.infer<typeof updateHeroImageSchema>;
