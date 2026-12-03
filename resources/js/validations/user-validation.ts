import z from 'zod';
import { Role } from '@/types/general';

export const createUserSchema = z.object({
    name: z.string().min(1, 'The name field is required'),
    email: z.email('The email field must be a valid email address'),
    role: z.enum(Role, {
        message: 'Role must be admin or user',
    }),
    password: z
        .string()
        .min(8, 'The password field must be at least 8 character'),
});

export type CreateUserForm = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
    name: z.string().min(1, 'The name field is required'),
    email: z.email('The email field must be a valid email address'),
    role: z.enum(Role, {
        message: 'Role must be admin or user',
    }),
    password: z
        .string()
        .optional()
        .refine((val) => val == null || val === '' || val.length >= 8, {
            message: 'The password field must be at least 8 characters',
        }),
});

export type UpdateUserForm = z.infer<typeof updateUserSchema>;
