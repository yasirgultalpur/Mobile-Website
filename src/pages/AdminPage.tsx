import { User } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Database,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AdminCatalogOverview } from '../components/admin/AdminCatalogOverview';
import { ImageManagementPanel } from '../components/admin/ImageManagementPanel';
import { MarketPriceRangesPanel } from '../components/admin/MarketPriceRangesPanel';
import { PhoneDiscoveryPanel } from '../components/admin/PhoneDiscoveryPanel';
import { SmartphoneForm } from '../components/admin/SmartphoneForm';
import {
  FieldErrors,
  PhoneFormState,
  buildPhoneRecordFromForm,
  createEmptyForm,
  phoneToFormState,
  validatePhoneForm,
} from '../components/admin/adminValidation';
import { BRANDS } from '../data/brands';
import { getAdminWriteTransportLabel } from '../services/adminApi';
import { getFriendlyFirebaseError } from '../services/firebase';
import {
  DEFAULT_FULL_CATALOG,
  FIRESTORE_SCHEMA_BLUEPRINT,
  MigrationProgress,
  MigrationResult,
} from '../services/phoneRepository';
import { BrandSlug, DiscoveryCandidate, Smartphone } from '../types/smartphone';
import { formatPkr, getPrimaryVariant, getPrimaryVariantIndex } from '../utils/formatters';

export interface AdminAuthProps {
  user: User | null;
  authLoading: boolean;
  isAuthorizedAdmin: boolean;
  isFirebaseConfigured: boolean;
  isSubmittingAuth: boolean;
  authError: string | null;
  onLogin: (email: string, password: string) => Promise<boolean>;
  onLogout: () => Promise<void>;
  onClearAuthError: () => void;
}

interface AdminPageProps {
  phones: Smartphone[];
  firestoreCount: number;
  catalogSource: 'firestore' | 'local-fallback' | 'local-only';
  catalogLoading: boolean;
  catalogError: string | null;
  isMigrating: boolean;
  migrationProgress?: MigrationProgress | null;
  lastMigrationResult: MigrationResult | null;
  auth: AdminAuthProps;
  onSavePhone: (phone: Smartphone) => Promise<'firestore' | 'local-directory' | void>;
  onDeletePhone: (id: string) => Promise<void>;
  onResetCatalog: () => Promise<void>;
  onMigrateSeedPhones: (options?: { overwriteExisting?: boolean }) => Promise<MigrationResult | null>;
  onRetryCatalog: () => void;
  onNavigate: (path: string) => void;
}

type ConfirmAction =
  | { type: 'delete'; phone: Smartphone }
  | { type: 'reset' }
  | null;

