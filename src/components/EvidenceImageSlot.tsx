import { Eye, ImagePlus, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ImageSlot, UploadedImageRecord } from '../types/portfolio';
import { validateUploadedImage } from '../utils/portfolioLogic';

interface EvidenceImageSlotProps {
  slot: ImageSlot;
  record?: UploadedImageRecord;
  onUpload: (slotId: string, record: UploadedImageRecord) => void;
  onRemove: (slotId: string) => void;
  onInspect: (slot: ImageSlot) => void;
}

export function EvidenceImageSlot({
  slot,
  record,
  onUpload,
  onRemove,
  onInspect,
}: EvidenceImageSlotProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  const aspectClass =
    slot.aspect === '3:4'
      ? 'aspect-[3/4] max-w-sm mx-auto'
      : slot.aspect === '4:3'
        ? 'aspect-[4/3]'
        : 'aspect-[16/9]';

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = '';

    const check = validateUploadedImage(file);
    if (!check.valid) {
      setError(check.reason ?? 'Tệp hình ảnh không hợp lệ.');
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(slot.id, {
          dataUrl: reader.result,
          fileName: file.name,
          updatedAt: Date.now(),
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <figure className="print-avoid-break h-full rounded-xl border border-[#DCE3EC] bg-white overflow-hidden shadow-[0_4px_14px_-8px_rgba(15,23,42,0.09)] flex flex-col justify-between">
      <div className="px-4 py-3.5 border-b border-[#E2E8F0] bg-[#F8FAFC]/60 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
            <span className="font-semibold text-[#0284C7]">{slot.figureLabel}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="font-mono text-[11px] text-[#64748B] truncate max-w-[240px] sm:max-w-sm">
              {slot.sourceFile}
            </span>
          </div>
          <figcaption className="text-sm font-bold tracking-[-0.01em] text-[#0F172A] leading-snug">
            {slot.title}
          </figcaption>
          {slot.description && (
            <p className="text-xs text-[#475569] leading-relaxed">{slot.description}</p>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={handleFileChange}
          aria-label={`Chọn tệp ảnh cho ${slot.figureLabel}: ${slot.title}`}
        />

        <div className="no-print flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            aria-label={`${record ? 'Đổi ảnh' : 'Chèn ảnh'} cho ${slot.figureLabel}: ${slot.title}`}
          >
            {record ? (
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {record ? 'Đổi ảnh' : 'Chèn ảnh'}
          </button>
          {record && (
            <button
              type="button"
              onClick={() => onRemove(slot.id)}
              className="inline-flex items-center justify-center w-8 h-8 text-[#64748B] hover:text-[#DC2626] hover:bg-[#FEE2E2] rounded-lg transition-colors cursor-pointer"
              aria-label={`Xóa ảnh khỏi ${slot.figureLabel}: ${slot.title}`}
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="p-3 bg-[#F8FAFC] flex-1 flex flex-col justify-between gap-2.5">
        {record ? (
          <div className="rounded-lg overflow-hidden border border-[#E2E8F0] bg-white">
            <img
              src={record.dataUrl}
              alt={`${slot.figureLabel} — ${slot.title}`}
              className="w-full max-h-[420px] object-contain mx-auto block"
            />
          </div>
        ) : (
          <div
            className={`w-full ${aspectClass} rounded-lg border border-dashed border-[#CBD5E1] hover:border-[#0284C7]/60 bg-white flex flex-col items-center justify-center gap-2.5 px-5 text-center transition-colors`}
          >
            <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0284C7] ring-1 ring-[#BAE6FD] flex items-center justify-center">
              <ImagePlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold text-[#0F172A] leading-snug">{slot.title}</p>
            <p className="text-[11px] font-mono text-[#64748B] break-all max-w-full">
              {slot.sourceFile}
            </p>
          </div>
        )}

        <div className="no-print flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspect(slot)}
            aria-label={`Xem ảnh minh họa ${slot.figureLabel}: ${slot.title}`}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0284C7] bg-[#E0F2FE] hover:bg-[#BAE6FD] rounded-lg transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Xem ảnh minh họa
          </button>
        </div>

        {error && (
          <p className="text-xs font-medium text-[#DC2626]" role="alert">
            {error}
          </p>
        )}
      </div>
    </figure>
  );
}
