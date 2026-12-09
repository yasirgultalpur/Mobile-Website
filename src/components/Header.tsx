import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  currentPage: string;
  compareCount: number;
  onNavigate: (path: string, options?: { hash?: string }) => void;
}

export function Header({ currentPage, compareCount, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [mobileOpen]);

  const handleLink = (path: string, hash?: string) => {
    setMobileOpen(false);
    onNavigate(path, { hash });
  };

  const isPhonesActive = currentPage === 'catalog' || currentPage === 'phone';
  const isBrandsActive = currentPage === 'brand';
  const isGuidesActive = currentPage === 'guide';
  const isCompareActive = currentPage === 'compare';

  return (
    <header
      ref={headerRef}
      className="md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]"
    >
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
          DialSpecs
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
          <a
            href="/phones"
            aria-current={isPhonesActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/phones');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isPhonesActive
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Phones
          </a>
          <a
            href="/#brands"
            aria-current={isBrandsActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'brands');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isBrandsActive
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Brands
          </a>
          <a
            href="/#guides"
            aria-current={isGuidesActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'guides');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isGuidesActive
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Guides
          </a>
          <a
            href="/compare"
            aria-current={isCompareActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/compare');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isCompareActive
                ? 'border-[#047857] text-[#0F172A]'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            Compare
          </a>
          <a
            href="/pta-vs-non-pta"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/pta-vs-non-pta');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#0F172A] transition-colors duration-150"
          >
            PTA Guide
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('/compare')}
            className="inline-flex items-center justify-center px-3 sm:px-4 min-h-[44px] text-xs sm:text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#047857]"
          >
            {compareCount > 0 ? `Compare (${compareCount})` : 'Compare'}
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 space-y-1 shadow-md"
        >
          <a
            href="/phones"
            aria-current={isPhonesActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/phones');
            }}
            className={`flex items-center min-h-[44px] px-3 text-base font-medium rounded-lg transition-colors ${
              isPhonesActive
                ? 'bg-[#047857]/10 text-[#047857] font-semibold'
                : 'text-[#0F172A] hover:bg-[#F1F5F9]'
            }`}
          >
            Phones
          </a>
          <a
            href="/#brands"
            aria-current={isBrandsActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'brands');
            }}
            className={`flex items-center min-h-[44px] px-3 text-base font-medium rounded-lg transition-colors ${
              isBrandsActive
                ? 'bg-[#047857]/10 text-[#047857] font-semibold'
                : 'text-[#0F172A] hover:bg-[#F1F5F9]'
            }`}
          >
            Brands
          </a>
          <a
            href="/#guides"
            aria-current={isGuidesActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/', 'guides');
            }}
            className={`flex items-center min-h-[44px] px-3 text-base font-medium rounded-lg transition-colors ${
              isGuidesActive
                ? 'bg-[#047857]/10 text-[#047857] font-semibold'
                : 'text-[#0F172A] hover:bg-[#F1F5F9]'
            }`}
          >
            Guides &amp; Best Phones
          </a>
          <a
            href="/compare"
            aria-current={isCompareActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/compare');
            }}
            className={`flex items-center min-h-[44px] px-3 text-base font-medium rounded-lg transition-colors ${
              isCompareActive
                ? 'bg-[#047857]/10 text-[#047857] font-semibold'
                : 'text-[#0F172A] hover:bg-[#F1F5F9]'
            }`}
          >
            Compare {compareCount > 0 ? `(${compareCount})` : ''}
          </a>
          <a
            href="/pta-vs-non-pta"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/pta-vs-non-pta');
            }}
            className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#0F172A] rounded-lg hover:bg-[#F1F5F9] transition-colors"
          >
            PTA vs Non-PTA Guide
          </a>
        </nav>
      )}
    </header>
  );
}
