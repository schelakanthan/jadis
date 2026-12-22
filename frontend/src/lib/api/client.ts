import { createClient } from '@/lib/supabase/client'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

async function getAccessToken(): Promise<string | null> {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()
  return session?.access_token ?? null
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getAccessToken()
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail || `API error ${res.status}`)
  }
  return res.json()
}

export interface CurrentUser {
  id: string
  email: string | null
  role: string | null
}

export interface Profile {
  id: string
  full_name: string | null
  preferred_language: string
  country_of_origin: string | null
  current_city: string | null
  university: string | null
  study_status: string | null
  profile_completed: boolean
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = await getAccessToken()
  if (!token) return null
  try {
    const data = await apiFetch<{ user: CurrentUser }>('/api/v1/auth/me')
    return data.user
  } catch {
    return null
  }
}

export async function getProfile(): Promise<Profile | null> {
  const token = await getAccessToken()
  if (!token) return null
  try {
    return await apiFetch<Profile>('/api/v1/auth/profile')
  } catch {
    return null
  }
}

export async function updateProfile(payload: Partial<Profile>): Promise<Profile> {
  return apiFetch<Profile>('/api/v1/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}