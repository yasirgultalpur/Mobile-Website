import { useEffect, useMemo, useState } from 'react';
import { CompareTray } from './components/CompareTray';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { BRANDS, INITIAL_PHONES } from './data/phones';
import { useRouter } from './hooks/useRouter';
import { AdminPage } from './pages/AdminPage';
import { ComparePage } from './pages/ComparePage';
import { HomePage } from './pages/HomePage';
import { PhoneDetailPage } from './pages/PhoneDetailPage';
import { phoneRepository } from './services/phoneRepository';
import { Smartphone } from './types/smartphone';
import { PriceRangeKey } from './utils/formatters';
import {
  applySeo,
  buildPhoneProductSchema,
  buildPhoneSeoDescription,
  buildPhoneSeoTitle,
} from './utils/seo';

export default function App() {
  const { route, navigate } = useRouter();
  const [phones, setPhones] = useState<Smartphone[]>(INITIAL_PHONES);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    phoneRepository.listPhones().then((loaded) => {
      if (active) setPhones(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  // Sync compareIds when user visits a direct SEO comparison URL (/compare/a-vs-b)
  useEffect(() => {
    if (route.page === 'compare' && route.slugs && route.slugs.length > 0) {
      const matched = route.slugs
        .map((slug) => phones.find((p) => p.slug === slug)?.id)
        .filter((id): id is string => Boolean(id));
      if (matched.length > 0) {
        setCompareIds(matched.slice(0, 3));
      }
    }
  }, [route, phones]);

  const activePhone = useMemo(() => {
    if (route.page !== 'phone') return undefined;
    return phones.find((p) => p.slug === route.slug);
  }, [route, phones]);

  // Dynamic SEO title, description, canonical URL, and JSON-LD Schema.org updates
  useEffect(() => {
    if (route.page === 'phone' && activePhone) {
      applySeo({
        title: buildPhoneSeoTitle(activePhone),
        description: buildPhoneSeoDescription(activePhone),
        path: `/phones/${activePhone.slug}`,
        structuredData: buildPhoneProductSchema(activePhone),
      });
      return;
    }

    if (route.page === 'brand') {
      const brand = BRANDS.find((b) => b.slug === route.brandSlug);
      const name = brand?.name ?? 'Smartphones';
      applySeo({
        title: `${name} Mobile Prices in Pakistan & Specs – PakSpecs`,
        description: `Browse official ${name} smartphone specifications, PTA-approved PKR prices, cameras, and processors in Pakistan.`,
        path: `/brand/${route.brandSlug}`,
      });
      return;
    }

    if (route.page === 'compare') {
      applySeo({
        title: 'Compare Smartphone Specs & PKR Prices – PakSpecs',
        description: 'Compare up to 3 smartphones side by side on PakSpecs across display, chipset, camera, battery, and Pakistani Rupee pricing.',
        path: window.location.pathname,
      });
      return;
    }

    if (route.page === 'admin') {
      applySeo({
        title: 'Catalog Admin – PakSpecs',
        description: 'Manage smartphone listings and PKR market pricing in the PakSpecs catalog.',
        path: '/admin',
      });
      return;
    }

    applySeo({
      title: 'PakSpecs – Mobile Prices in Pakistan & Full Phone Specs',
      description:
        'Compare smartphone specifications, PTA-approved prices in PKR, cameras, processors, and battery life across Pakistan top mobile brands.',
      path: route.page === 'catalog' ? '/phones' : '/',
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'PakSpecs',
        description: 'Smartphone specifications and PTA-approved PKR pricing directory for Pakistan.',
      },
    });
  }, [route, activePhone]);

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedPhones = useMemo(
    () =>
      compareIds
        .map((id) => phones.find((p) => p.id === id))
        .filter((p): p is Smartphone => Boolean(p)),
    [compareIds, phones]
  );

  const handleOpenCompare = () => {
    if (comparedPhones.length >= 2) {
      navigate(`/compare/${comparedPhones.map((p) => p.slug).join('-vs-')}`);
    } else {
      navigate('/compare');
    }
  };

  const handleSavePhone = async (phone: Smartphone) => {
    await phoneRepository.savePhone(phone);
    const updated = await phoneRepository.listPhones();
    setPhones(updated);
  };

  const handleDeletePhone = async (id: string) => {
    await phoneRepository.deletePhone(id);
    const updated = await phoneRepository.listPhones();
    setPhones(updated);
    setCompareIds((prev) => prev.filter((c) => c !== id));
  };

  const handleResetCatalog = async () => {
    const reset = await phoneRepository.resetCatalog();
    setPhones(reset);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Header
        currentPage={route.page}
        compareCount={compareIds.length}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            phones={phones}
            compareIds={compareIds}
            onSelectPhone={(slug) => navigate(`/phones/${slug}`)}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'catalog' && (
          <HomePage
            key={`catalog-${route.brand ?? 'all'}-${route.query ?? ''}`}
            phones={phones}
            compareIds={compareIds}
            initialBrand={route.brand ?? 'all'}
            initialQuery={route.query ?? ''}
            initialBudget={(route.budget as PriceRangeKey) ?? 'all'}
            isCatalogView
            onSelectPhone={(slug) => navigate(`/phones/${slug}`)}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'brand' && (
          <HomePage
            key={`brand-${route.brandSlug}`}
            phones={phones}
            compareIds={compareIds}
            initialBrand={route.brandSlug}
            isCatalogView
            onSelectPhone={(slug) => navigate(`/phones/${slug}`)}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'phone' && activePhone && (
          <PhoneDetailPage
            key={activePhone.id}
            phone={activePhone}
            allPhones={phones}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onNavigate={navigate}
          />
        )}

        {route.page === 'phone' && !activePhone && (
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <h1 className="font-display text-2xl font-bold text-[#0F172A]">
              Smartphone Not Found
            </h1>
            <p className="text-sm text-[#475569] mt-2">
              This device specification page could not be found in the current catalog.
            </p>
            <button
              type="button"
              onClick={() => navigate('/phones')}
              className="mt-5 px-5 py-2.5 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
            >
              Browse All Smartphones
            </button>
          </div>
        )}

        {route.page === 'compare' && (
          <ComparePage
            allPhones={phones}
            selectedIds={compareIds}
            onSetCompareIds={setCompareIds}
            onNavigate={navigate}
          />
        )}

        {route.page === 'admin' && (
          <AdminPage
            phones={phones}
            onSavePhone={handleSavePhone}
            onDeletePhone={handleDeletePhone}
            onResetCatalog={handleResetCatalog}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {route.page !== 'compare' && (
        <CompareTray
          phones={comparedPhones}
          onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
          onClear={() => setCompareIds([])}
          onOpenCompare={handleOpenCompare}
        />
      )}
    </div>
  );
}
