import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPage: string;
  compareCount: number;
  onNavigate: (path: string, options?: { hash?: string }) => void;
}

export function Header({ currentPage, compareCount, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (path: string, hash?: string) => {
    setMobileOpen(false);
    onNavigate(path, { hash });
  };

  return (
    <header className="md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="font-display text-xl font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] rounded-sm"
        >
          PakSpecs
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]">
          <a
            href="/phones"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/phones');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentPage === 'catalog' || currentPage === 'phone'
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Phones
          </a>
          <a
            href="/#brands"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'brands');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentPage === 'brand'
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Brands
          </a>
          <a
            href="/compare"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/compare');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              currentPage === 'compare'
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Compare
          </a>
          <a
            href="/#market-guide"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'market-guide');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#0F172A] transition-colors duration-150"
          >
            PTA Guide
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/compare')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#047857]"
          >
            {compareCount > 0 ? `Compare (${compareCount})` : 'Compare Phones'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-1">
          <a
            href="/phones"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/phones');
            }}
            className="block px-3 py-3 text-base font-medium text-[#0F172A] rounded-lg hover:bg-[#F1F5F9]"
          >
            Phones
          </a>
          <a
            href="/#brands"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'brands');
            }}
            className="block px-3 py-3 text-base font-medium text-[#0F172A] rounded-lg hover:bg-[#F1F5F9]"
          >
            Brands
          </a>
          <a
            href="/compare"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/compare');
            }}
            className="block px-3 py-3 text-base font-medium text-[#0F172A] rounded-lg hover:bg-[#F1F5F9]"
          >
            Compare {compareCount > 0 ? `(${compareCount})` : ''}
          </a>
          <a
            href="/#market-guide"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'market-guide');
            }}
            className="block px-3 py-3 text-base font-medium text-[#0F172A] rounded-lg hover:bg-[#F1F5F9]"
          >
            PTA Guide
          </a>
        </div>
      )}
    </header>
  );
}
