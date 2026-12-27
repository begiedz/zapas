import { APP_NAME } from '@zapas/shared';

export function Footer() {
  return (
    <footer className="p-4 border-t text-muted-foreground text-sm text-center">
      © {APP_NAME}
    </footer>
  );
}
