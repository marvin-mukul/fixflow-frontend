import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { FormField } from '@/components/common/FormField'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup } from '@/components/ui/field'
import { PATHS } from '@/constants/paths'
import { authApi } from '@/features/auth/api/auth.api'
import { FormErrorAlert } from '@/features/auth/components/FormErrorAlert'
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from '@/features/auth/types/auth.schemas'
import { applyApiFieldErrors } from '@/lib/form'
import { toApiError } from '@/lib/apiError'

/** Sets a new password from the emailed link (`?token=`), then sends the user to log in. */
export function ResetPasswordForm() {
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const navigate = useNavigate()
  const [formError, setFormError] = useState<string | null>(
    token ? null : 'This reset link is incomplete. Please request a new one.',
  )
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit(async ({ password }) => {
    setFormError(null)
    try {
      await authApi.resetPassword(token, password)
      toast.success('Password updated. Log in with your new password.')
      navigate(PATHS.LOGIN, { replace: true })
    } catch (err) {
      const error = toApiError(err)
      if (!applyApiFieldErrors(error, setError, ['password'])) setFormError(error.message)
    }
  })

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Choose a new password</CardTitle>
        <CardDescription>You'll be signed out on every device.</CardDescription>
      </CardHeader>
      <CardContent>
        <form noValidate onSubmit={onSubmit}>
          <FieldGroup>
            <FormErrorAlert title="Could not reset password" message={formError} />
            <FormField
              id="password"
              label="New password"
              type="password"
              autoComplete="new-password"
              description="8–72 characters with an uppercase letter, a lowercase letter and a digit."
              error={errors.password?.message}
              {...register('password')}
            />
            <FormField
              id="confirmPassword"
              label="Confirm new password"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
            <Field>
              <Button type="submit" disabled={isSubmitting || !token}>
                {isSubmitting ? 'Saving…' : 'Set new password'}
              </Button>
              <FieldDescription className="text-center">
                <Link to={PATHS.FORGOT_PASSWORD}>Request a new link</Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
