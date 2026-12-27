'use client';

import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { MIN_PASSWORD_LENGTH, registerSchema } from '@zapas/shared';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { authClient } from '@/features/auth/api/auth-client';
import { Link, useRouter } from '@/i18n/navigation';

export default function SignupForm({
  ...props
}: React.ComponentProps<typeof Card>) {
  const t = useTranslations('Auth');
  const tErrors = useTranslations('Errors');
  const router = useRouter();

  // Extend the shared registration schema with a form-only field
  // https://zod.dev/api#extend
  const signUpFormSchema = registerSchema
    .extend({
      confirmPassword: registerSchema.shape.password,
    })
    // Ensure both passwords match
    // https://zod.dev/api#refine
    .refine(({ password, confirmPassword }) => password === confirmPassword, {
      path: ['confirmPassword'],
      message: 'passwordMismatch',
    });

  const form = useForm({
    resolver: standardSchemaResolver(signUpFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (values) => {
    const { name, email, password } = values;

    try {
      // Better Auth returns object that contains data and error
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      // Handle an unsuccessful registration. If there is no error -> redirect to /app
      if (error) {
        // https://react-hook-form.com/docs/useform/seterror
        form.setError('root.server', {
          message: t('signUp.error'),
        });

        // Without this user would be redirected to /app even if sign up would end up with error
        return;
      }

      // replace - back button leads to HomePage instead of Sign Up again
      router.replace('/app');
    } catch {
      // Handle unexpected request failures
      form.setError('root.server', {
        message: tErrors('networkError'),
      });
    }
  });

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>{t('signUp.title')}</CardTitle>
        <CardDescription>{t('signUp.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {/*
            noValidate = disables default browser validation,
            it's handled by React Hook Form
        */}
        <form onSubmit={onSubmit} noValidate>
          <FieldGroup>
            {/* !! == boolean cast. eg. !!undefined == false */}
            <Field invalid={!!errors.name}>
              <FieldLabel htmlFor="name">{t('fields.name')}</FieldLabel>

              {/*
                  autoComplete informs browsers and password managers
                  what type of data the input expects

                  ... operator passes all properties to the Input component
                  https://react-hook-form.com/docs/useform/register
              */}
              <Input id="name" autoComplete="name" {...form.register('name')} />

              {/* https://react.dev/learn/conditional-rendering#logical-and-operator- */}
              {errors.name && (
                <FieldError>{t('validation.nameRequired')}</FieldError>
              )}
            </Field>
            <Field invalid={!!errors.email}>
              <FieldLabel htmlFor="email">{t('fields.email')}</FieldLabel>

              <Input
                id="email"
                type="email"
                autoComplete="email"
                {...form.register('email')}
              />

              {errors.email && (
                <FieldError>{t('validation.invalidEmail')}</FieldError>
              )}
            </Field>
            <Field invalid={!!errors.password}>
              <FieldLabel htmlFor="password">{t('fields.password')}</FieldLabel>

              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                {...form.register('password')}
              />

              {errors.password ? (
                <FieldError>
                  {t('validation.passwordMinLength', {
                    min: MIN_PASSWORD_LENGTH,
                  })}
                </FieldError>
              ) : (
                <FieldDescription>
                  {t('signUp.passwordHint', {
                    min: MIN_PASSWORD_LENGTH,
                  })}
                </FieldDescription>
              )}
            </Field>
            <Field invalid={!!errors.confirmPassword}>
              <FieldLabel htmlFor="confirm-password">
                {t('fields.confirmPassword')}
              </FieldLabel>

              <Input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                {...form.register('confirmPassword')}
              />

              {errors.confirmPassword && (
                <FieldError>
                  {errors.confirmPassword.type === 'passwordMismatch'
                    ? t('validation.passwordMismatch')
                    : t('validation.passwordMinLength', {
                        min: MIN_PASSWORD_LENGTH,
                      })}
                </FieldError>
              )}
            </Field>
            <FieldGroup>
              <Field>
                {errors.root?.server && (
                  <FieldError>{errors.root.server.message}</FieldError>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {t('signUp.title')}
                </Button>
                {/* TODO:
                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                */}
                <FieldDescription className="px-6 text-center">
                  {t('signUp.hasAccount')}{' '}
                  <Link href="/auth/sign-in">{t('signIn.title')}</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
