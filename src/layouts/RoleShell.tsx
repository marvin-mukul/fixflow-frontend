import { AppShell } from '@/components/layout/AppShell'
import type { NavItem } from '@/components/layout/types'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useLogout } from '@/features/auth/hooks/useLogout'
import { NotificationBell } from '@/features/notifications/components/NotificationBell'

interface RoleShellProps {
  roleLabel: string
  homePath: string
  navItems: NavItem[]
}

/** Binds the generic `AppShell` to the signed-in user and logout. */
export function RoleShell({ roleLabel, homePath, navItems }: RoleShellProps) {
  const { user } = useAuth()
  const logout = useLogout()

  if (!user) return null

  return (
    <AppShell
      roleLabel={roleLabel}
      homePath={homePath}
      navItems={navItems}
      user={user}
      onLogout={() => void logout()}
      headerActions={<NotificationBell />}
    />
  )
}
