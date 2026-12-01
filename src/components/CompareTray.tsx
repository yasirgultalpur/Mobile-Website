import { ArrowLeftRight, X } from 'lucide-react';
import { Smartphone } from '../types/smartphone';

interface CompareTrayProps {
  phones: Smartphone[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onOpenCompare: () => void;
}

export function CompareTray({ phones, onRemove, onClear, onOpenCompare }: CompareTrayProps) {
  if (phones.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Phone comparison tray"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#0F172A] text-white border-t border-[#1E293B] shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[60px] py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 overflow-x-auto">
          <span className="text-xs font-medium text-[#CBD5E1] whitespace-nowrap shrink-0 hidden sm:inline">
            Compare ({phones.length}/3):
          </span>
          {phones.map((phone) => (
            <div
              key={phone.id}
              className="inline-flex items-center gap-1 bg-[#1E293B] pl-3 pr-0.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0"
            >
              <span className="truncate max-w-[100px] sm:max-w-[160px]">
                {phone.brand} {phone.model}
              </span>
              <button
                type="button"
                onClick={() => onRemove(phone.id)}
                aria-label={`Remove ${phone.model} from comparison`}
                className="inline-flex items-center justify-center w-11 h-11 rounded text-[#CBD5E1] hover:text-white hover:bg-[#334155] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onClear}
            className="hidden sm:inline-flex items-center justify-center px-3.5 min-h-[44px] text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer whitespace-nowrap rounded-md"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onOpenCompare}
            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] text-xs font-semibold bg-[#047857] hover:bg-[#059669] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Compare Now
          </button>
        </div>
      </div>
    </div>
  );
}
