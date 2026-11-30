import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router'
import { FormField } from '@/components/common/FormField'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup } from '@/components/ui/field'
import { PATHS } from '@/constants/paths'
import { authApi } from '@/features/auth/api/auth.api'
import { FormErrorAlert } from '@/features/auth/components/FormErrorAlert'
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from '@/features/auth/types/auth.schemas'
import { toApiError } from '@/lib/apiError'

/** Asks for an email and sends a reset link. Same message whether or not the account exists. */
export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = handleSubmit(async ({ email }) => {
    setFormError(null)
    try {
      await authApi.forgotPassword(email)
      setSentTo(email)
    } catch (err) {
      setFormError(toApiError(err).message)
    }
  })

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Forgot password</CardTitle>
        <CardDescription>
          {sentTo
            ? `If an account exists for ${sentTo}, we've emailed a link to reset the password. It expires in 30 minutes.`
            : "Enter your email and we'll send you a link to choose a new password."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sentTo ? (
          <FieldDescription className="text-center">
            <Link to={PATHS.LOGIN}>Back to log in</Link>
          </FieldDescription>
        ) : (
          <form noValidate onSubmit={onSubmit}>
            <FieldGroup>
              <FormErrorAlert title="Could not send the link" message={formError} />
              <FormField
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <Field>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending…' : 'Send reset link'}
                </Button>
                <FieldDescription className="text-center">
                  <Link to={PATHS.LOGIN}>Back to log in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
