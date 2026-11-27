import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { ErrorAlert } from '@/components/common/ErrorAlert'
import { FormField } from '@/components/common/FormField'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { PATHS } from '@/constants/paths'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { toApiError } from '@/lib/apiError'

interface DeleteAccountDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Asks for the password, then deletes the account and signs out. The server blocks it while items are open. */
export function DeleteAccountDialog({ open, onOpenChange }: DeleteAccountDialogProps) {
  const { deleteAccount } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const change = (next: boolean) => {
    onOpenChange(next)
    if (!next) {
      setPassword('')
      setError(null)
    }
  }

  const submit = async () => {
    if (!password) {
      setError('Enter your password to confirm.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await deleteAccount(password)
      toast.success('Your account has been deleted')
      navigate(PATHS.LOGIN, { replace: true })
    } catch (err) {
      const apiError = toApiError(err)
      // Wrong password comes back as a field error; open requests/jobs/invoices as a message.
      setError(apiError.details[0]?.message ?? apiError.message)
      setBusy(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent>
        <form
          noValidate
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            void submit()
          }}
        >
          <DialogHeader>
            <DialogTitle>Delete account</DialogTitle>
            <DialogDescription>
              This removes your personal details and signs you out. It cannot be undone. Finish or
              cancel any open requests, jobs and unpaid invoices first.
            </DialogDescription>
          </DialogHeader>
          <ErrorAlert title="Could not delete the account" message={error} />
          <FormField
            id="delete-account-password"
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
            <Button type="submit" variant="destructive" disabled={busy}>
              {busy ? 'Deleting…' : 'Delete my account'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
