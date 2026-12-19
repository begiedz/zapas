import Image from 'next/image';

export default async function Home() {
  'use cache';
  const res = await fetch('http://localhost:3001/api');
  const data = await res.text();

  return (
    <main className="flex flex-col flex-1 justify-between items-center sm:items-start bg-white dark:bg-black px-16 py-32 w-full max-w-3xl">
      <p>{data}</p>
    </main>
  );
}
