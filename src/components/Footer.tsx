import { Download, Loader2 } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/portfolioData';
import type { PortfolioSection } from '../types/portfolio';
import { PixelCatMini } from './CatSticker';

interface FooterProps {
  onSelectSection: (section: PortfolioSection) => void;
  onExportPdf: () => void;
  isExporting: boolean;
}

export function Footer({ onSelectSection, onExportPdf, isExporting }: FooterProps) {
  const navigate = (section: PortfolioSection) => {
    onSelectSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print relative overflow-hidden border-t border-[#1E293B] bg-[#0F172A] text-[#CBD5E1] mt-20">
      <div className="creative-shimmer-line h-[3px] w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-56 rounded-full bg-[#0284C7]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 right-1/4 w-72 h-48 rounded-full bg-[#059669]/12 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-11 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="group flex items-start gap-3.5">
          <span className="creative-pixel-charm w-9 h-9 rounded-lg bg-white ring-2 ring-[#10B981]/30 shadow-[0_0_16px_rgba(16,185,129,0.22)] flex items-center justify-center shrink-0 mt-0.5">
            <PixelCatMini className="w-6 h-6" />
          </span>
          <div className="space-y-1">
            <p className="font-display text-base font-bold tracking-[-0.015em] text-white">
              {STUDENT_PROFILE.fullName}
            </p>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              <span className="font-mono tabular-nums text-[#E2E8F0]">
                {STUDENT_PROFILE.studentId}
              </span>
              <span className="mx-2 text-[#475569]" aria-hidden="true">·</span>
              <span>{STUDENT_PROFILE.major}</span>
              <span className="mx-2 text-[#475569]" aria-hidden="true">·</span>
              <span>{STUDENT_PROFILE.university}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#CBD5E1]">
          <button
            type="button"
            onClick={() => navigate('about')}
            className="hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
          >
            Giới thiệu
          </button>
          <button
            type="button"
            onClick={() => navigate('projects')}
            className="hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
          >
            Dự án (6 Bài)
          </button>
          <button
            type="button"
            onClick={() => navigate('reflection')}
            className="hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
          >
            Tổng kết
          </button>
          <button
            type="button"
            onClick={() => navigate('appendix')}
            className="hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
          >
            Phụ lục
          </button>
          <button
            type="button"
            onClick={onExportPdf}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 font-semibold text-[#34D399] hover:text-[#6EE7B7] disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-wait whitespace-nowrap"
          >
            {isExporting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {isExporting ? 'Đang tạo PDF...' : 'Tải file PDF'}
          </button>
        </div>
      </div>
    </footer>
  );
}
