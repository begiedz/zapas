'use client';

import { useQuery } from '@tanstack/react-query';
import { AxiosError, isAxiosError } from 'axios';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { getHealth } from '@/lib/api/health';

export function ApiStatus() {
  const t = useTranslations('Api');
  const errors = useTranslations('Errors');
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
  });

  return (
    <Card className="w-fit max-w-full">
      <CardHeader className="@container-normal">
        <h1 className="font-bold text-2xl md:text-3xl">zapas</h1>
        <h2 className="font-bold text-1xl md:text-2xl">API</h2>
      </CardHeader>
      <CardContent>
        {data && <p>{t('status', { status: data.status })}</p>}
        {isPending && <p>{t('checking')}</p>}
        {isError && (
          <p>
            {t('error', {
              message:
                isAxiosError(error) && error.code === AxiosError.ERR_NETWORK
                  ? errors('networkError')
                  : error.message,
            })}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
