import { auth } from '@/libs/auth';
import { REPO_URL } from '@/utils/constants';
import Link from 'next/link';
import RouteMap from './components/RouteMap';
import SetupSteps from './components/SetupSteps';
import StackList from './components/StackList';

// The title, description and Open Graph tags are inherited from the root layout

export default async function IndexPage() {
  const session = await auth();

  return (
    <>
      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-14 sm:px-8 lg:py-24 lg:pr-16 xl:pl-[calc(max(0px,(100vw-1280px)/2)+2rem)]">
          <h1 className="mb-5 max-w-xl text-balance text-4xl leading-[1.08] tracking-tight sm:text-5xl sm:leading-none">
            Start your Next.js app with the setup already done
          </h1>
          <p className="mb-8 max-w-lg text-lg text-zinc-300">
            A minimal starter with TypeScript, Tailwind CSS, GitHub sign-in and
            SEO in place, and a folder structure that has room to grow.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`${REPO_URL}/generate`} className="primary-btn">
              Use this template
            </a>
            {session ? (
              <Link href="/profile" className="outline-btn">
                View your profile
              </Link>
            ) : (
              <Link href="/sign-in" className="outline-btn">
                Try the sign-in
              </Link>
            )}
          </div>
        </div>
        <div className="flex items-center bg-blue-400 px-1 py-12 sm:px-5 lg:py-16 lg:pl-9 xl:pr-[calc(max(0px,(100vw-1280px)/2)+1.25rem)]">
          <RouteMap />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <h2 className="mb-8">What you get</h2>
        <StackList />
      </section>

      <section className="bg-dark-soft">
        <div className="mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
          <h2 className="mb-8">Run it on your machine</h2>
          <SetupSteps />
        </div>
      </section>
    </>
  );
}
