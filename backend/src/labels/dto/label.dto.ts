import { z } from 'zod';

// Schema for creating a label
export const CreateLabelSchema = z.object({
  name: z
    .string()
    .min(1, 'Label name is required')
    .max(50, 'Label name must be at most 50 characters'),
});

// Schema for updating a label
export const UpdateLabelSchema = z.object({
  name: z
    .string()
    .min(1, 'Label name is required')
    .max(50, 'Label name must be at most 50 characters'),
});

// Types
export type CreateLabelDto = z.infer<typeof CreateLabelSchema>;
export type UpdateLabelDto = z.infer<typeof UpdateLabelSchema>;
