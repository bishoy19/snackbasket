import type { ReactNode } from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Footer } from '@/components/layout/Footer';
import { FooterCallout } from '@/components/layout/FooterCallout';
import { Header } from '@/components/layout/Header';
import { ModeBanner } from '@/components/layout/ModeBanner';
import { ToastRegion } from '@/components/ui/ToastRegion';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="fixed -top-[60px] left-[10px] z-[100] bg-white p-3 focus:top-[10px]"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <ModeBanner />
      <main id="main">{children}</main>
      <FooterCallout />
      <Footer />
      <ToastRegion />
    </>
  );
}
