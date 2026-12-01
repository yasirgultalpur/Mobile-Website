import { Database, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BRANDS } from '../data/phones';
import { FIRESTORE_SCHEMA_BLUEPRINT } from '../services/phoneRepository';
import { BrandName, BrandSlug, PTAStatus, Smartphone } from '../types/smartphone';
import { formatPkr, slugify } from '../utils/formatters';

interface AdminPageProps {
  phones: Smartphone[];
  onSavePhone: (phone: Smartphone) => Promise<void>;
  onDeletePhone: (id: string) => Promise<void>;
  onResetCatalog: () => Promise<void>;
  onNavigate: (path: string) => void;
}

export function AdminPage({
  phones,
  onSavePhone,
  onDeletePhone,
  onResetCatalog,
  onNavigate,
}: AdminPageProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [brand, setBrand] = useState<BrandName>('Samsung');
  const [model, setModel] = useState('');
  const [pricePkr, setPricePkr] = useState('79999');
  const [ptaStatus, setPtaStatus] = useState<PTAStatus>('PTA Approved');
  const [chipset, setChipset] = useState('Qualcomm Snapdragon 7s Gen 2 (4 nm)');
  const [ramGb, setRamGb] = useState('8');
  const [storageGb, setStorageGb] = useState('256');
  const [screenInches, setScreenInches] = useState('6.7');
  const [mainMp, setMainMp] = useState('50');
  const [batteryMah, setBatteryMah] = useState('5000');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleQuickPriceUpdate = async (phone: Smartphone, delta: number) => {
    const nextPrice = Math.max(15000, phone.pricePkr + delta);
    await onSavePhone({
      ...phone,
      pricePkr: nextPrice,
      variants: phone.variants.map((v, idx) =>
        idx === 0 ? { ...v, pricePkr: nextPrice } : v
      ),
    });
    setStatusMessage(`Updated ${phone.brand} ${phone.model} to ${formatPkr(nextPrice)}`);
  };

  const handleAddSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!model.trim()) return;

    const brandSlug = brand.toLowerCase() as BrandSlug;
    const slug = slugify(`${brand}-${model}`);
    const parsedPrice = Number(pricePkr) || 69999;
    const parsedRam = Number(ramGb) || 8;
    const parsedStorage = Number(storageGb) || 256;

    const newPhone: Smartphone = {
      id: slug,
      slug,
      brand,
      brandSlug,
      model: model.trim(),
      releaseDate: 'November 2026',
      pricePkr: parsedPrice,
      ptaStatus,
      warranty: `1 Year Official ${brand} Pakistan Warranty`,
      popularityRank: phones.length + 1,
      cameraStyle: 'triple-vertical',
      colors: [{ name: 'Obsidian Black', hex: '#23252A' }],
      variants: [
        {
          ramGb: parsedRam,
          storageGb: parsedStorage,
          label: `${parsedRam}GB / ${parsedStorage}GB`,
          pricePkr: parsedPrice,
        },
      ],
      specs: {
        display: {
          sizeInches: Number(screenInches) || 6.7,
          type: 'AMOLED 120Hz',
          resolution: '1080 x 2400 px (FHD+)',
          refreshRateHz: 120,
          peakBrightnessNits: 1400,
          protection: 'Corning Gorilla Glass',
        },
        performance: {
          chipset,
          cpu: 'Octa-core',
          gpu: 'Integrated Mobile GPU',
          os: 'Android 15',
        },
        memory: {
          ramOptionsGb: [parsedRam],
          storageOptionsGb: [parsedStorage],
          storageType: 'UFS 3.1',
          cardSlot: 'microSDXC',
        },
        camera: {
          mainMp: Number(mainMp) || 50,
          rearSetup: `${Number(mainMp) || 50} MP Main OIS + Ultrawide`,
          rearFeatures: 'PDAF, Night Mode, HDR',
          video: '4K@30fps',
          frontMp: 16,
          frontDetails: '16 MP Wide',
        },
        battery: {
          capacityMah: Number(batteryMah) || 5000,
          wiredChargingW: 45,
          chargingNote: '45W Fast Charging',
        },
        connectivity: {
          network: '5G',
          sim: 'Dual Nano-SIM',
          wifi: 'Wi-Fi 6',
          bluetooth: '5.3',
          usb: 'USB Type-C 2.0',
          nfc: true,
        },
        build: {
          dimensionsMm: '162.0 x 75.5 x 7.9',
          weightG: 189,
          materials: 'Glass Front, Composite Frame',
          ipRating: 'IP64',
          biometrics: 'Under-Display Fingerprint',
        },
      },
      summary: `${brand} ${model.trim()} listed via PakSpecs Catalog Admin with ${chipset}, ${parsedRam}GB RAM, and ${batteryMah}mAh battery.`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    await onSavePhone(newPhone);
    setModel('');
    setShowAddForm(false);
    setStatusMessage(`Added ${brand} ${newPhone.model} to local catalog.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] mb-2 flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#0F172A]"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#0F172A] font-medium">Catalog Admin</span>
          </nav>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Catalog Admin &amp; Firebase Repository Console
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            Add smartphones or adjust PKR market prices through the abstracted <code className="font-mono text-xs bg-[#F1F5F9] px-1.5 py-0.5 rounded">PhoneRepository</code> layer.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={async () => {
              await onResetCatalog();
              setStatusMessage('Catalog reset to default Pakistani market dataset.');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0F172A] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Seed Data
          </button>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            {showAddForm ? 'Close Form' : 'Add Smartphone'}
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="mt-4 px-4 py-3 bg-[#047857]/10 border border-[#047857]/25 rounded-lg text-xs font-medium text-[#065F46]">
          {statusMessage}
        </div>
      )}

      {/* Add Smartphone Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="mt-6 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            Add New Smartphone Listing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value as BrandName)}
                className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm"
              >
                {BRANDS.map((b) => (
                  <option key={b.slug} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Model Name</label>
              <input
                type="text"
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Galaxy A35 5G"
                className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Price (PKR)</label>
              <input
                type="number"
                required
                min={10000}
                value={pricePkr}
                onChange={(e) => setPricePkr(e.target.value)}
                className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm font-mono tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">PTA Status</label>
              <select
                value={ptaStatus}
                onChange={(e) => setPtaStatus(e.target.value as PTAStatus)}
                className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm"
              >
                <option value="PTA Approved">PTA Approved</option>
                <option value="Official PTA">Official PTA</option>
                <option value="Non-PTA (Factory Unlocked)">Non-PTA (Factory Unlocked)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#475569] mb-1">Processor / Chipset</label>
              <input
                type="text"
                value={chipset}
                onChange={(e) => setChipset(e.target.value)}
                className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">RAM (GB) / Storage (GB)</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={ramGb}
                  onChange={(e) => setRamGb(e.target.value)}
                  aria-label="RAM in GB"
                  className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm font-mono"
                />
                <input
                  type="number"
                  value={storageGb}
                  onChange={(e) => setStorageGb(e.target.value)}
                  aria-label="Storage in GB"
                  className="w-full h-10 px-3 border border-[#CBD5E1] rounded-lg text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">Display (") · Camera (MP) · Battery</label>
              <div className="grid grid-cols-3 gap-1.5">
                <input
                  type="text"
                  value={screenInches}
                  onChange={(e) => setScreenInches(e.target.value)}
                  aria-label="Display inches"
                  className="w-full h-10 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                />
                <input
                  type="number"
                  value={mainMp}
                  onChange={(e) => setMainMp(e.target.value)}
                  aria-label="Camera MP"
                  className="w-full h-10 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                />
                <input
                  type="number"
                  value={batteryMah}
                  onChange={(e) => setBatteryMah(e.target.value)}
                  aria-label="Battery mAh"
                  className="w-full h-10 px-2 border border-[#CBD5E1] rounded-lg text-xs font-mono"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg cursor-pointer"
            >
              Save Smartphone
            </button>
          </div>
        </form>
      )}

      {/* Catalog Table */}
      <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
        <table className="w-full min-w-[720px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8F9FA] text-xs font-medium text-[#64748B]">
              <th className="py-3.5 px-4">Smartphone</th>
              <th className="py-3.5 px-4">PTA Status</th>
              <th className="py-3.5 px-4">Current PKR Rate</th>
              <th className="py-3.5 px-4">Quick Price Adjust</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-sm">
            {phones.map((phone) => (
              <tr key={phone.id} className="hover:bg-[#F8F9FA]">
                <td className="py-3 px-4">
                  <a
                    href={`/phones/${phone.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/phones/${phone.slug}`);
                    }}
                    className="font-medium text-[#0F172A] hover:text-[#047857]"
                  >
                    {phone.brand} {phone.model}
                  </a>
                  <div className="text-xs text-[#64748B] font-mono">/{phone.slug}</div>
                </td>
                <td className="py-3 px-4 text-xs text-[#475569]">{phone.ptaStatus}</td>
                <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[#0F172A]">
                  {formatPkr(phone.pricePkr)}
                </td>
                <td className="py-3 px-4">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleQuickPriceUpdate(phone, -5000)}
                      className="px-2 py-1 text-xs font-mono bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded text-[#0F172A] cursor-pointer"
                    >
                      -5k
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickPriceUpdate(phone, 5000)}
                      className="px-2 py-1 text-xs font-mono bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded text-[#0F172A] cursor-pointer"
                    >
                      +5k
                    </button>
                  </div>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onDeletePhone(phone.id)}
                    aria-label={`Delete ${phone.model}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#64748B] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Firebase Integration Architecture Blueprint */}
      <div className="mt-8 bg-white border border-[#E2E8F0] rounded-xl p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] mb-2">
          <Database className="w-4 h-4 text-[#047857]" />
          <span>Firebase Firestore &amp; Auth Integration Structure</span>
        </div>
        <p className="text-xs text-[#475569] mb-4">
          All catalog reads and writes go through <code className="font-mono bg-[#F1F5F9] px-1 rounded">src/services/phoneRepository.ts</code>. To enable cloud persistence, provision Firebase and swap <code className="font-mono bg-[#F1F5F9] px-1 rounded">LocalPhoneRepository</code> with <code className="font-mono bg-[#F1F5F9] px-1 rounded">FirestorePhoneRepository</code>.
        </p>
        <pre className="bg-[#0F172A] text-[#E2E8F0] p-4 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
          {JSON.stringify(FIRESTORE_SCHEMA_BLUEPRINT, null, 2)}
        </pre>
      </div>
    </div>
  );
}