export function AdminPage({
  phones,
  firestoreCount,
  catalogSource,
  catalogLoading,
  catalogError,
  isMigrating,
  migrationProgress,
  lastMigrationResult,
  auth,
  onSavePhone,
  onDeletePhone,
  onResetCatalog,
  onMigrateSeedPhones,
  onRetryCatalog,
  onNavigate,
}: AdminPageProps) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState<Smartphone | null>(null);
  const [form, setForm] = useState<PhoneFormState>(() => createEmptyForm(phones.length + 1));
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [actionError, setActionError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [adminQuery, setAdminQuery] = useState('');
  const [adminBrandFilter, setAdminBrandFilter] = useState<BrandSlug | 'all'>('all');
  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [discoveryCandidates, setDiscoveryCandidates] = useState<DiscoveryCandidate[]>([]);
  const [activeDraft, setActiveDraft] = useState<DiscoveryCandidate | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelConfirmBtnRef = useRef<HTMLButtonElement | null>(null);
  const addPhoneBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Dialog focus management: capture trigger, move focus in, trap Tab, restore on close
  useEffect(() => {
    if (!confirmAction) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusFrame = window.requestAnimationFrame(() => {
      cancelConfirmBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setConfirmAction(null);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      const prev = previousFocusRef.current;
      window.requestAnimationFrame(() => {
        if (prev && prev.isConnected) {
          prev.focus();
        } else {
          addPhoneBtnRef.current?.focus();
        }
      });
    };
  }, [confirmAction]);

  const filteredPhones = useMemo(() => {
    const q = adminQuery.trim().toLowerCase();
    return phones.filter((phone) => {
      if (adminBrandFilter !== 'all' && phone.brandSlug !== adminBrandFilter) return false;
      if (!q) return true;
      return (
        phone.brand.toLowerCase().includes(q) ||
        phone.model.toLowerCase().includes(q) ||
        phone.slug.toLowerCase().includes(q) ||
        phone.specs.performance.chipset.toLowerCase().includes(q)
      );
    });
  }, [phones, adminQuery, adminBrandFilter]);

  const handleClearFieldError = (key: string) => {
    setFormError(null);
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const openCreateForm = () => {
    setEditingPhone(null);
    setActiveDraft(null);
    setForm(createEmptyForm(phones.length + 1));
    setFormError(null);
    setFieldErrors({});
    setFormOpen(true);
    window.requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  const openEditForm = (phone: Smartphone) => {
    setEditingPhone(phone);
    setActiveDraft(null);
    setForm(phoneToFormState(phone));
    setFormError(null);
    setFieldErrors({});
    setFormOpen(true);
    window.requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  const loadDiscoveryDraftIntoEditor = (candidate: DiscoveryCandidate) => {
    setEditingPhone(null);
    setActiveDraft(candidate);
    setForm(phoneToFormState(candidate.phone));
    setFormError(null);
    setFieldErrors({});
    setFormOpen(true);
    window.requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingPhone(null);
    setActiveDraft(null);
    setFormError(null);
    setFieldErrors({});
  };

  const handleQuickPriceUpdate = async (phone: Smartphone, delta: number) => {
    if (isBusy || isMigrating) return;
    setActionError(null);
    setIsBusy(true);
    try {
      const primaryIdx = getPrimaryVariantIndex(phone);
      const currentPrimaryPrice = phone.variants[primaryIdx]?.pricePkr ?? phone.pricePkr;
      const nextPrice = Math.min(5000000, Math.max(15000, currentPrimaryPrice + delta));
      await onSavePhone({
        ...phone,
        pricePkr: nextPrice,
        variants: phone.variants.map((v, idx) =>
          idx === primaryIdx ? { ...v, pricePkr: nextPrice } : v
        ),
      });
      setStatusMessage(`Updated ${phone.brand} ${phone.model} to ${formatPkr(nextPrice)}.`);
    } catch (error) {
      setActionError(
        getFriendlyFirebaseError(error, 'Unable to update smartphone price. Please try again.')
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validation = validatePhoneForm(form);
    if (validation.firstErrorKey) {
      setFieldErrors(validation.errors);
      setFormError(validation.summary);

      window.requestAnimationFrame(() => {
        const target = formRef.current?.querySelector<HTMLElement>(
          `[data-field-key="${CSS.escape(validation.firstErrorKey!)}"]`
        );
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.focus();
        } else {
          formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }

    const builtRecord = buildPhoneRecordFromForm(form, phones, editingPhone);
    const phoneRecord: Smartphone = activeDraft
      ? {
          ...builtRecord,
          verification: {
            status: 'verified-market',
            priceStatus:
              builtRecord.ptaStatus === 'Non-PTA (Factory Unlocked)'
                ? 'non-pta-import'
                : 'verified-pkr',
            availabilitySummary: `Admin-verified draft from ${
              activeDraft.sources.length > 0 ? 'Search-grounded AI discovery' : 'manual JSON audit'
            }`,
            ...(activeDraft.sources.length > 0
              ? {
                  sources: activeDraft.sources.slice(0, 8).map((s) => ({
                    label: s.title,
                    url: s.uri,
                  })),
                }
              : {}),
          },
        }
      : builtRecord;

    setActionError(null);
    setFormError(null);
    setFieldErrors({});
    setIsBusy(true);
    try {
      const saveTarget = await onSavePhone(phoneRecord);
      if (activeDraft) {
        const draftId = activeDraft.draftId;
        setDiscoveryCandidates((prev) =>
          prev.map((item) => (item.draftId === draftId ? { ...item, decision: 'approved' } : item))
        );
      }
      closeForm();
      const targetLabel =
        saveTarget === 'local-directory' || catalogSource !== 'firestore'
          ? 'local catalog'
          : 'Firestore';
      setStatusMessage(
        editingPhone
          ? `Saved changes to ${phoneRecord.brand} ${phoneRecord.model} in ${targetLabel}.`
          : `Added ${phoneRecord.brand} ${phoneRecord.model} to ${targetLabel}.`
      );
    } catch (error) {
      const message = getFriendlyFirebaseError(
        error,
        'Failed to save smartphone to cloud catalog.'
      );
      setFormError(message);
      setActionError(message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleApproveDiscoveryCandidate = async (candidate: DiscoveryCandidate) => {
    if (isBusy || isMigrating) return;
    setActionError(null);
    setIsBusy(true);
    try {
      const approvedRecord: Smartphone = {
        ...candidate.phone,
        verification: candidate.phone.verification
          ? {
              ...candidate.phone.verification,
              status: 'verified-market',
            }
          : undefined,
      };
      const saveTarget = await onSavePhone(approvedRecord);
      setDiscoveryCandidates((prev) =>
        prev.map((item) =>
          item.draftId === candidate.draftId ? { ...item, decision: 'approved' } : item
        )
      );
      const targetLabel =
        saveTarget === 'local-directory' || catalogSource !== 'firestore'
          ? 'local catalog'
          : 'Firestore';
      setStatusMessage(
        `Approved and saved ${candidate.phone.brand} ${candidate.phone.model} to ${targetLabel}.`
      );
    } catch (error) {
      setActionError(
        getFriendlyFirebaseError(error, 'Failed to publish discovered smartphone draft.')
      );
    } finally {
      setIsBusy(false);
    }
  };

  const executeConfirmedAction = async () => {
    if (!confirmAction || isBusy) return;
    setActionError(null);
    setIsBusy(true);
    try {
      if (confirmAction.type === 'delete') {
        const target = confirmAction.phone;
        await onDeletePhone(target.id);
        if (editingPhone?.id === target.id) {
          closeForm();
        }
        setStatusMessage(`Deleted ${target.brand} ${target.model} from catalog.`);
      } else if (confirmAction.type === 'reset') {
        await onResetCatalog();
        closeForm();
        setStatusMessage(
          catalogSource === 'firestore'
            ? `Reset Firestore catalog (all ${DEFAULT_FULL_CATALOG.length} catalog smartphones restored).`
            : 'Reset local catalog to default Pakistan smartphone dataset.'
        );
      }
      setConfirmAction(null);
    } catch (error) {
      setActionError(getFriendlyFirebaseError(error, 'Unable to complete catalog update.'));
      setConfirmAction(null);
    } finally {
      setIsBusy(false);
    }
  };

  const handleMigrateClick = async () => {
    if (isBusy || isMigrating) return;
    setActionError(null);
    try {
      const result = await onMigrateSeedPhones({ overwriteExisting: false });
      if (result) {
        const summary = `Migration complete: ${result.created} created, ${result.updated} updated, ${result.skipped} skipped, ${result.failed} failed (${result.totalSeed} catalog models checked).`;
        if (result.failed > 0) {
          setActionError(
            `${summary}${result.errors[0] ? ` First error: ${result.errors[0]}` : ''}`
          );
        } else {
          setStatusMessage(summary);
        }
      }
    } catch (error) {
      setActionError(getFriendlyFirebaseError(error, 'Catalog migration could not be completed.'));
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword) return;
    const ok = await auth.onLogin(loginEmail, loginPassword);
    if (ok) {
      setLoginPassword('');
    }
  };

  if (!auth.isFirebaseConfigured) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-8 text-center shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 mx-auto flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[var(--ds-text)]">
            Firebase Configuration Required
          </h1>
          <p className="text-sm text-[var(--ds-text-muted)] mt-2 leading-relaxed">
            Administrator authentication requires{' '}
            <code className="font-mono text-xs bg-[var(--ds-surface-subtle)] px-1.5 py-0.5 rounded">
              VITE_FIREBASE_*
            </code>{' '}
            environment variables to be configured.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/phones')}
            className="mt-6 px-5 min-h-[44px] text-sm font-medium text-white [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] rounded-lg cursor-pointer whitespace-nowrap shadow-xs transition-all"
          >
            Browse Smartphone Catalog
          </button>
        </div>
      </div>
    );
  }

  if (auth.authLoading) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div
          role="status"
          aria-live="polite"
          className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-10 min-h-[240px] flex flex-col items-center justify-center text-center shadow-xs"
        >
          <Loader2 className="w-7 h-7 text-[var(--ds-accent)] animate-spin mb-3" />
          <h1 className="font-display text-lg font-semibold text-[var(--ds-text)]">
            Verifying Administrator Session
          </h1>
          <p className="text-sm text-[var(--ds-text-muted)] mt-1">
            Checking Firebase Authentication credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!auth.user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-7 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-[var(--ds-accent-soft)] text-[var(--ds-accent)] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-[var(--ds-accent-text)]">DialSpecs · Protected Area</p>
              <h1 className="font-display text-xl font-bold text-[var(--ds-text)]">
                Administrator Sign In
              </h1>
            </div>
          </div>

          <p className="text-sm text-[var(--ds-text-muted)] mb-6 leading-relaxed">
            Sign in with your authorized DialSpecs Firebase administrator credentials to manage the
            cloud smartphone catalog.
          </p>

          {auth.authError && (
            <div
              role="alert"
              className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-xs font-medium text-red-800"
            >
              {auth.authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-login-email"
                className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1.5"
              >
                Administrator Email
              </label>
              <input
                id="admin-login-email"
                type="email"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  if (auth.authError) auth.onClearAuthError();
                }}
                placeholder="admin@dialspecs.pk"
                className="w-full h-11 px-3.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-login-password"
                className="block text-xs font-medium text-[var(--ds-text-secondary)] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-login-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  if (auth.authError) auth.onClearAuthError();
                }}
                placeholder="Enter administrator password"
                className="w-full h-11 px-3.5 bg-[var(--ds-surface-subtle)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] focus:bg-[var(--ds-surface)] focus:border-[var(--ds-accent)]"
              />
            </div>

            <button
              type="submit"
              disabled={auth.isSubmittingAuth}
              className="w-full min-h-[44px] px-4 [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] disabled:opacity-60 text-white text-sm font-medium rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-xs transition-all"
            >
              {auth.isSubmittingAuth ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In to Catalog Admin'
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[var(--ds-border)] flex items-center justify-between text-xs text-[var(--ds-text-muted)]">
            <span>Public sign-ups disabled</span>
            <button
              type="button"
              onClick={() => onNavigate('/phones')}
              className="min-h-[44px] px-2 font-medium text-[var(--ds-accent-text)] hover:text-[var(--ds-accent-hover)] cursor-pointer whitespace-nowrap"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!auth.isAuthorizedAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-[var(--ds-surface)] border border-red-200 rounded-xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-700 mx-auto flex items-center justify-center mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[var(--ds-text)]">Unauthorized Account</h1>
          <p className="text-sm text-[var(--ds-text-muted)] mt-2 leading-relaxed">
            Signed in as{' '}
            <span className="font-medium text-[var(--ds-text)]">
              {auth.user.email ?? 'Authenticated User'}
            </span>
            , which is not authorized to administer DialSpecs&apos;s catalog.
          </p>
          <p className="text-xs text-[var(--ds-text-subtle)] mt-2">
            Both client access control and server-side Firebase Admin SDK verification restrict
            catalog writes strictly to the designated administrator UID, while Firestore rules block
            all direct browser writes.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => auth.onLogout()}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-red-700 hover:bg-red-800 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out &amp; Switch Account
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/phones')}
              className="px-4 min-h-[44px] text-xs font-medium text-[var(--ds-text)] bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] hover:border-[var(--ds-accent)] rounded-lg cursor-pointer whitespace-nowrap transition-colors"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const hasActiveFilters = adminQuery.trim().length > 0 || adminBrandFilter !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <header className="[background:var(--ds-hero-bg)] border border-[var(--ds-hero-border)] rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 shadow-xs">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[var(--ds-hero-muted)] mb-1.5 flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[var(--ds-hero-text)] inline-flex items-center min-h-[44px] px-1 transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--ds-hero-text)] font-medium">Catalog Admin</span>
          </nav>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ds-hero-text)] text-balance">
            Catalog Admin &amp; Cloud Firestore Console
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--ds-hero-muted)]">
            <span>
              Signed in as <strong className="font-medium text-[var(--ds-hero-text)]">{auth.user.email}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`inline-flex items-center gap-1.5 font-medium ${
                catalogSource === 'firestore' ? 'text-[#0E7490]' : 'text-amber-700'
              }`}
            >
              <Cloud className="w-3.5 h-3.5 shrink-0" />
              {catalogSource === 'firestore'
                ? `Firestore Live (${firestoreCount} docs)`
                : 'Local Fallback Active (Run Migration)'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => auth.onLogout()}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[var(--ds-hero-text)] bg-white/85 border border-[var(--ds-hero-border)] hover:bg-white hover:border-[var(--ds-accent)] rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors shadow-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>

          <button
            type="button"
            disabled={isBusy || isMigrating}
            onClick={() => setConfirmAction({ type: 'reset' })}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-[var(--ds-hero-text)] bg-white/85 border border-[var(--ds-hero-border)] hover:bg-white hover:border-[var(--ds-accent)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Seed Data
          </button>

          <button
            ref={addPhoneBtnRef}
            type="button"
            disabled={isBusy || isMigrating}
            onClick={() => (formOpen && !editingPhone ? closeForm() : openCreateForm())}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white [background:var(--ds-cta-gradient)] hover:[background:var(--ds-cta-gradient-hover)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap shrink-0 shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            {formOpen && !editingPhone ? 'Close Form' : 'Add Smartphone'}
          </button>
        </div>
      </header>

      {/* Catalog / Action Error Banner */}
      {(catalogError || actionError) && (
        <div
          role="alert"
          className="mt-4 px-4 py-2.5 bg-red-50 border border-red-200 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-red-800"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{actionError ?? catalogError}</span>
          </div>
          <div className="flex items-center gap-2">
            {catalogError && (
              <button
                type="button"
                onClick={onRetryCatalog}
                className="inline-flex items-center gap-1 px-3 min-h-[44px] bg-white border border-red-200 rounded-md hover:bg-red-100/60 cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry Sync
              </button>
            )}
            {actionError && (
              <button
                type="button"
                onClick={() => setActionError(null)}
                aria-label="Dismiss error"
                className="inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-red-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {statusMessage && (
        <div
          role="status"
          className="mt-4 px-4 py-1.5 bg-[var(--ds-accent-soft)] border border-[var(--ds-accent-soft-border)] rounded-lg flex items-center justify-between gap-3 text-xs font-medium text-[var(--ds-accent-text)]"
        >
          <div className="flex items-center gap-2 py-2">
            <CheckCircle2 className="w-4 h-4 text-[var(--ds-accent)] shrink-0" />
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-[var(--ds-accent)]/15 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Catalog Overview & Brand Counts */}
      <AdminCatalogOverview
        phones={phones}
        firestoreCount={firestoreCount}
        catalogSource={catalogSource}
        catalogLoading={catalogLoading}
        selectedBrand={adminBrandFilter}
        onSelectBrand={setAdminBrandFilter}
      />

      {/* Firestore Migration & Sync Control Panel */}
      <div className="mt-6 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ds-text)]">
            <Cloud className="w-4 h-4 text-[var(--ds-accent)]" />
            <span>Server-Side Firestore Catalog Migration (All {DEFAULT_FULL_CATALOG.length} Models)</span>
          </div>
          <p className="text-xs text-[var(--ds-text-muted)] leading-relaxed max-w-2xl">
            Safely seeds missing models across all 22 brands in resumable batches of 20 via{' '}
            <code className="font-mono bg-[var(--ds-surface-subtle)] px-1 rounded">
              {getAdminWriteTransportLabel()}
            </code>
            . Existing Firestore records are skipped automatically, and localStorage backup remains
            intact.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-[var(--ds-text-secondary)]">
            <span>
              Firestore collection:{' '}
              <strong>{catalogLoading ? '...' : `${firestoreCount} docs`}</strong>
            </span>
            {isMigrating && migrationProgress && (
              <span className="text-[var(--ds-accent-text)]">
                Batch {migrationProgress.completedBatches}/{migrationProgress.totalBatches} (
                {migrationProgress.processedPhones}/{migrationProgress.totalPhones} phones)
              </span>
            )}
            {lastMigrationResult && (
              <span
                className={`inline-flex items-center gap-1 ${
                  lastMigrationResult.failed > 0 ? 'text-amber-700' : 'text-[var(--ds-accent-text)]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Last run: {lastMigrationResult.created} created, {lastMigrationResult.skipped}{' '}
                skipped
                {lastMigrationResult.updated > 0 ? `, ${lastMigrationResult.updated} updated` : ''}
                {lastMigrationResult.failed > 0 ? `, ${lastMigrationResult.failed} failed` : ''}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isMigrating || isBusy}
            onClick={handleMigrateClick}
            className="inline-flex items-center gap-2 px-4 min-h-[44px] text-xs font-medium text-white bg-[var(--ds-cta-dark)] hover:bg-[var(--ds-cta-dark-hover)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors"
          >
            {isMigrating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                {migrationProgress
                  ? `Migrating (${migrationProgress.processedPhones}/${migrationProgress.totalPhones})...`
                  : 'Migrating Catalog Phones...'}
              </>
            ) : (
              <>
                <Database className="w-3.5 h-3.5" />
                Migrate All {DEFAULT_FULL_CATALOG.length} Phones (Safe)
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI-Assisted Smartphone Discovery & Review Queue */}
      <PhoneDiscoveryPanel
        authUser={auth.user}
        existingPhones={phones}
        candidates={discoveryCandidates}
        isBusy={isBusy || isMigrating}
        onAddCandidates={(next) => setDiscoveryCandidates((prev) => [...next, ...prev])}
        onUpdateDecision={(draftId, decision) =>
          setDiscoveryCandidates((prev) =>
            prev.map((item) => (item.draftId === draftId ? { ...item, decision } : item))
          )
        }
        onLoadIntoEditor={loadDiscoveryDraftIntoEditor}
        onApproveCandidate={handleApproveDiscoveryCandidate}
        onClearQueue={() => setDiscoveryCandidates([])}
      />

      {/* Official Product Image Discovery & Media Review */}
      <ImageManagementPanel
        authUser={auth.user}
        phones={phones}
        isBusy={isBusy || isMigrating}
        onSavePhone={onSavePhone}
        onStatusMessage={(msg) => {
          setActionError(null);
          setStatusMessage(msg);
        }}
        onErrorMessage={(msg) => setActionError(msg)}
      />

      {/* Researched Pakistan Market Price Ranges */}
      <MarketPriceRangesPanel
        phones={phones}
        onNavigate={onNavigate}
        onStatusMessage={(msg) => {
          setActionError(null);
          setStatusMessage(msg);
        }}
        onErrorMessage={(msg) => setActionError(msg)}
      />

      {/* 7-Section Add / Edit Smartphone Form */}
      {formOpen && (
        <SmartphoneForm
          formRef={formRef}
          editingPhone={editingPhone}
          phones={phones}
          form={form}
          setForm={setForm}
          formError={formError}
          fieldErrors={fieldErrors}
          onClearFieldError={handleClearFieldError}
          isBusy={isBusy}
          onSubmit={handleFormSubmit}
          onClose={closeForm}
        />
      )}

      {/* Admin Search & Brand Filter Bar */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-[var(--ds-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={adminQuery}
            onChange={(e) => setAdminQuery(e.target.value)}
            placeholder="Search catalog by brand, model, slug, or processor..."
            aria-label="Search smartphones in admin catalog"
            className="w-full h-11 pl-10 pr-4 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-accent)]"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={adminBrandFilter}
            onChange={(e) => setAdminBrandFilter(e.target.value as BrandSlug | 'all')}
            aria-label="Filter admin table by brand"
            className="w-full h-11 px-3 bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-lg text-sm text-[var(--ds-text)] focus:border-[var(--ds-accent)]"
          >
            <option value="all">All Brands ({phones.length})</option>
            {BRANDS.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-3 text-xs text-[var(--ds-text-muted)]">
          <span className="font-mono tabular-nums">
            {filteredPhones.length} / {phones.length} models
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setAdminQuery('');
                setAdminBrandFilter('all');
              }}
              className="min-h-[36px] px-2.5 text-xs font-medium text-[var(--ds-accent-text)] hover:bg-[var(--ds-accent-soft)] rounded-md cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Loading Skeleton State */}
      {catalogLoading && phones.length === 0 ? (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading smartphone catalog"
          className="mt-4 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl divide-y divide-[var(--ds-border)]"
        >
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="p-4 flex items-center justify-between gap-4 animate-pulse">
              <div className="space-y-2 flex-1">
                <div className="h-4 w-48 bg-[var(--ds-border)] rounded" />
                <div className="h-3 w-64 bg-[var(--ds-surface-subtle)] rounded" />
              </div>
              <div className="h-4 w-24 bg-[var(--ds-border)] rounded" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block mt-4 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl overflow-x-auto shadow-xs">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--ds-border)] bg-[var(--ds-surface-subtle)] text-xs font-semibold text-[var(--ds-text-muted)]">
                  <th className="py-3.5 px-4">Smartphone</th>
                  <th className="py-3.5 px-4">PTA &amp; Network</th>
                  <th className="py-3.5 px-4">Current PKR Rate</th>
                  <th className="py-3.5 px-4">Quick Price Adjust</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ds-border)] text-sm">
                {filteredPhones.map((phone) => {
                  const primaryVariant = getPrimaryVariant(phone);
                  return (
                    <tr key={phone.id} className="hover:bg-[var(--ds-surface-subtle)]/60">
                      <td className="py-3 px-4">
                        <a
                          href={`/phones/${phone.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/phones/${phone.slug}`);
                          }}
                          className="font-medium text-[var(--ds-text)] hover:text-[var(--ds-accent-text)] transition-colors"
                        >
                          {phone.brand} {phone.model}
                        </a>
                        <div className="text-xs text-[var(--ds-text-muted)] font-mono tabular-nums mt-0.5">
                          /{phone.slug} · {primaryVariant?.label}
                          {phone.variants.length > 1
                            ? ` (+${phone.variants.length - 1} variants)`
                            : ''}
                          {phone.colors.length > 1 ? ` · ${phone.colors.length} colors` : ''}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[var(--ds-text-muted)]">
                        {phone.ptaStatus} · {phone.specs.connectivity.network}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums font-semibold text-[var(--ds-text)]">
                        {formatPkr(primaryVariant?.pricePkr ?? phone.pricePkr)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isBusy || isMigrating}
                            onClick={() => handleQuickPriceUpdate(phone, -5000)}
                            aria-label={`Decrease ${phone.model} price by 5000 PKR`}
                            className="min-w-[44px] min-h-[44px] px-2.5 text-xs font-mono tabular-nums bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] disabled:opacity-50 rounded-lg text-[var(--ds-text)] cursor-pointer whitespace-nowrap transition-colors"
                          >
                            -5k
                          </button>
                          <button
                            type="button"
                            disabled={isBusy || isMigrating}
                            onClick={() => handleQuickPriceUpdate(phone, 5000)}
                            aria-label={`Increase ${phone.model} price by 5000 PKR`}
                            className="min-w-[44px] min-h-[44px] px-2.5 text-xs font-mono tabular-nums bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] disabled:opacity-50 rounded-lg text-[var(--ds-text)] cursor-pointer whitespace-nowrap transition-colors"
                          >
                            +5k
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEditForm(phone)}
                            aria-label={`Edit ${phone.brand} ${phone.model}`}
                            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ds-text-muted)] hover:text-[var(--ds-accent-text)] hover:bg-[var(--ds-accent-soft)] cursor-pointer transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmAction({ type: 'delete', phone })}
                            aria-label={`Delete ${phone.brand} ${phone.model}`}
                            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--ds-text-muted)] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredPhones.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-10 px-4 text-center text-sm text-[var(--ds-text-muted)]">
                      <p>
                        {phones.length === 0
                          ? 'The catalog is currently empty. Add a smartphone above or click Reset Seed Data.'
                          : 'No catalog entries match the active search or brand filter.'}
                      </p>
                      {phones.length === 0 ? (
                        <button
                          type="button"
                          onClick={openCreateForm}
                          className="mt-3 inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg cursor-pointer transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add First Smartphone
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setAdminQuery('');
                            setAdminBrandFilter('all');
                          }}
                          className="mt-3 inline-flex items-center px-4 min-h-[44px] text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)] hover:bg-[var(--ds-accent)]/15 rounded-lg cursor-pointer transition-colors"
                        >
                          Clear Filters
                        </button>
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Catalog List */}
          <div className="md:hidden mt-4 space-y-3">
            {filteredPhones.map((phone) => {
              const primaryVariant = getPrimaryVariant(phone);
              return (
                <article
                  key={phone.id}
                  className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <a
                        href={`/phones/${phone.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/phones/${phone.slug}`);
                        }}
                        className="font-display text-base font-semibold text-[var(--ds-text)] hover:text-[var(--ds-accent-text)] block"
                      >
                        {phone.brand} {phone.model}
                      </a>
                      <p className="text-xs text-[var(--ds-text-muted)] mt-0.5">
                        {phone.ptaStatus} · {phone.specs.connectivity.network}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-sm font-semibold text-[var(--ds-text)] tabular-nums">
                        {formatPkr(primaryVariant?.pricePkr ?? phone.pricePkr)}
                      </div>
                      <div className="text-[11px] font-mono text-[var(--ds-text-subtle)] tabular-nums">
                        {primaryVariant?.label}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-[var(--ds-text-subtle)] font-mono truncate">
                    /{phone.slug} · {phone.variants.length} variants · {phone.colors.length} colors
                  </div>

                  <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[var(--ds-border)]">
                    <button
                      type="button"
                      disabled={isBusy || isMigrating}
                      onClick={() => handleQuickPriceUpdate(phone, -5000)}
                      aria-label={`Decrease ${phone.model} price by 5000 PKR`}
                      className="min-h-[44px] px-2 text-xs font-mono tabular-nums bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] disabled:opacity-50 rounded-lg text-[var(--ds-text)] cursor-pointer whitespace-nowrap transition-colors"
                    >
                      -5k
                    </button>
                    <button
                      type="button"
                      disabled={isBusy || isMigrating}
                      onClick={() => handleQuickPriceUpdate(phone, 5000)}
                      aria-label={`Increase ${phone.model} price by 5000 PKR`}
                      className="min-h-[44px] px-2 text-xs font-mono tabular-nums bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] disabled:opacity-50 rounded-lg text-[var(--ds-text)] cursor-pointer whitespace-nowrap transition-colors"
                    >
                      +5k
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditForm(phone)}
                      className="min-h-[44px] px-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)] hover:bg-[var(--ds-accent)]/15 rounded-lg cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmAction({ type: 'delete', phone })}
                      className="min-h-[44px] px-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}

            {filteredPhones.length === 0 && (
              <div className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-8 text-center text-sm text-[var(--ds-text-muted)]">
                <p>
                  {phones.length === 0
                    ? 'The catalog is currently empty. Add a smartphone above or click Reset Seed Data.'
                    : 'No catalog entries match the active search or brand filter.'}
                </p>
                {phones.length === 0 ? (
                  <button
                    type="button"
                    onClick={openCreateForm}
                    className="mt-3 inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-white bg-[var(--ds-accent)] hover:bg-[var(--ds-accent-hover)] rounded-lg cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add First Smartphone
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAdminQuery('');
                      setAdminBrandFilter('all');
                    }}
                    className="mt-3 inline-flex items-center px-4 min-h-[44px] text-xs font-medium text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)] hover:bg-[var(--ds-accent)]/15 rounded-lg cursor-pointer transition-colors"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Firebase Integration Architecture Blueprint */}
      <details className="mt-8 bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl p-5 sm:p-6 group shadow-xs">
        <summary className="flex items-center justify-between gap-3 text-sm font-semibold text-[var(--ds-text)] cursor-pointer list-none min-h-[36px]">
          <span className="inline-flex items-center gap-2">
            <Database className="w-4 h-4 text-[var(--ds-accent)] shrink-0" />
            Firebase Firestore &amp; Auth Integration Structure
          </span>
          <ChevronDown className="w-4 h-4 text-[var(--ds-text-muted)] transition-transform group-open:rotate-180 shrink-0" />
        </summary>
        <div className="mt-4 pt-4 border-t border-[var(--ds-border)]">
          <p className="text-xs text-[var(--ds-text-muted)] mb-4 leading-relaxed">
            Public catalog reads run through{' '}
            <code className="font-mono bg-[var(--ds-surface-subtle)] px-1 rounded">FirestorePhoneRepository</code>{' '}
            in{' '}
            <code className="font-mono bg-[var(--ds-surface-subtle)] px-1 rounded">
              src/services/phoneRepository.ts
            </code>
            . Direct browser writes are denied in{' '}
            <code className="font-mono bg-[var(--ds-surface-subtle)] px-1 rounded">firestore.rules</code>; all admin
            creates, updates, deletes, and bulk migrations route through Firebase ID-token
            authenticated server endpoints using the Firebase Admin SDK, with{' '}
            <code className="font-mono bg-[var(--ds-surface-subtle)] px-1 rounded">LocalPhoneRepository</code>{' '}
            preserved as fallback.
          </p>
          <pre className="bg-[var(--ds-mobile-drawer-bg)] text-[var(--ds-header-muted)] border border-[var(--ds-header-border)] p-4 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
            {JSON.stringify(FIRESTORE_SCHEMA_BLUEPRINT, null, 2)}
          </pre>
        </div>
      </details>

      {/* Accessible Confirmation Dialog with Focus Trap */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
          aria-describedby="confirm-dialog-desc"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#132248]/55 backdrop-blur-[2px] p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isBusy) setConfirmAction(null);
          }}
        >
          <div
            ref={dialogRef}
            className="bg-[var(--ds-surface)] border border-[var(--ds-border)] rounded-xl max-w-md w-full p-6 shadow-xl"
          >
            <h3 id="confirm-dialog-title" className="font-display text-lg font-bold text-[var(--ds-text)]">
              {confirmAction.type === 'delete'
                ? `Delete ${confirmAction.phone.brand} ${confirmAction.phone.model}?`
                : 'Reset Catalog to Seed Data?'}
            </h3>
            <p id="confirm-dialog-desc" className="mt-2 text-sm text-[var(--ds-text-muted)] leading-relaxed">
              {confirmAction.type === 'delete'
                ? 'This will remove the smartphone from the active catalog. You can restore catalog items later with Migrate All 80 Phones.'
                : 'All 80 default catalog smartphones will be written to the active catalog, skipping any remote records with newer or more complete metadata.'}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                ref={cancelConfirmBtnRef}
                type="button"
                disabled={isBusy}
                onClick={() => setConfirmAction(null)}
                className="px-4 min-h-[44px] text-xs font-medium text-[var(--ds-text-secondary)] bg-[var(--ds-surface-subtle)] hover:bg-[var(--ds-surface-hover)] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={executeConfirmedAction}
                className="px-4 min-h-[44px] text-xs font-medium text-white bg-red-700 hover:bg-red-800 disabled:opacity-50 rounded-lg inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {confirmAction.type === 'delete' ? 'Delete Smartphone' : 'Reset Catalog'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
