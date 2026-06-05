'use client';
import './globals.css';
import { ReactNode } from 'react';
import Nav from '@/components/Nav';
import Chatbot from '@/components/Chatbot';
import ThemeToggle from '@/components/ThemeToggle';

export default function RootLayout({
  children,
  newAchievements,
  pastAchievements,
  modal,
}: {
  children: ReactNode;
  newAchievements: ReactNode;
  pastAchievements: ReactNode;
  modal: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />

        <div className="flex min-h-screen">

          {/* Left Sidebar Area */}
          <div className="w-72 bg-gray-900 text-white p-4 space-y-6">
            {newAchievements}
            {pastAchievements}
          </div>

          {/* Main Content */}
          <main className="flex-1 p-8">
            {children}
          </main>

        </div>

        <Chatbot />
        {modal}
      </body>
    </html>
  );
}
