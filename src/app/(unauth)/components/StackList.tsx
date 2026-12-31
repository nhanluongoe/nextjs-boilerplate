import packageJson from '../../../../package.json';

interface StackItem {
  name: string;
  description: string;
  version?: string;
}

interface StackGroup {
  title: string;
  items: StackItem[];
}

const { dependencies, devDependencies } = packageJson;

// '^16.3.0' -> '16', '^5.0.0-beta.32' -> '5 beta'
const formatVersion = (range: string) => {
  const major = range.match(/\d+/)?.[0] ?? range;
  return range.includes('beta') ? `${major} beta` : major;
};

const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Build the app',
    items: [
      {
        name: 'Next.js',
        version: dependencies.next,
        description: 'App Router, with Turbopack in development',
      },
      {
        name: 'React',
        version: dependencies.react,
        description: 'Server components and server actions',
      },
      {
        name: 'Tailwind CSS',
        version: devDependencies.tailwindcss,
        description: 'Utility classes, merged safely with cn()',
      },
      {
        name: 'Auth.js',
        version: dependencies['next-auth'],
        description: 'GitHub sign-in and a protected route group',
      },
    ],
  },
  {
    title: 'Keep it clean',
    items: [
      {
        name: 'TypeScript',
        version: devDependencies.typescript,
        description: 'Strict mode and the @/ import alias',
      },
      {
        name: 'ESLint',
        version: devDependencies.eslint,
        description: 'Flat config with the Next.js rules',
      },
      {
        name: 'Prettier',
        version: devDependencies.prettier,
        description: 'One code format for the whole team',
      },
    ],
  },
  {
    title: 'Ship it',
    items: [
      {
        name: 'Husky',
        version: devDependencies.husky,
        description: 'Runs lint and type checks before each commit',
      },
      {
        name: 'Commitlint',
        version: devDependencies['@commitlint/cli'],
        description: 'Enforces conventional commit messages',
      },
      {
        name: 'SEO',
        description: 'Metadata, Open Graph, sitemap and robots',
      },
    ],
  },
];

export default function StackList() {
  return (
    <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
      {STACK_GROUPS.map(({ title, items }) => (
        <div key={title}>
          <h3 className="mb-2 text-xl text-blue-400">{title}</h3>
          <dl>
            {items.map(({ name, version, description }) => (
              <div key={name} className="border-t border-white/15 py-4">
                <dt className="flex items-baseline justify-between gap-4 font-semibold">
                  {name}
                  {version ? (
                    <span className="font-normal tabular-nums text-zinc-300">
                      {formatVersion(version)}
                    </span>
                  ) : null}
                </dt>
                <dd className="text-zinc-300">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
