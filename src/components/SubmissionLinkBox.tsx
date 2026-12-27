import { ExternalLink, Link2, Pencil, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  isSafeExternalUrl,
  normalizeAndValidateSubmissionUrl,
} from '../utils/portfolioLogic';

interface SubmissionLinkBoxProps {
  itemId: string;
  itemLabel: string;
  savedUrl: string;
  onSave: (itemId: string, url: string) => void;
}

export function SubmissionLinkBox({
  itemId,
  itemLabel,
  savedUrl,
  onSave,
}: SubmissionLinkBoxProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftUrl, setDraftUrl] = useState(savedUrl);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraftUrl(savedUrl);
  }, [savedUrl]);

  const hasValidLink = Boolean(savedUrl && isSafeExternalUrl(savedUrl));

  const handleOpenEdit = () => {
    setDraftUrl(savedUrl);
    setError(null);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraftUrl(savedUrl);
    setError(null);
    setIsEditing(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = normalizeAndValidateSubmissionUrl(draftUrl);
    if (!check.valid) {
      setError(check.reason ?? 'Đường link không hợp lệ.');
      return;
    }
    setError(null);
    onSave(itemId, check.url);
    setIsEditing(false);
  };

  const handleClear = () => {
    setError(null);
    setDraftUrl('');
    onSave(itemId, '');
    setIsEditing(false);
  };

  return (
    <div className="print-avoid-break creative-card-glow rounded-xl border border-[#CBD5E1] border-l-[3px] border-l-[#0284C7] bg-gradient-to-r from-[#F8FAFC] to-white p-4 sm:p-5 space-y-3 shadow-[0_3px_12px_-6px_rgba(15,23,42,0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F172A]">
          <Link2 className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
          <span>Đường link bài làm / Minh chứng</span>
        </div>

        {!isEditing && (
          <div className="no-print export-hide flex flex-wrap items-center gap-2">
            {hasValidLink && (
              <a
                href={savedUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Mở bài làm ${itemLabel}`}
                className="creative-btn-shine inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#059669] to-[#047857] hover:from-[#10B981] hover:to-[#059669] rounded-lg shadow-[0_4px_12px_-4px_rgba(5,150,105,0.5)] transition-all whitespace-nowrap"
              >
                Mở bài làm
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={handleOpenEdit}
              aria-label={`Sửa / Gắn link cho ${itemLabel}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              Sửa / Gắn link
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="no-print export-hide space-y-2.5" noValidate>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <label htmlFor={`submission-link-${itemId}`} className="sr-only">
              URL bài làm cho {itemLabel}
            </label>
            <input
              id={`submission-link-${itemId}`}
              type="url"
              value={draftUrl}
              onChange={(e) => {
                setDraftUrl(e.target.value);
                if (error) setError(null);
              }}
              aria-label={`Đường link bài làm cho ${itemLabel}`}
              autoFocus
              className="flex-1 px-3 py-2 text-sm font-mono bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                aria-label={`Lưu link cho ${itemLabel}`}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Lưu
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-3 py-2 text-xs font-medium text-[#475569] bg-white border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Hủy
              </button>
              {savedUrl && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={`Xóa link của ${itemLabel}`}
                  className="inline-flex items-center justify-center w-9 h-9 text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEE2E2] rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
          {error && (
            <p className="text-xs font-medium text-[#DC2626]" role="alert">
              {error}
            </p>
          )}
        </form>
      ) : hasValidLink ? (
        <div className="text-xs sm:text-[13px] font-mono break-all">
          <a
            href={savedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="print-no-url-suffix text-[#0284C7] underline underline-offset-2 hover:text-[#0369A1]"
          >
            {savedUrl}
          </a>
        </div>
      ) : (
        <p className="text-xs text-[#64748B]">Chưa gắn liên kết</p>
      )}
    </div>
  );
}
