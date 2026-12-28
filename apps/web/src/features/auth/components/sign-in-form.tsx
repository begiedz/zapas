'use client';

import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { signInSchema } from '@zapas/shared';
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

// Logic is explained in sign-up-form component
export default function SignInForm({
  ...props
}: React.ComponentProps<typeof Card>) {
  const t = useTranslations('Auth');
  const tErrors = useTranslations('Errors');
  const router = useRouter();

  const form = useForm({
    resolver: standardSchemaResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (values) => {
    const { email, password } = values;

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        form.setError('root.server', {
          message: t('signIn.error'),
        });

        return;
      }

      router.replace('/app');
    } catch {
      form.setError('root.server', {
        message: tErrors('networkError'),
      });
    }
  });

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>{t('signIn.title')}</CardTitle>
        <CardDescription>{t('signIn.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} noValidate>
          <FieldGroup>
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
                autoComplete="current-password"
                {...form.register('password')}
              />

              {errors.password && (
                <FieldError>{t('validation.passwordRequired')}</FieldError>
              )}
            </Field>
            <FieldGroup>
              <Field>
                {errors.root?.server && (
                  <FieldError>{errors.root.server.message}</FieldError>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {t('signIn.title')}
                </Button>
                {/* TODO:
                <Button variant="outline" type="button">
                  Sign in with Google
                </Button>
                */}
                <FieldDescription className="px-6 text-center">
                  {t('signIn.noAccount')}{' '}
                  <Link href="/auth/sign-up">{t('signUp.title')}</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
