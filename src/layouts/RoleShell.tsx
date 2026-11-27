import { useState } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import type { NavItem } from '@/components/layout/types'
import { DeleteAccountDialog } from '@/features/auth/components/DeleteAccountDialog'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useLogout } from '@/features/auth/hooks/useLogout'
import { NotificationBell } from '@/features/notifications/components/NotificationBell'

interface RoleShellProps {
  roleLabel: string
  homePath: string
  navItems: NavItem[]
}

/** Binds the generic `AppShell` to the signed-in user, logout and account deletion. */
export function RoleShell({ roleLabel, homePath, navItems }: RoleShellProps) {
  const { user } = useAuth()
  const logout = useLogout()
  const [deleting, setDeleting] = useState(false)

  if (!user) return null

  return (
    <>
      <AppShell
        roleLabel={roleLabel}
        homePath={homePath}
        navItems={navItems}
        user={user}
        onLogout={() => void logout()}
        // The superadmin account cannot be deleted (server rule).
        onDeleteAccount={user.globalRole === 'SUPERADMIN' ? undefined : () => setDeleting(true)}
        headerActions={<NotificationBell />}
      />
      <DeleteAccountDialog open={deleting} onOpenChange={setDeleting} />
    </>
  )
}
