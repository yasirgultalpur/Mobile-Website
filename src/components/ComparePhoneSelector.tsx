import { Check, ChevronDown, Search, X } from 'lucide-react';
import { KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Smartphone } from '../types/smartphone';
import { formatPkr, getPrimaryVariant } from '../utils/formatters';

export interface DuplicateSlotInfo {
  id: string;
  slotNumber: number;
}

interface ComparePhoneSelectorProps {
  slotIndex: number;
  slotLabel: string;
  selectedPhone?: Smartphone;
  allPhones: Smartphone[];
  otherSelectedPhones: DuplicateSlotInfo[];
  onSelectPhone: (phoneId: string) => void;
  variant?: 'desktop' | 'mobile-two' | 'mobile-three' | 'toolbar-add';
  placeholder?: string;
  className?: string;
}

interface DropdownGeometry {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  triggerWidth: number;
}

export function ComparePhoneSelector({
  slotIndex,
  slotLabel,
  selectedPhone,
  allPhones,
  otherSelectedPhones,
  onSelectPhone,
  variant = 'desktop',
  placeholder,
  className = '',
}: ComparePhoneSelectorProps) {
  const isAddMode = variant === 'toolbar-add';
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [geometry, setGeometry] = useState<DropdownGeometry | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  const duplicateMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of otherSelectedPhones) {
      map.set(item.id, item.slotNumber);
    }
    return map;
  }, [otherSelectedPhones]);

  const filteredPhones = useMemo(() => {
    const raw = searchQuery.trim().toLowerCase();
    if (!raw) {
      return [...allPhones].sort((a, b) => a.popularityRank - b.popularityRank);
    }

    const tokens = raw.split(/\s+/).filter(Boolean);
    const matches: { phone: Smartphone; score: number }[] = [];

    for (const phone of allPhones) {
      const brandLower = phone.brand.toLowerCase();
      const modelLower = phone.model.toLowerCase();
      const fullLower = `${brandLower} ${modelLower}`;
      const haystack = `${fullLower} ${phone.slug.toLowerCase()}`;

      if (!tokens.every((t) => haystack.includes(t))) continue;

      let score = 3;
      if (modelLower === raw || fullLower === raw) {
        score = 0;
      } else if (modelLower.startsWith(raw) || fullLower.startsWith(raw)) {
        score = 1;
      } else if (brandLower.startsWith(raw)) {
        score = 2;
      }
      matches.push({ phone, score });
    }

    matches.sort((a, b) => a.score - b.score || a.phone.popularityRank - b.phone.popularityRank);
    return matches.map((m) => m.phone);
  }, [allPhones, searchQuery]);

  // Keep highlightedIndex pointing to the first selectable item when results change
  useEffect(() => {
    if (!isOpen) return;
    const firstSelectable = filteredPhones.findIndex((p) => !duplicateMap.has(p.id));
    setHighlightedIndex(firstSelectable >= 0 ? firstSelectable : -1);
  }, [filteredPhones, duplicateMap, isOpen]);

  const updateGeometry = () => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const isMobileViewport = viewportW < 768;

    const desiredWidth = isMobileViewport
      ? Math.min(312, viewportW - 24)
      : Math.max(rect.width, 290);
    const width = Math.min(desiredWidth, viewportW - 24);
    const left = Math.min(Math.max(12, rect.left), viewportW - width - 12);

    const spaceBelow = viewportH - rect.bottom - 14;
    const spaceAbove = rect.top - 14;
    const openAbove = spaceBelow < 200 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(160, Math.min(320, openAbove ? spaceAbove : spaceBelow));
    const top = openAbove ? Math.max(12, rect.top - 6 - maxHeight) : rect.bottom + 6;

    setGeometry({
      top,
      left,
      width,
      maxHeight,
      triggerWidth: rect.width,
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    updateGeometry();

    const handleReposition = () => updateGeometry();
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, { capture: true, passive: true });
    return () => {
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, { capture: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (
        containerRef.current?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
      setIsEditing(false);
      setSearchQuery('');
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  const closeSelector = () => {
    setIsOpen(false);
    setIsEditing(false);
    setSearchQuery('');
  };

  const handleChoosePhone = (phone: Smartphone) => {
    if (duplicateMap.has(phone.id)) return;
    onSelectPhone(phone.id);
    closeSelector();
    inputRef.current?.blur();
  };

  const moveHighlight = (delta: 1 | -1) => {
    if (filteredPhones.length === 0) return;
    const total = filteredPhones.length;
    let cursor = highlightedIndex;
    for (let step = 0; step < total; step += 1) {
      cursor =
        cursor < 0
          ? delta > 0
            ? 0
            : total - 1
          : (cursor + delta + total) % total;
      if (!duplicateMap.has(filteredPhones[cursor].id)) {
        setHighlightedIndex(cursor);
        return;
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSelector();
      inputRef.current?.blur();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setIsEditing(true);
      } else {
        moveHighlight(1);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setIsEditing(true);
      } else {
        moveHighlight(-1);
      }
      return;
    }
    if (e.key === 'Enter' && isOpen) {
      if (highlightedIndex >= 0 && highlightedIndex < filteredPhones.length) {
        const candidate = filteredPhones[highlightedIndex];
        if (!duplicateMap.has(candidate.id)) {
          e.preventDefault();
          handleChoosePhone(candidate);
        }
      }
    }
  };

  const selectedDisplayText = selectedPhone
    ? `${selectedPhone.brand} ${selectedPhone.model}`
    : '';

  const inputValue = isAddMode
    ? searchQuery
    : isEditing
    ? searchQuery
    : selectedDisplayText;

  const computedPlaceholder =
    placeholder ??
    (isAddMode
      ? `Search ${slotLabel} to add...`
      : selectedPhone
      ? variant === 'mobile-three'
        ? 'Type model...'
        : `Search ${selectedPhone.model}...`
      : `Search ${slotLabel}...`);

  const heightAndTextClasses =
    variant === 'mobile-three'
      ? 'h-9 pl-6 pr-5 text-[11px]'
      : variant === 'mobile-two'
      ? 'h-10 pl-7 pr-7 text-xs'
      : variant === 'toolbar-add'
      ? 'h-11 pl-9 pr-8 text-xs'
      : 'h-11 pl-8 pr-8 text-xs';

  const surfaceClasses =
    variant === 'toolbar-add'
      ? 'bg-[var(--ds-surface)] border-[var(--ds-border-strong)] text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)]'
      : 'bg-[var(--ds-surface-subtle)] border-[var(--ds-border-strong)] text-[var(--ds-text)] placeholder:text-[var(--ds-text-subtle)]';

  return (
    <div ref={containerRef} className={`relative min-w-0 ${className}`}>
      <Search
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          variant === 'mobile-three'
            ? 'left-1.5 w-3 h-3 text-[var(--ds-text-subtle)]'
            : variant === 'mobile-two'
            ? 'left-2 w-3.5 h-3.5 text-[var(--ds-text-subtle)]'
            : variant === 'toolbar-add'
            ? 'left-3 w-3.5 h-3.5 text-[var(--ds-accent-text)]'
            : 'left-2.5 w-3.5 h-3.5 text-[var(--ds-text-subtle)]'
        }`}
      />

      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-label={`Search and select ${slotLabel}`}
        data-slot-index={slotIndex}
        value={inputValue}
        placeholder={computedPlaceholder}
        onFocus={() => {
          setIsEditing(true);
          setIsOpen(true);
        }}
        onClick={() => {
          if (!isOpen) {
            setIsEditing(true);
            setIsOpen(true);
          }
        }}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          if (!isEditing) setIsEditing(true);
          if (!isOpen) setIsOpen(true);
        }}
        onKeyDown={handleKeyDown}
        className={`w-full min-w-0 rounded-lg border font-medium truncate focus:border-[var(--ds-accent)] focus:ring-2 focus:ring-[var(--ds-accent)]/20 transition-colors ${heightAndTextClasses} ${surfaceClasses}`}
      />

      {isEditing && searchQuery.length > 0 ? (
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Clear ${slotLabel} search`}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setSearchQuery('');
            inputRef.current?.focus();
          }}
          className={`absolute top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded text-[var(--ds-text-subtle)] hover:text-[var(--ds-text)] cursor-pointer ${
            variant === 'mobile-three' ? 'right-0.5 w-5 h-5' : 'right-1.5 w-6 h-6'
          }`}
        >
          <X className="w-3 h-3" />
        </button>
      ) : (
        <ChevronDown
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[var(--ds-text-subtle)] transition-transform ${
            isOpen ? 'rotate-180' : ''
          } ${variant === 'mobile-three' ? 'right-1 w-3 h-3' : 'right-2 w-3.5 h-3.5'}`}
        />
      )}

      {isOpen &&
        geometry &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={dropdownRef}
            id={listboxId}
            role="listbox"
            aria-label={`${slotLabel} suggestions`}
            style={{
              position: 'fixed',
              top: `${geometry.top}px`,
              left: `${geometry.left}px`,
              width: `${geometry.width}px`,
              zIndex: 70,
            }}
            className="bg-[var(--ds-surface)] border border-[var(--ds-border-strong)] rounded-xl shadow-[0_20px_48px_-12px_rgba(7,11,25,0.3)] overflow-hidden flex flex-col"
          >
            {/* Compact helper bar showing active query cleanly on narrow mobile triggers */}
            <div className="px-3 py-2 border-b border-[var(--ds-divider)] bg-[var(--ds-surface-subtle)] flex items-center justify-between gap-2 text-[11px]">
              <span className="font-medium text-[var(--ds-text-secondary)] truncate">
                {geometry.triggerWidth < 170 && searchQuery.trim()
                  ? `${slotLabel}: “${searchQuery.trim()}”`
                  : `${slotLabel} · Search all models`}
              </span>
              {selectedPhone && !isAddMode && (
                <span className="text-[var(--ds-text-subtle)] truncate max-w-[130px]">
                  Current: {selectedPhone.model}
                </span>
              )}
            </div>

            <div
              style={{ maxHeight: `${Math.max(140, geometry.maxHeight - 36)}px` }}
              className="overflow-y-auto divide-y divide-[var(--ds-divider)]"
            >
              {filteredPhones.length === 0 ? (
                <div className="p-4 text-center space-y-2">
                  <p className="text-xs font-semibold text-[var(--ds-text)]">
                    No phones found
                  </p>
                  <p className="text-[11px] text-[var(--ds-text-muted)] leading-relaxed">
                    No smartphones matched “{searchQuery.trim()}”. Try a brand (Samsung, Apple, Xiaomi) or model name.
                  </p>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setSearchQuery('');
                      inputRef.current?.focus();
                    }}
                    className="inline-flex items-center justify-center px-3 min-h-[34px] rounded-md text-[11px] font-medium text-[var(--ds-accent-text)] bg-[var(--ds-accent-soft)] hover:underline cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                filteredPhones.map((phone, idx) => {
                  const duplicateSlot = duplicateMap.get(phone.id);
                  const isDisabled = duplicateSlot !== undefined;
                  const isCurrent = selectedPhone?.id === phone.id;
                  const isHighlighted = idx === highlightedIndex && !isDisabled;
                  const primaryPrice = getPrimaryVariant(phone)?.pricePkr ?? phone.pricePkr;

                  return (
                    <button
                      key={phone.id}
                      type="button"
                      role="option"
                      aria-selected={isCurrent}
                      aria-disabled={isDisabled}
                      disabled={isDisabled}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => {
                        if (!isDisabled) setHighlightedIndex(idx);
                      }}
                      onClick={() => handleChoosePhone(phone)}
                      className={`w-full text-left px-3 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                        isDisabled
                          ? 'opacity-50 cursor-not-allowed bg-[var(--ds-surface-subtle)]/50'
                          : isCurrent || isHighlighted
                          ? 'bg-[var(--ds-accent-soft)] cursor-pointer'
                          : 'hover:bg-[var(--ds-surface-subtle)] cursor-pointer'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--ds-accent-text)]">
                            {phone.brand}
                          </span>
                          {isDisabled && (
                            <span className="text-[10px] font-medium text-[var(--ds-text-subtle)]">
                              · Already in Phone {duplicateSlot}
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-semibold text-[var(--ds-text)] truncate">
                          {phone.brand} {phone.model}
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-1.5">
                        <span className="font-mono tabular-nums text-[11px] font-medium text-[var(--ds-text-muted)]">
                          {formatPkr(primaryPrice)}
                        </span>
                        {isCurrent && (
                          <Check className="w-3.5 h-3.5 text-[var(--ds-accent-text)] shrink-0" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
