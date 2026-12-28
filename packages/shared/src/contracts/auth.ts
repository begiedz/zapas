import { z } from 'zod';
import { MIN_PASSWORD_LENGTH } from '../config/constants.ts';

export const signUpSchema = z.object({
  name: z.string().trim().min(1),
  email: z.email(),
  password: z.string().min(MIN_PASSWORD_LENGTH),
});

export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export type RegisterInput = z.infer<typeof signUpSchema>;
export type LoginInput = z.infer<typeof signInSchema>;
