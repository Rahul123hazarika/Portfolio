"use client";

import Link from "next/link";
import Image from "next/image";   // 👈 1. Import Image
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    try {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
      // ignore
    }
  }

  function handleNavClick(e: React.MouseEvent<HTMLElement>) {
    const target = e.target as HTMLElement;
    // Don't toggle when clicking links or buttons
    if (target.closest("a") || target.closest("button")) return;
    toggleTheme();
  }

  function handleNavKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    const key = e.key;
    if (key === "Enter" || key === " " || key === "Spacebar") {
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button")) return;
      e.preventDefault();
      toggleTheme();
    }
  }

  return (
    <header className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50 transition-all duration-300 animate-fade-in-down">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setOpen((s) => !s)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-foreground bg-secondary hover:bg-accent transition-colors"
            >
              {/* simple hamburger icon */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>

            <nav
              onClick={handleNavClick}
              onKeyDown={handleNavKeyDown}
              tabIndex={0}
              role="button"
              aria-label="Toggle theme (click header or press Enter/Space)"
              title="Click the header (not links) to toggle theme"
              className="hidden md:flex items-center gap-8 select-none cursor-pointer"
            >
              <Link href="/" className="text-lg md:text-base text-foreground/80 hover:text-primary transition-all relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="/about" className="text-lg md:text-base text-foreground/80 hover:text-primary transition-all relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="/projects" className="text-lg md:text-base text-foreground/80 hover:text-primary transition-all relative group">
                Projects
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="/contact" className="text-lg md:text-base text-foreground/80 hover:text-primary transition-all relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="/freelancing" className="text-lg md:text-base text-foreground/80 hover:text-primary transition-all relative group">
                Freelancing
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            </nav>
          </div>

          {/* Right side: profile photo + theme toggle */}
          <div className="flex items-center gap-4">
            <Link href="/profile" className="relative w-10 h-10 rounded-full overflow-hidden border border-border hover:opacity-80 transition-opacity">
              
              <Image
                src="/Media.jpg"
                alt="Profile"
                fill
                className="object-cover"
                sizes="40px"
              />
            </Link>

            <div className="hidden md:block">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu — large stacked items when open */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}
        aria-hidden={!open}
      >
        <div className="px-4 pt-4 pb-6 space-y-3 bg-background border-t border-border">
          <Link href="/" className="block text-2xl font-semibold text-foreground hover:text-primary transition-colors">Home</Link>
          <Link href="/about" className="block text-2xl font-semibold text-foreground hover:text-primary transition-colors">About</Link>
          <Link href="/projects" className="block text-2xl font-semibold text-foreground hover:text-primary transition-colors">Projects</Link>
          <Link href="/freelancing" className="block text-2xl font-semibold text-foreground hover:text-primary transition-colors">Freelancing</Link>
          <Link href="/contact" className="block text-2xl font-semibold text-foreground hover:text-primary transition-colors">Contact</Link>
          <div className="pt-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}