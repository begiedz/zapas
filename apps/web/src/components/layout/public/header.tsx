import { Logo } from '@/components/logo';
import { Link } from '@/i18n/navigation';

export function Header() {
  return (
    <header className="border-b">
      <div className="flex justify-between items-center mx-auto px-4 max-w-7xl h-16">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
        </Link>
      </div>
    </header>
  );
}
