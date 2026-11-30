import { useCallback } from 'react'
import { authApi } from '@/features/auth/api/auth.api'
import {
  changePassword,
  login,
  logout,
  register,
  selectAuth,
  sessionCleared,
} from '@/features/auth/store/authSlice'
import type {
  ChangePasswordPayload,
  LoginPayload,
  RegisterPayload,
} from '@/features/auth/types/auth.types'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

export function useAuth() {
  const dispatch = useAppDispatch()
  const { user, accessToken, status, error, initialized } = useAppSelector(selectAuth)

  return {
    user,
    accessToken,
    status,
    error,
    initialized,
    isAuthenticated: user !== null,
    isLoading: status === 'loading',
    login: useCallback((p: LoginPayload) => dispatch(login(p)).unwrap(), [dispatch]),
    register: useCallback((p: RegisterPayload) => dispatch(register(p)).unwrap(), [dispatch]),
    changePassword: useCallback(
      (p: ChangePasswordPayload) => dispatch(changePassword(p)).unwrap(),
      [dispatch],
    ),
    /** Rejects when the server could not be reached; the user stays signed in. */
    deleteAccount: useCallback(
      async (password: string) => {
        await authApi.deleteAccount(password)
        dispatch(sessionCleared())
      },
      [dispatch],
    ),
    logout: useCallback(() => dispatch(logout()).unwrap(), [dispatch]),
  }
}
