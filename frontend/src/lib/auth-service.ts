import { createClient } from '@/lib/supabase/client'

export const PASSWORD_MIN_LENGTH = 8

export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export interface LoginInput {
  email: string
  password: string
  remember?: boolean
}

export interface SignupInput {
  firstName: string
  lastName: string
  email: string
  password: string
}

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.'
  return undefined
}

export interface PasswordChecks {
  minLength: boolean
  hasUpperCase: boolean
  hasLowerCase: boolean
  hasNumber: boolean
}

export function evaluatePassword(password: string): PasswordChecks {
  return {
    minLength: password.length >= PASSWORD_MIN_LENGTH,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
  }
}

export function isPasswordValid(checks: PasswordChecks): boolean {
  return checks.minLength && checks.hasUpperCase && checks.hasLowerCase && checks.hasNumber
}

export function passwordStrength(checks: PasswordChecks): {
  score: number
  label: string
  colorClass: string
} {
  const score = [checks.minLength, checks.hasUpperCase, checks.hasLowerCase, checks.hasNumber].filter(Boolean).length
  if (score <= 1) return { score, label: 'Weak', colorClass: 'bg-rose-500' }
  if (score === 2) return { score, label: 'Fair', colorClass: 'bg-amber-500' }
  if (score === 3) return { score, label: 'Good', colorClass: 'bg-violet-500' }
  return { score, label: 'Strong', colorClass: 'bg-emerald-500' }
}

export async function login(input: LoginInput): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: input.email.trim(),
    password: input.password,
  })
  if (error) throw new AuthError(error.message)
}

export async function signup(input: SignupInput): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.auth.signUp({
    email: input.email.trim(),
    password: input.password,
    options: {
      data: {
        full_name: `${input.firstName.trim()} ${input.lastName.trim()}`.trim(),
      },
      emailRedirectTo: `${window.location.origin}/auth/callback`,
    },
  })
  if (error) throw new AuthError(error.message)
}

export async function requestPasswordReset(email: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${window.location.origin}/update-password`,
  })
  if (error) throw new AuthError(error.message)
}