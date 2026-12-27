import { ImagePlus, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ImageSlot, UploadedImageRecord } from '../types/portfolio';
import { validateUploadedImage } from '../utils/portfolioLogic';
import { PixelCatMini } from './CatSticker';

interface LightboxModalProps {
  slot: ImageSlot | null;
  record?: UploadedImageRecord;
  onUpload: (slotId: string, record: UploadedImageRecord) => void;
  onClose: () => void;
}

export function LightboxModal({ slot, record, onUpload, onClose }: LightboxModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!slot) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [slot, onClose]);

  if (!slot) return null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = '';
    const check = validateUploadedImage(file);
    if (!check.valid) return;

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
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 backdrop-blur-xs p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${slot.figureLabel}: ${slot.title}`}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-[#CBD5E1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 bg-[#0F172A] text-white">
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-7 h-7 rounded-md bg-white flex items-center justify-center shrink-0 mt-0.5">
              <PixelCatMini className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#94A3B8]">
                <span className="font-semibold text-[#34D399]">{slot.figureLabel}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="font-mono break-all text-[#CBD5E1]">{slot.sourceFile}</span>
              </p>
              <h3 className="text-base font-bold text-white mt-0.5">{slot.title}</h3>
              {slot.description && (
                <p className="text-xs text-[#CBD5E1] mt-1">{slot.description}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại xem ảnh"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-[#1E293B] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={handleFileChange}
          aria-label={`Chọn tệp ảnh cho ${slot.figureLabel}: ${slot.title}`}
        />

        <div className="bg-[#F8FAFC] p-6 flex flex-col items-center justify-center max-h-[75vh] overflow-auto gap-4">
          {record ? (
            <img
              src={record.dataUrl}
              alt={`${slot.figureLabel} — ${slot.title}`}
              className="max-w-full max-h-[62vh] object-contain rounded-lg border border-[#E2E8F0] bg-white"
            />
          ) : (
            <div className="w-full py-12 rounded-xl border border-dashed border-[#CBD5E1] bg-white flex flex-col items-center justify-center gap-3 text-center px-6">
              <div className="w-12 h-12 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                <ImagePlus className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-[#0F172A]">{slot.title}</p>
              <p className="text-xs font-mono text-[#64748B] break-all max-w-full">
                {slot.sourceFile}
              </p>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                Chèn ảnh minh họa
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
