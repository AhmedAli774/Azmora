import React from 'react';
import { Logo } from './Logo';
import { COMPANY_INFO } from '../data/siteContent';
import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    sectionId?: string
  ) => {
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer className="bg-[#090D0E] text-stone-300 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Agency Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, 'home')}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#2DD4BF] rounded-md"
              aria-label="Azmora Technologies Home"
            >
              <Logo variant="light" />
            </a>
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              Website development, iOS & Android mobile apps, technical SEO, and performance digital marketing from our Islamabad studio.
            </p>
            <p className="text-xs text-stone-400 leading-relaxed pt-1">
              {COMPANY_INFO.addressLine1}
              <br />
              {COMPANY_INFO.addressLine2}
            </p>
          </div>

          {/* Home Section Menu */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-stone-200 uppercase">
              Agency
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNav(e, 'home', 'services')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Web, Mobile & SEO Services
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => handleNav(e, 'home', 'work')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Selected Work
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleNav(e, 'home', 'process')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Delivery Process
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNav(e, 'home', 'about')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  About Islamabad Studio
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, 'contact')}
                  className="text-[#2DD4BF] hover:text-white font-medium transition-colors"
                >
                  Contact Us Page
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-stone-200 uppercase">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-stone-400 block text-xs">Phone / WhatsApp</span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-white font-medium hover:text-[#2DD4BF] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay} ({COMPANY_INFO.phoneRaw})
                </a>
              </li>
              <li>
                <span className="text-stone-400 block text-xs">Official Email</span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-white font-medium hover:text-[#2DD4BF] transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <span className="text-stone-400 block text-xs">Office Hours</span>
                <span className="text-stone-300">{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>{COMPANY_INFO.domain}</span>
            <span aria-hidden="true">·</span>
            <span>Islamabad, Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
