import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { ReactNode } from 'react';

export default function UnauthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
