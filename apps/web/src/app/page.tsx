'use client';

import { useQuery } from '@tanstack/react-query';
import { getHealth } from '@/api/health';

export default function Home() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
  });

  return (
    <main>
      <h1>zapas</h1>

      {isPending && <p>Checking API status...</p>}
      {isError && <p>API error: {error.message}</p>}
      {data && <p>API status: {data.status}</p>}
    </main>
  );
}
