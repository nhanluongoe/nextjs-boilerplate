import CodeBlock from '@/components/ui/CodeBlock';
import { REPO_URL } from '@/utils/constants';
import type { ReactNode } from 'react';

interface SetupStep {
  title: string;
  description: ReactNode;
  code: string;
  copyLabel: string;
}

const SETUP_STEPS: SetupStep[] = [
  {
    title: 'Clone and install',
    description:
      'You need Node.js 22.22.1 or newer. Swap project-name for the name of your app.',
    code: `git clone --depth=1 ${REPO_URL}.git project-name\ncd project-name\nnpm install`,
    copyLabel: 'Copy the clone and install commands',
  },
  {
    title: 'Add your GitHub keys',
    description: (
      <>
        Create a{' '}
        <a
          href="https://authjs.dev/guides/configuring-github"
          className="link underline underline-offset-4"
        >
          GitHub OAuth app
        </a>
        , then put its keys in .env.local.
      </>
    ),
    code: 'AUTH_SECRET=yourAuthSecret\nAUTH_GITHUB_ID=yourGithubClientId\nAUTH_GITHUB_SECRET=yourGithubClientSecret',
    copyLabel: 'Copy the environment variables',
  },
  {
    title: 'Start developing',
    description: 'Your app is now running at http://localhost:3000.',
    code: 'npm run dev',
    copyLabel: 'Copy the dev command',
  },
];

export default function SetupSteps() {
  return (
    <ol className="space-y-8">
      {SETUP_STEPS.map(({ title, description, code, copyLabel }, index) => (
        <li
          key={title}
          className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12"
        >
          <div>
            <h3 className="mb-1 text-xl">
              {index + 1}. {title}
            </h3>
            <p className="text-zinc-300">{description}</p>
          </div>
          <CodeBlock code={code} copyLabel={copyLabel} />
        </li>
      ))}
    </ol>
  );
}
