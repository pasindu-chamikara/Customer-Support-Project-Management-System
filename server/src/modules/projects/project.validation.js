import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().min(2, 'Project name must be at least 2 characters').max(100),
  key: z
    .string()
    .min(2, 'Project key must be at least 2 characters')
    .max(10, 'Project key must be 10 characters or less')
    .regex(/^[A-Za-z0-9]+$/, 'Project key must contain only letters and numbers')
    .transform((val) => val.toUpperCase()),
  description: z.string().max(1000).optional().default(''),
  status: z.enum(['PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'ARCHIVED']).optional().default('ACTIVE'),
  customerName: z.string().optional().default(''),
  projectManager: z.string().optional().default(''),
  targetEndDate: z.string().nullable().optional(),
});

export const updateProjectSchema = createProjectSchema.partial();
