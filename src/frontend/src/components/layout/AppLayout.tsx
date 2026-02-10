import { ReactNode } from 'react';
import HeaderBar from '../navigation/HeaderBar';
import BottomTabs from '../navigation/BottomTabs';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <HeaderBar />
      <main className="flex-1 pb-20 md:pb-6">
        <div className="container mx-auto max-w-7xl px-4 py-6">
          {children}
        </div>
      </main>
      <BottomTabs />
    </div>
  );
}
