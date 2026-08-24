import React from 'react';
import { LcsHeader } from './LcsHeader';
import { LcsFooter } from './LcsFooter';
import { LcsWhatsAppFloat } from './LcsWhatsAppFloat';

export function LcsLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <LcsHeader />
      <main className="flex-grow">
        {children}
      </main>
      <LcsFooter />
      <LcsWhatsAppFloat />
    </div>
  );
}
