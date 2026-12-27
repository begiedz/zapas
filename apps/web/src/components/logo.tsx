import { APP_NAME } from '@zapas/shared';
import Image from 'next/image';

export function Logo() {
  return (
    <>
      <Image
        src="/icon.svg"
        alt=""
        width={32}
        height={32}
        className="size-8 shrink-0"
      />

      <span className="font-brand font-bold text-2xl italic">
        {APP_NAME.toLowerCase()}
      </span>
    </>
  );
}
