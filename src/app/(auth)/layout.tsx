import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { auth } from '@/libs/auth';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
  title: 'Auth module',
  description: 'Description of the auth module',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    // ... add more open graph meta tags
  },
};

export default async function AuthLayout({
  children,
}: {
  children: Readonly<React.ReactNode>;
}) {
  const session = await auth();
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-16 text-center sm:px-8">
        {session ? (
          children
        ) : (
          <div>
            <h1>Not authenticated</h1>
            <p className="mb-6 text-zinc-300">
              This page is protected. Sign in to see your profile.
            </p>
            <Link className="primary-btn" href="/sign-in">
              Sign in
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
