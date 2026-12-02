import { User } from 'firebase/auth';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileJson,
  Loader2,
  Pencil,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BRANDS, isFirestoreBrandWhitelisted } from '../../data/brands';
import { DiscoveryCandidate, DiscoverySourceRef, Smartphone } from '../../types/smartphone';
import {
  findDuplicateMatches,
  normalizeDiscoveryCandidates,
} from '../../utils/discoveryNormalization';
import { formatPkr, getPrimaryVariant } from '../../utils/formatters';

interface PhoneDiscoveryPanelProps {
  authUser: User | null;
  existingPhones: Smartphone[];
  candidates: DiscoveryCandidate[];
  isBusy: boolean;
  onAddCandidates: (next: DiscoveryCandidate[]) => void;
  onUpdateDecision: (draftId: string, decision: DiscoveryCandidate['decision']) => void;
  onLoadIntoEditor: (candidate: DiscoveryCandidate) => void;
  onApproveCandidate: (candidate: DiscoveryCandidate) => Promise<void>;
  onClearQueue: () => void;
}

export function PhoneDiscoveryPanel({
  authUser,
  existingPhones,
  candidates,
  isBusy,
  onAddCandidates,
  onUpdateDecision,
  onLoadIntoEditor,
  onApproveCandidate,
  onClearQueue,
}: PhoneDiscoveryPanelProps) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [brandHint, setBrandHint] = useState('auto');
  const [isDiscovering, setIsDiscovering] = useState(false);
  const [discoveryError, setDiscoveryError] = useState<string | null>(null);
  const [discoveryModelUsed, setDiscoveryModelUsed] = useState<string | null>(null);

  const [manualOpen, setManualOpen] = useState(false);
  const [manualJson, setManualJson] = useState('');
  const [manualError, setManualError] = useState<string | null>(null);

  const handleRunDiscovery = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed.length < 2 || isDiscovering) return;

    if (!authUser) {
      setDiscoveryError(
        'Administrator Firebase sign-in is required before calling the live discovery endpoint.'
      );
      setPanelOpen(true);
      return;
    }

    setDiscoveryError(null);
    setIsDiscovering(true);
    setPanelOpen(true);

    try {
      const idToken = await authUser.getIdToken();
      const response = await fetch('/api/admin/discover-phones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          query: trimmed,
          brandHint: brandHint === 'auto' ? undefined : brandHint,
        }),
      });

      const data = (await response.json()) as {
        candidates?: unknown[];
        groundingSources?: DiscoverySourceRef[];
        error?: string;
        model?: string;
      };

      if (!response.ok) {
        setDiscoveryError(
          data.error || `Discovery request failed (HTTP ${response.status}).`
        );
        return;
      }

      const groundingSources = Array.isArray(data.groundingSources) ? data.groundingSources : [];
      const normalized = normalizeDiscoveryCandidates(
        data.candidates ?? [],
        existingPhones,
        groundingSources,
        { mode: 'ai' }
      );

      if (normalized.length === 0) {
        setDiscoveryError(
          'Discovery returned data that could not be normalized into the Specora smartphone schema.'
        );
        return;
      }

      setDiscoveryModelUsed(data.model ?? 'gemini-4-hydrogen');
      onAddCandidates(normalized);
      setQuery('');
    } catch (error) {
      setDiscoveryError(
        error instanceof Error
          ? error.message
          : 'Unable to reach discovery backend route (/api/admin/discover-phones).'
      );
    } finally {
      setIsDiscovering(false);
    }
  };

  const handleNormalizeManualJson = () => {
    setManualError(null);
    const trimmed = manualJson.trim();
    if (!trimmed) {
      setManualError('Paste a JSON smartphone object or array to normalize.');
      return;
    }

    try {
      const parsed: unknown = JSON.parse(trimmed);
      const normalized = normalizeDiscoveryCandidates(parsed, existingPhones, [], {
        mode: 'manual-json',
      });
      if (normalized.length === 0) {
        setManualError(
          'No valid smartphone objects found. Ensure each entry includes a model name (and optional specs/price).'
        );
        return;
      }
      onAddCandidates(normalized);
      setManualJson('');
      setManualOpen(false);
    } catch {
      setManualError('Invalid JSON syntax. Please check braces, quotes, and commas.');
    }
  };

  const pendingCount = candidates.filter((c) => c.decision === 'pending').length;
  const approvedCount = candidates.filter((c) => c.decision === 'approved').length;

  return (
    <section
      aria-labelledby="discovery-panel-heading"
      className="mt-6 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden"
    >
      <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <Sparkles className="w-4 h-4 text-[#047857] shrink-0" />
            <h2 id="discovery-panel-heading">AI-Assisted Smartphone Discovery &amp; Review Queue</h2>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed max-w-3xl">
            Research new models using live Google Search grounding, normalize specs into the Specora
            schema, check for catalog duplicates, and verify missing fields. Drafts always require
            explicit admin review before publishing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {candidates.length > 0 && (
            <span className="text-xs font-mono tabular-nums text-[#334155]">
              {pendingCount} pending · {approvedCount} approved
            </span>
          )}
          <button
            type="button"
            onClick={() => setPanelOpen((prev) => !prev)}
            aria-expanded={panelOpen}
            className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs font-medium text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg cursor-pointer whitespace-nowrap"
          >
            <span>{panelOpen ? 'Hide Discovery Tool' : 'Open Discovery Tool'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${panelOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {panelOpen && (
        <div className="border-t border-[#E2E8F0] p-5 bg-[#F8F9FA] space-y-5">
          {/* Live Search-Grounded Discovery Form */}
          <form onSubmit={handleRunDiscovery} className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. HONOR 400 Pro Pakistan price, Samsung Galaxy A36 5G..."
                aria-label="Smartphone model query for AI discovery"
                className="w-full h-11 pl-10 pr-3.5 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A] placeholder:text-[#64748B]"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={brandHint}
                onChange={(e) => setBrandHint(e.target.value)}
                aria-label="Optional brand hint"
                className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-lg text-sm text-[#0F172A]"
              >
                <option value="auto">Brand: Auto-detect</option>
                {BRANDS.map((b) => (
                  <option key={b.slug} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <button
                type="submit"
                disabled={isDiscovering || query.trim().length < 2}
                className="flex-1 min-h-[44px] px-4 bg-[#047857] hover:bg-[#065F46] disabled:opacity-50 text-white text-xs font-medium rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {isDiscovering ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Researching...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Run Live Discovery
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setManualOpen((prev) => !prev)}
                aria-expanded={manualOpen}
                title="Normalize structured spec JSON manually"
                className="min-h-[44px] px-3 bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-[#334155] text-xs font-medium rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileJson className="w-3.5 h-3.5" />
                JSON
              </button>
            </div>
          </form>

          {/* Error Banner */}
          {discoveryError && (
            <div
              role="alert"
              className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg flex items-start justify-between gap-3 text-xs text-red-900"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{discoveryError}</span>
              </div>
              <button
                type="button"
                onClick={() => setDiscoveryError(null)}
                aria-label="Dismiss discovery error"
                className="p-1 rounded hover:bg-red-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Manual Spec JSON Normalization Drawer */}
          {manualOpen && (
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Manual Spec JSON Normalization &amp; Duplicate Audit
                </span>
                <button
                  type="button"
                  onClick={() => setManualOpen(false)}
                  className="text-xs text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  Close
                </button>
              </div>
              <p className="text-xs text-[#475569]">
                Paste a raw smartphone JSON object, array, or{' '}
                <code className="font-mono bg-[#F1F5F9] px-1 rounded">
                  {'{ "candidates": [...] }'}
                </code>{' '}
                to normalize specs and run duplicate/missing-field checks before editing.
              </p>
              <textarea
                rows={5}
                value={manualJson}
                onChange={(e) => setManualJson(e.target.value)}
                placeholder='{"brand": "HONOR", "model": "400 Pro", "pricePkr": 189999, "ptaStatus": "Official PTA", "specs": { ... }}'
                className="w-full p-3 bg-[#F8F9FA] border border-[#CBD5E1] rounded-lg font-mono text-xs text-[#0F172A]"
              />
              {manualError && <p className="text-xs text-red-700 font-medium">{manualError}</p>}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNormalizeManualJson}
                  className="px-4 min-h-[44px] text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg cursor-pointer"
                >
                  Normalize &amp; Queue for Review
                </button>
              </div>
            </div>
          )}

          {/* Review Queue */}
          {candidates.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-[#0F172A]">
                  Staged Candidates ({candidates.length})
                  {discoveryModelUsed && (
                    <span className="ml-2 font-normal text-[#475569]">
                      · Search-grounded via {discoveryModelUsed}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClearQueue}
                  className="min-h-[36px] px-2.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                >
                  Clear Queue
                </button>
              </div>

              <div className="space-y-3">
                {candidates.map((candidate) => {
                  const { phone } = candidate;
                  const primaryVariant = getPrimaryVariant(phone);
                  const liveDuplicates = findDuplicateMatches(phone, existingPhones);
                  const hasBlockingDuplicate = liveDuplicates.some(
                    (d) => d.matchReason === 'exact-id' || d.matchReason === 'exact-slug'
                  );
                  const priceUnverified = phone.verification?.priceStatus === 'unverified';
                  const firestoreEligible = isFirestoreBrandWhitelisted(phone.brand);

                  return (
                    <article
                      key={candidate.draftId}
                      className={`bg-white border rounded-xl p-4 sm:p-5 space-y-3 ${
                        candidate.decision === 'approved'
                          ? 'border-[#047857]/40'
                          : candidate.decision === 'rejected'
                          ? 'border-[#CBD5E1] opacity-65'
                          : 'border-[#E2E8F0]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                            <span className="font-semibold text-[#047857]">{phone.brand}</span>
                            <span aria-hidden="true">·</span>
                            <span>{phone.ptaStatus}</span>
                            <span aria-hidden="true">·</span>
                            <span>{phone.specs.connectivity.network}</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={
                                candidate.confidence === 'high'
                                  ? 'text-[#047857] font-medium'
                                  : candidate.confidence === 'medium'
                                  ? 'text-amber-700 font-medium'
                                  : 'text-red-700 font-medium'
                              }
                            >
                              Confidence: {candidate.confidence}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#0F172A]">
                              Status: {candidate.decision}
                            </span>
                          </div>

                          <h3 className="font-display text-base font-bold text-[#0F172A]">
                            {phone.brand} {phone.model}
                          </h3>
                          <p className="text-xs font-mono text-[#64748B] tabular-nums">
                            /{phone.slug} · {primaryVariant?.label} ·{' '}
                            {phone.specs.performance.chipset} · {phone.specs.battery.capacityMah} mAh
                          </p>
                        </div>

                        <div className="sm:text-right shrink-0">
                          <div className="font-mono tabular-nums text-base font-bold text-[#0F172A]">
                            {priceUnverified ? 'PKR Unverified' : formatPkr(phone.pricePkr)}
                          </div>
                          <div className="text-[11px] text-[#475569]">
                            {firestoreEligible
                              ? 'Routes to Cloud Firestore'
                              : 'Routes to Local Pakistan Directory'}
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-[#334155] leading-relaxed">
                        {candidate.verificationNotes}
                      </p>

                      {liveDuplicates.length > 0 && (
                        <div className="px-3 py-2.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 space-y-1">
                          <div className="font-semibold flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            <span>Potential Catalog Duplicate Detected</span>
                          </div>
                          <ul className="list-disc pl-5 space-y-0.5">
                            {liveDuplicates.map((dup) => (
                              <li key={`${dup.id}-${dup.matchReason}`}>
                                {dup.brand} {dup.model} (/{dup.slug}) —{' '}
                                <span className="font-mono">{dup.matchReason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {candidate.missingFields.length > 0 && (
                        <div className="px-3 py-2.5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg text-xs text-[#475569]">
                          <strong className="font-semibold text-[#0F172A]">
                            Missing or Unverified Fields:
                          </strong>{' '}
                          {candidate.missingFields.join(' · ')}
                        </div>
                      )}

                      {candidate.sources.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <span className="text-[#64748B]">Grounded Sources:</span>
                          {candidate.sources.slice(0, 6).map((src) => (
                            <a
                              key={src.uri}
                              href={src.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#047857] hover:text-[#065F46] underline underline-offset-2"
                            >
                              <span className="truncate max-w-[200px]">{src.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          ))}
                        </div>
                      )}

                      <div className="pt-2 border-t border-[#F1F5F9] flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => onLoadIntoEditor(candidate)}
                          className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Load into Editor &amp; Verify
                        </button>

                        <button
                          type="button"
                          disabled={
                            isBusy ||
                            candidate.decision === 'approved' ||
                            hasBlockingDuplicate ||
                            priceUnverified
                          }
                          title={
                            priceUnverified
                              ? 'Enter verified PKR price in the editor before publishing.'
                              : hasBlockingDuplicate
                              ? 'Duplicate ID/slug already exists in catalog. Load into editor to review or rename.'
                              : 'Approve and save directly to catalog'
                          }
                          onClick={() => onApproveCandidate(candidate)}
                          className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-white bg-[#047857] hover:bg-[#065F46] disabled:opacity-45 rounded-lg cursor-pointer whitespace-nowrap"
                        >
                          {candidate.decision === 'approved' ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Approved &amp; Saved
                            </>
                          ) : (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Approve &amp; Save
                            </>
                          )}
                        </button>

                        {candidate.decision !== 'approved' && (
                          <button
                            type="button"
                            disabled={isBusy || candidate.decision === 'rejected'}
                            onClick={() => onUpdateDecision(candidate.draftId, 'rejected')}
                            className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 disabled:opacity-45 rounded-lg cursor-pointer whitespace-nowrap"
                          >
                            <X className="w-3.5 h-3.5" />
                            {candidate.decision === 'rejected' ? 'Rejected' : 'Reject'}
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
