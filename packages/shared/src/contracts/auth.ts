import { z } from 'zod';
import { MIN_PASSWORD_LENGTH } from '../config/constants.ts';

export const registerSchema = z.object({
  name: z.string().trim().min(1),
  email: z.email(),
  password: z.string().min(MIN_PASSWORD_LENGTH),
});

export type RegisterInput = z.infer<typeof registerSchema>;
