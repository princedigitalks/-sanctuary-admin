'use client';

import React from 'react';
import { Sidebar } from './sidebar';

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 lg:ml-72 min-h-screen bg-background transition-all">
        {children}
      </main>
    </div>
  );
}
