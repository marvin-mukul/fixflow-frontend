import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { PATHS } from '@/constants/paths'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { toApiError } from '@/lib/apiError'

/** Logs out and goes to the login page; if the server can't be reached, stays signed in and says so. */
export function useLogout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  return async () => {
    try {
      await logout()
    } catch (err) {
      const error = toApiError(err)
      // A 4xx means the session was already gone on the server, so the user is signed out anyway.
      if (error.status < 400 || error.status >= 500) {
        toast.error('Could not log out', { description: error.message })
        return
      }
    }
    navigate(PATHS.LOGIN, { replace: true })
  }
}
