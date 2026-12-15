import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DialSpecsLogo } from './DialSpecsLogo';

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
      className="md:sticky md:top-0 z-40 [background:var(--ds-header-bg)] backdrop-blur-md border-b border-[var(--ds-header-border)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Brand Logo (full wordmark on sm+, compact lockup on mobile) */}
        <a
          href="/"
          aria-label="DialSpecs – Explore Technology. Home"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="inline-flex items-center min-h-[44px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-header-active)] rounded-md"
        >
          <span className="hidden sm:inline-flex">
            <DialSpecsLogo variant="full" tone="dark" />
          </span>
          <span className="inline-flex sm:hidden">
            <DialSpecsLogo variant="compact" tone="dark" />
          </span>
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ds-header-muted)]">
          <a
            href="/phones"
            aria-current={isPhonesActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLink('/phones');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
              isPhonesActive
                ? 'border-[var(--ds-header-active)] text-[var(--ds-header-text)]'
                : 'border-transparent hover:text-[var(--ds-header-text)]'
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
                ? 'border-[var(--ds-header-active)] text-[var(--ds-header-text)]'
                : 'border-transparent hover:text-[var(--ds-header-text)]'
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
                ? 'border-[var(--ds-header-active)] text-[var(--ds-header-text)]'
                : 'border-transparent hover:text-[var(--ds-header-text)]'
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
                ? 'border-[var(--ds-header-active)] text-[var(--ds-header-text)]'
                : 'border-transparent hover:text-[var(--ds-header-text)]'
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
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[var(--ds-header-text)] transition-colors duration-150"
          >
            PTA Guide
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="/compare"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                handleLink('/compare');
              }
            }}
            className="inline-flex items-center justify-center px-3 sm:px-4 min-h-[44px] text-xs sm:text-sm font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--ds-accent)]"
          >
            {compareCount > 0 ? `Compare (${compareCount})` : 'Compare'}
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#15254D] bg-[#EBF2FF]/95 hover:bg-white border border-[#C7D6F4] transition-colors cursor-pointer shadow-xs"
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
          className="md:hidden border-t border-[var(--ds-header-border)] bg-[var(--ds-mobile-drawer-bg)] px-4 py-3 space-y-1 shadow-md"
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
                ? 'bg-[var(--ds-accent)]/15 text-[var(--ds-header-active)] font-semibold'
                : 'text-[var(--ds-header-text)] hover:bg-white/10'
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
                ? 'bg-[var(--ds-accent)]/15 text-[var(--ds-header-active)] font-semibold'
                : 'text-[var(--ds-header-text)] hover:bg-white/10'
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
                ? 'bg-[var(--ds-accent)]/15 text-[var(--ds-header-active)] font-semibold'
                : 'text-[var(--ds-header-text)] hover:bg-white/10'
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
                ? 'bg-[var(--ds-accent)]/15 text-[var(--ds-header-active)] font-semibold'
                : 'text-[var(--ds-header-text)] hover:bg-white/10'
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
            className="flex items-center min-h-[44px] px-3 text-base font-medium text-[var(--ds-header-text)] rounded-lg hover:bg-white/10 transition-colors"
          >
            PTA vs Non-PTA Guide
          </a>
        </nav>
      )}
    </header>
  );
}
