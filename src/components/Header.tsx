import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export type PageRoute = 'home' | 'contact';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    sectionId?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0F766E] rounded-md"
          aria-label="Azmora Technologies Home"
        >
          <Logo variant="dark" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#services"
            onClick={(e) => handleLinkClick(e, 'home', 'services')}
            className="hover:text-[#0F171A] hover:underline underline-offset-4 decoration-[#0F766E] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#work"
            onClick={(e) => handleLinkClick(e, 'home', 'work')}
            className="hover:text-[#0F171A] hover:underline underline-offset-4 decoration-[#0F766E] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Work
          </a>
          <a
            href="#process"
            onClick={(e) => handleLinkClick(e, 'home', 'process')}
            className="hover:text-[#0F171A] hover:underline underline-offset-4 decoration-[#0F766E] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            Process
          </a>
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, 'home', 'about')}
            className="hover:text-[#0F171A] hover:underline underline-offset-4 decoration-[#0F766E] decoration-2 transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`transition-colors whitespace-nowrap shrink-0 underline-offset-4 decoration-2 ${
              currentPage === 'contact'
                ? 'text-[#0F766E] font-semibold underline decoration-[#0F766E]'
                : 'hover:text-[#0F171A] hover:underline decoration-[#0F766E]'
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Primary action (desktop) & mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-200 text-stone-700 hover:text-[#0F171A] hover:bg-stone-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1 shadow-lg"
        >
          <a
            href="#services"
            onClick={(e) => handleLinkClick(e, 'home', 'services')}
            className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-stone-700 hover:bg-stone-50 hover:text-[#0F171A]"
          >
            Services
          </a>
          <a
            href="#work"
            onClick={(e) => handleLinkClick(e, 'home', 'work')}
            className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-stone-700 hover:bg-stone-50 hover:text-[#0F171A]"
          >
            Selected Work
          </a>
          <a
            href="#process"
            onClick={(e) => handleLinkClick(e, 'home', 'process')}
            className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-stone-700 hover:bg-stone-50 hover:text-[#0F171A]"
          >
            How We Work
          </a>
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, 'home', 'about')}
            className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-stone-700 hover:bg-stone-50 hover:text-[#0F171A]"
          >
            About Agency
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium ${
              currentPage === 'contact'
                ? 'bg-teal-50 text-[#0F766E] font-semibold'
                : 'text-stone-700 hover:bg-stone-50 hover:text-[#0F171A]'
            }`}
          >
            Contact Us
          </a>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
