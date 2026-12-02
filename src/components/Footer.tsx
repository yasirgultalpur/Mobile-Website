import { BRANDS } from '../data/brands';

interface FooterProps {
  onNavigate: (path: string, options?: { hash?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const featuredFooterBrands = BRANDS.slice(0, 12);
  return (
    <footer className="bg-white border-t border-[#E2E8F0] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-lg font-bold text-[#0F172A] inline-flex items-center min-h-[44px]"
            >
              Specora
            </a>
            <p className="mt-1 text-xs font-semibold text-[#047857]">
              Explore Technology.
            </p>
            <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
              Independent smartphone specification index and verified regional pricing reference, starting with Pakistan (PKR) and built for international markets.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">Popular Brands</h4>
            <ul className="grid grid-cols-2 gap-y-0.5 gap-x-4 text-sm text-[#475569]">
              {featuredFooterBrands.map((brand) => (
                <li key={brand.slug}>
                  <a
                    href={`/brand/${brand.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/brand/${brand.slug}`);
                    }}
                    className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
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
                  className="inline-flex items-center min-h-[44px] py-1 text-xs font-medium text-[#047857] hover:text-[#065F46]"
                >
                  Browse all {BRANDS.length} Pakistani market brands →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">Popular Comparisons</h4>
            <ul className="space-y-0.5 text-sm text-[#475569]">
              <li>
                <a
                  href="/compare/samsung-galaxy-s24-ultra-vs-apple-iphone-16-pro-max"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/compare/samsung-galaxy-s24-ultra-vs-apple-iphone-16-pro-max');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
                >
                  Galaxy S24 Ultra vs iPhone 16 Pro Max
                </a>
              </li>
              <li>
                <a
                  href="/compare/xiaomi-14t-pro-vs-vivo-v40-5g"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/compare/xiaomi-14t-pro-vs-vivo-v40-5g');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
                >
                  Xiaomi 14T Pro vs Vivo V40 5G
                </a>
              </li>
              <li>
                <a
                  href="/compare/infinix-note-40-pro-vs-xiaomi-redmi-note-13-pro"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/compare/infinix-note-40-pro-vs-xiaomi-redmi-note-13-pro');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
                >
                  Infinix Note 40 Pro vs Redmi Note 13 Pro
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">Directory &amp; Tools</h4>
            <ul className="space-y-0.5 text-sm text-[#475569]">
              <li>
                <a
                  href="/phones"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/phones');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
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
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
                >
                  Comparison Matrix
                </a>
              </li>
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/admin');
                  }}
                  className="inline-flex items-center min-h-[44px] py-1 hover:text-[#047857] transition-colors"
                >
                  Catalog Admin (Firebase Ready)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#475569]">
          <p>© {new Date().getFullYear()} Specora — Explore Technology. Prices in Pakistani Rupees (PKR) reflect verified regional benchmarks.</p>
          <p>Structured for international markets, Firebase Firestore &amp; Admin synchronization</p>
        </div>
      </div>
    </footer>
  );
}
