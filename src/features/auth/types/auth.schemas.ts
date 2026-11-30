import { z } from 'zod'
import { passwordSchema } from '@/utils/passwordSchema'

const emailSchema = z.string().trim().min(1, 'Email is required').pipe(z.email('Enter a valid email'))

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
})
export type LoginValues = z.infer<typeof loginSchema>

export const registerSchema = z.object({
  role: z.enum(['CUSTOMER', 'WORKER']),
  name: z.string().trim().min(2, 'At least 2 characters').max(100, 'At most 100 characters'),
  email: emailSchema,
  phone: z
    .string()
    .trim()
    .refine((v) => v === '' || /^\+?[0-9]{10,15}$/.test(v), 'Invalid phone number'),
  password: passwordSchema,
})
export type RegisterValues = z.infer<typeof registerSchema>

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })
  .refine((v) => v.newPassword !== v.currentPassword, {
    path: ['newPassword'],
    message: 'Choose a password different from the current one',
  })
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>

export const forgotPasswordSchema = z.object({ email: emailSchema })
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>
