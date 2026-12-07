'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isChat = pathname === '/chat';

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-sunset-500/20 selection:text-sunset-500">
      {/* Background ambient radial mesh */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-sunset-500/10 via-secondary/5 to-transparent blur-[120px] rounded-full" />
        <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-secondary/5 blur-[140px] rounded-full" />
        <div className="absolute top-[60%] -right-[10%] w-[500px] h-[500px] bg-accent/5 blur-[140px] rounded-full" />
      </div>

      <Header />
      <main className={`relative z-10 flex-1 pt-18 ${isChat ? '' : 'pb-12'}`}>
        {children}
      </main>
      {!isChat && <Footer />}
    </div>
  );
};

export default Layout;
