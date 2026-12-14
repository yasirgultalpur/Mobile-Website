import { BRANDS } from '../data/brands';
import { buildCanonicalComparePath } from '../utils/seo';

interface FooterProps {
  onNavigate: (path: string, options?: { hash?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const featuredFooterBrands = BRANDS.slice(0, 12);
  const featuredGuides = [
    { label: 'Best Battery Phones', href: '/best-battery-phones' },
    { label: 'Best Camera Phones', href: '/best-camera-phones' },
    { label: 'Best Gaming Phones', href: '/best-gaming-phones' },
    { label: 'Phones Under Rs. 50,000', href: '/phones-under-50000' },
    { label: 'Phones Under Rs. 100,000', href: '/phones-under-100000' },
    { label: 'Best PTA Approved Phones', href: '/best-pta-approved-phones' },
    { label: 'Best Non-PTA Phones', href: '/best-non-pta-phones' },
    { label: 'PTA vs Non-PTA Guide', href: '/pta-vs-non-pta' },
  ];

  return (
    <footer className="bg-[var(--ds-footer-bg)] border-t border-[var(--ds-footer-border)] mt-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-lg font-bold text-[var(--ds-footer-text)] inline-flex items-center min-h-[44px]"
            >
              DialSpecs
            </a>
            <p className="mt-1 text-xs font-semibold text-[var(--ds-hero-kicker)]">
              Explore Technology.
            </p>
            <p className="mt-2.5 text-sm text-[var(--ds-footer-muted)] leading-relaxed">
              Independent smartphone specification index and Pakistani market pricing reference (PKR) across leading mobile brands.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--ds-footer-text)] mb-3">Popular Brands</h4>
            <ul className="grid grid-cols-2 gap-y-0.5 gap-x-4 text-sm text-[var(--ds-footer-muted)]">
              {featuredFooterBrands.map((brand) => (
                <li key={brand.slug}>
                  <a
                    href={`/brand/${brand.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/brand/${brand.slug}`);
                    }}
                    className="inline-flex items-center min-h-[44px] py-1 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                  >
                    {brand.name}
                  </a>
                </li>
              ))}
              <li className="col-span-2">
                <a
                  href="/phones"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/phones');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 text-xs font-medium text-[var(--ds-hero-kicker)] hover:underline"
                >
                  Browse all Pakistani market brands →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--ds-footer-text)] mb-3">Buying Guides</h4>
            <ul className="space-y-0.5 text-sm text-[var(--ds-footer-muted)]">
              {featuredGuides.map((guide) => (
                <li key={guide.href}>
                  <a
                    href={guide.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(guide.href);
                    }}
                    className="inline-flex items-center min-h-[40px] py-0.5 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                  >
                    {guide.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#guides"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', { hash: 'guides' });
                  }}
                  className="inline-flex items-center min-h-[40px] py-0.5 text-xs font-medium text-[var(--ds-hero-kicker)] hover:underline"
                >
                  View all buying guides →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--ds-footer-text)] mb-3">Popular Comparisons</h4>
            <ul className="space-y-0.5 text-sm text-[var(--ds-footer-muted)]">
              <li>
                <a
                  href={buildCanonicalComparePath([
                    'samsung-galaxy-s24-ultra',
                    'apple-iphone-16-pro-max',
                  ])}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(
                      buildCanonicalComparePath([
                        'samsung-galaxy-s24-ultra',
                        'apple-iphone-16-pro-max',
                      ])
                    );
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                >
                  Galaxy S24 Ultra vs iPhone 16 Pro Max
                </a>
              </li>
              <li>
                <a
                  href={buildCanonicalComparePath(['xiaomi-14t-pro', 'vivo-v40-5g'])}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(buildCanonicalComparePath(['xiaomi-14t-pro', 'vivo-v40-5g']));
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                >
                  Xiaomi 14T Pro vs Vivo V40 5G
                </a>
              </li>
              <li>
                <a
                  href={buildCanonicalComparePath([
                    'infinix-note-40-pro',
                    'xiaomi-redmi-note-13-pro',
                  ])}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(
                      buildCanonicalComparePath([
                        'infinix-note-40-pro',
                        'xiaomi-redmi-note-13-pro',
                      ])
                    );
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                >
                  Infinix Note 40 Pro vs Redmi Note 13 Pro
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[var(--ds-footer-text)] mb-3">Directory &amp; Tools</h4>
            <ul className="space-y-0.5 text-sm text-[var(--ds-footer-muted)]">
              <li>
                <a
                  href="/phones"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/phones');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                >
                  All Smartphones
                </a>
              </li>
              <li>
                <a
                  href="/compare"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/compare');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[var(--ds-footer-link-hover)] transition-colors"
                >
                  Comparison Matrix
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--ds-footer-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--ds-footer-subtle)]">
          <p>© {new Date().getFullYear()} DialSpecs — Explore Technology. Smartphone specifications and market prices in Pakistani Rupees (PKR).</p>
          <p>Detailed phone specs, buying guides &amp; side-by-side comparisons</p>
        </div>
      </div>
    </footer>
  );
}
