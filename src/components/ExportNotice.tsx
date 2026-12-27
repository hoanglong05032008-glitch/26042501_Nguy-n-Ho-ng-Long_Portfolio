import { AlertCircle, CheckCircle2, Loader2, RotateCcw, X } from 'lucide-react';

export interface ExportNoticeState {
  status: 'loading' | 'success' | 'error';
  message: string;
}

interface ExportNoticeProps {
  notice: ExportNoticeState;
  onRetry: () => void;
  onClose: () => void;
}

export function ExportNotice({ notice, onRetry, onClose }: ExportNoticeProps) {
  return (
    <div
      role={notice.status === 'error' ? 'alert' : 'status'}
      aria-live={notice.status === 'error' ? 'assertive' : 'polite'}
      className="export-notice no-print fixed bottom-5 right-5 left-5 sm:left-auto z-50 sm:max-w-sm flex flex-col gap-3 rounded-xl border border-[#1E293B] bg-[#0F172A] p-4 text-white shadow-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          {notice.status === 'loading' && (
            <Loader2 className="w-4 h-4 text-[#38BDF8] animate-spin shrink-0 mt-0.5" aria-hidden="true" />
          )}
          {notice.status === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          {notice.status === 'error' && (
            <AlertCircle className="w-4 h-4 text-[#F87171] shrink-0 mt-0.5" aria-hidden="true" />
          )}

          <div className="space-y-1">
            <p
              className={`text-xs font-bold ${
                notice.status === 'error'
                  ? 'text-[#FCA5A5]'
                  : notice.status === 'success'
                    ? 'text-[#34D399]'
                    : 'text-[#38BDF8]'
              }`}
            >
              {notice.status === 'loading'
                ? 'Đang tạo file PDF...'
                : notice.status === 'success'
                  ? 'Tải file PDF thành công'
                  : 'Không thể xuất file PDF'}
            </p>
            <p className="text-xs text-[#E2E8F0] leading-relaxed">{notice.message}</p>
          </div>
        </div>

        {notice.status !== 'loading' && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thông báo tải PDF"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-[#1E293B] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {notice.status === 'error' && (
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Thử lại
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}
    </div>
  );
}
