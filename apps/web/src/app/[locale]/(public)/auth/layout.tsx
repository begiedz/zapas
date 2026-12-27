import type { PropsWithChildren } from 'react';

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-1 justify-center items-center p-6">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}
