import { BRANDS } from '../data/phones';

interface FooterProps {
  onNavigate: (path: string, options?: { hash?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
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
              className="font-display text-lg font-bold text-[#0F172A]"
            >
              PakSpecs
            </a>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              Independent smartphone specification index and PTA-approved PKR pricing reference for Pakistani mobile buyers.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">Popular Brands</h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#475569]">
              {BRANDS.map((brand) => (
                <li key={brand.slug}>
                  <a
                    href={`/brand/${brand.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/brand/${brand.slug}`);
                    }}
                    className="hover:text-[#047857] transition-colors"
                  >
                    {brand.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">Popular Comparisons</h4>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <a
                  href="/compare/samsung-galaxy-s24-ultra-vs-apple-iphone-16-pro-max"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/compare/samsung-galaxy-s24-ultra-vs-apple-iphone-16-pro-max');
                  }}
                  className="hover:text-[#047857] transition-colors"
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
                  className="hover:text-[#047857] transition-colors"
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
                  className="hover:text-[#047857] transition-colors"
                >
                  Infinix Note 40 Pro vs Redmi Note 13 Pro
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-3">Directory & Tools</h4>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <a
                  href="/phones"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/phones');
                  }}
                  className="hover:text-[#047857] transition-colors"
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
                  className="hover:text-[#047857] transition-colors"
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
                  className="hover:text-[#047857] transition-colors"
                >
                  Catalog Admin (Firebase Ready)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} PakSpecs Pakistan. Prices in Pakistani Rupees (PKR) reflect official market benchmarks.</p>
          <p>Structured for Firebase Firestore &amp; Admin Panel synchronization</p>
        </div>
      </div>
    </footer>
  );
}
