'use client';

import { useQuery } from '@tanstack/react-query';
import { getHealth } from '@/api/health';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function Home() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
  });

  return (
    <main>
      <Card className="w-fit max-w-full">
        <CardHeader className="[container-type:normal]">
          <h1 className="font-bold text-2xl lg:text-3xl">zapas</h1>
          <h2 className="font-bold text-1xl lg:text-2xl">API</h2>
        </CardHeader>
        <CardContent>
          {data && <p>Status: {data.status}</p>}
          {isPending && <p>Checking API status...</p>}
          {isError && <p>API error: {error.message}</p>}
        </CardContent>
      </Card>
    </main>
  );
}
