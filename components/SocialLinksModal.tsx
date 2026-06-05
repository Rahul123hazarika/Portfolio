'use client';
import { useState } from 'react';
interface SocialLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
}
export default function SocialLinksModal(
  {
    isOpen,
    onClose,
    isLoading
  }: SocialLinksModalProps) {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Rahul123hazarika",
      icon: "icon/github.png"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rahul-hazarika-101586230/",
      icon: 'icon/linkedin.png'
    },
    {
      name: "email",
      url: "rahul_hazarika@thbs.com",
      icon: "icon/email.png"
    }
  ];
  if (!isOpen) {
    return null;
  }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg p-6 sm:p-8 max-w-md w-full shadow-lg border border-border">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="text-foreground/80 text-sm sm:text-base">Loading...</p>
          </div>
        ) : (
          <>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
              Connect With Me
            </h2>
            <div className="space-y-2 sm:space-y-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 sm:p-4 rounded-lg bg-secondary hover:bg-accent transition-colors active:scale-95 sm:active:scale-100"
                >
                  <span className="text-xl sm:text-2xl flex-shrink-0">{link.icon}</span>
                  <span className="text-sm sm:text-base text-foreground font-medium">
                    {link.name}
                  </span>
                </a>
              ))}
            </div>
            <button
              onClick={onClose}
              className="mt-4 sm:mt-6 w-full bg-secondary text-foreground py-2 sm:py-2.5 rounded-lg hover:bg-accent transition-colors text-sm sm:text-base font-medium active:scale-95"
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}
