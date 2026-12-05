import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

interface FeedbackBannerProps {
  tone: 'success' | 'error';
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

export const FeedbackBanner: React.FC<FeedbackBannerProps> = ({
  tone,
  message,
  actionLabel,
  onAction,
  onDismiss,
}) => {
  const isSuccess = tone === 'success';

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-sm sm:text-base ${
        isSuccess
          ? 'border-[#22C55E]/40 bg-[#132218] text-[#ECFDF3]'
          : 'border-[#EF4444]/40 bg-[#261414] text-[#FEE2E2]'
      }`}
    >
      <div className="flex items-center gap-3">
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-5 w-5 shrink-0 text-[#F87171]" aria-hidden="true" />
        )}
        <span className="font-medium">{message}</span>
      </div>

      <div className="flex items-center gap-2">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="min-h-[40px] rounded-lg bg-[#22C55E] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#05130A] hover:bg-[#16A34A] transition-colors whitespace-nowrap cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            aria-label="Dismiss"
            onClick={onDismiss}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-current/75 hover:bg-white/10 hover:text-current cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
