'use client';

import ResumeButton from "@/components/ResumeButton";
import SocialLinksModal from "@/components/SocialLinksModal";
import { useState } from "react";


export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleConnectClick = async () => {
    setIsModalOpen(true);
    setIsLoading(true);
    // Simulate loading time for 2 seconds
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };
  return (
    <main className="min-h-screen">
      <div className="p-6 sm:p-8 md:p-10 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">About Me</h1>
        <p className="mt-4 text-lg sm:text-xl md:text-2xl text-foreground/80 leading-relaxed">
          I am a student passionate about web development and data-driven projects.
        </p>

      </div>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 px-6 sm:px-8">
        <ResumeButton />
        <button
          onClick={handleConnectClick}
          className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover-lift hover-glow shadow-lg hover:shadow-2xl transition-all"
        >
          Connect With Me
        </button>



        <SocialLinksModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          isLoading={isLoading}
        />


      </div>
    </main>

  );
}
