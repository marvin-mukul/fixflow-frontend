import { api } from '@/lib/axios'
import type {
  AuthResponse,
  ChangePasswordPayload,
  LoginPayload,
  RegisterPayload,
  User,
} from '@/features/auth/types/auth.types'

export const authApi = {
  async login(payload: LoginPayload) {
    const { data } = await api.post<AuthResponse>('/auth/login', payload)
    return data
  },
  async register(payload: RegisterPayload) {
    const { data } = await api.post<AuthResponse>('/auth/register', payload)
    return data
  },
  async refresh() {
    const { data } = await api.post<AuthResponse>('/auth/refresh')
    return data
  },
  async logout() {
    await api.post('/auth/logout')
  },
  async me() {
    const { data } = await api.get<User>('/auth/me')
    return data
  },
  async forgotPassword(email: string) {
    await api.post('/auth/forgot-password', { email })
  },
  async resetPassword(token: string, password: string) {
    await api.post('/auth/reset-password', { token, password })
  },
  async deleteAccount(password: string) {
    await api.delete('/auth/me', { data: { password } })
  },
  async changePassword(payload: ChangePasswordPayload) {
    const { data } = await api.post<AuthResponse>('/auth/change-password', payload)
    return data
  },
}
