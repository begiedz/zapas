'use cache';

export default async function Home() {
  const apiUrl = process.env.API_URL ?? 'http://localhost:3001';
  const res = await fetch(`${apiUrl}/api/health`);
  const data = await res.json();

  return (
    <main>
      <p>{data.status}</p>
    </main>
  );
}
