import { REPO_URL } from '@/utils/constants';
import Link from 'next/link';

const navLinkClasses =
  'inline-flex min-h-11 items-center rounded-sm px-3 text-zinc-200 transition-colors hover:bg-white/10 hover:text-white';

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-6 px-4 py-3 sm:px-8">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center text-lg font-bold text-blue-400 hover:text-blue-300"
      >
        Next.js Starter Template
      </Link>
      <nav aria-label="Main" className="-mx-3 flex">
        <Link href="/products" className={navLinkClasses}>
          Products
        </Link>
        <Link href="/profile" className={navLinkClasses}>
          Profile
        </Link>
        <a href={REPO_URL} className={navLinkClasses}>
          GitHub
        </a>
      </nav>
    </header>
  );
}
