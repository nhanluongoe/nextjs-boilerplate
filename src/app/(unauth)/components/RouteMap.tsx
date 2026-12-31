import Link from 'next/link';

interface RouteFile {
  file: string;
  path: string;
  // Route handlers and metadata files are not pages, so they skip client-side navigation
  isPage: boolean;
}

interface RouteFolder {
  folder: string;
  note: string;
  files: RouteFile[];
}

const ROUTE_FOLDERS: RouteFolder[] = [
  {
    folder: '(unauth)',
    note: 'Open to everyone',
    files: [
      { file: 'page.tsx', path: '/', isPage: true },
      { file: 'products/page.tsx', path: '/products', isPage: true },
      { file: 'sign-in/page.tsx', path: '/sign-in', isPage: true },
    ],
  },
  {
    folder: '(auth)',
    note: 'Needs a session',
    files: [{ file: 'profile/page.tsx', path: '/profile', isPage: true }],
  },
  {
    folder: 'SEO files',
    note: 'Generated for crawlers',
    files: [
      { file: 'robots.ts', path: '/robots.txt', isPage: false },
      { file: 'sitemap.ts', path: '/sitemap.xml', isPage: false },
    ],
  },
];

const rowClasses =
  'group flex min-h-11 items-center justify-between gap-4 rounded-sm px-3 font-mono text-sm transition-colors hover:bg-dark-deep hover:text-white focus-visible:outline-dark-deep';

function RouteRow({ file, path, isPage }: RouteFile) {
  const content = (
    <>
      <span className="min-w-0 truncate">{file}</span>
      <span className="shrink-0 font-semibold underline decoration-dark-deep/40 underline-offset-4 group-hover:decoration-white">
        {path}
      </span>
    </>
  );

  return isPage ? (
    <Link href={path} className={rowClasses}>
      {content}
    </Link>
  ) : (
    <a href={path} className={rowClasses}>
      {content}
    </a>
  );
}

export default function RouteMap() {
  return (
    <nav aria-label="Demo routes" className="w-full text-dark-deep">
      <div className="mb-6 px-3">
        <h2 className="mb-1 text-2xl">Every file here is a live route</h2>
        <p>
          From <code className="font-mono text-sm">src/app</code>. Pick one to
          open it.
        </p>
      </div>
      <ul className="space-y-5">
        {ROUTE_FOLDERS.map(({ folder, note, files }) => (
          <li key={folder}>
            <div className="flex items-baseline justify-between gap-4 border-b border-dark-deep/30 px-3 pb-2">
              <span className="font-semibold">{folder}</span>
              <span className="text-sm">{note}</span>
            </div>
            <ul className="pt-1">
              {files.map((route) => (
                <li key={route.path}>
                  <RouteRow {...route} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
