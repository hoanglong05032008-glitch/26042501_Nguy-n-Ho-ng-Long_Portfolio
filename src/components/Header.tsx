import { Download, Loader2 } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { STUDENT_PROFILE } from '../data/portfolioData';
import type { PortfolioSection } from '../types/portfolio';
import { PixelCatMini } from './CatSticker';

interface HeaderProps {
  activeSection: PortfolioSection;
  onSelectSection: (section: PortfolioSection) => void;
  onExportPdf: () => void;
  isExporting: boolean;
}

const NAV_ITEMS: { id: PortfolioSection; label: string }[] = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án (6 Bài)' },
  { id: 'reflection', label: 'Tổng kết' },
  { id: 'appendix', label: 'Phụ lục' },
];

export function Header({ activeSection, onSelectSection, onExportPdf, isExporting }: HeaderProps) {
  const headerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeight = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty('--header-height', `${h}px`);
      }
    };

    updateHeight();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateHeight) : null;
    observer?.observe(el);
    window.addEventListener('resize', updateHeight);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  const handleNavClick = (section: PortfolioSection) => {
    onSelectSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className="no-print fixed top-0 left-0 right-0 z-40 m-0 p-0 bg-[#0F172A]/96 backdrop-blur-md border-b border-[#1E293B] shadow-[0_10px_30px_-14px_rgba(15,23,42,0.55)] text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 py-2.5 lg:py-3">
        {/* Desktop 1-row flex / Mobile top row */}
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Left: Pixel cat icon + student name + single-line metadata subtitle */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('about');
            }}
            className="group flex items-center gap-2.5 sm:gap-3 min-w-0 hover:opacity-95 transition-opacity"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white ring-2 ring-[#10B981]/30 shadow-[0_0_14px_rgba(16,185,129,0.2)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              <PixelCatMini className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            <div className="min-w-0 flex flex-col justify-center">
              <span className="font-display text-sm sm:text-[15px] font-bold tracking-[-0.015em] text-white leading-tight whitespace-nowrap truncate group-hover:text-[#38BDF8] transition-colors">
                {STUDENT_PROFILE.fullName}
              </span>
              {/* Desktop single-line subtitle (no orphan "Hà Nội" wrap) */}
              <p className="hidden lg:block text-[11px] xl:text-[11.5px] text-[#94A3B8] leading-snug whitespace-nowrap truncate mt-0.5">
                <span className="font-mono tabular-nums text-[#E2E8F0]">
                  {STUDENT_PROFILE.studentId}
                </span>
                <span className="mx-1.5 text-[#475569]" aria-hidden="true">·</span>
                <span>{STUDENT_PROFILE.major}</span>
                <span className="mx-1.5 text-[#475569]" aria-hidden="true">·</span>
                <span>{STUDENT_PROFILE.university}</span>
              </p>
            </div>
          </a>

          {/* Right (Desktop): 4 nav items + compact pill PDF button on 1 straight row */}
          <div className="flex items-center gap-3 xl:gap-5 shrink-0">
            <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-4 xl:gap-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#34D399] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#10B981]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onExportPdf}
              disabled={isExporting}
              className="creative-btn-shine inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white bg-gradient-to-r from-[#059669] to-[#047857] hover:from-[#10B981] hover:to-[#059669] disabled:opacity-70 rounded-full shadow-[0_6px_18px_-4px_rgba(5,150,105,0.62)] ring-1 ring-white/15 transition-all whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              {isExporting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isExporting ? 'Đang tạo PDF...' : 'Tải file PDF'}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Narrow tablet subtitle + horizontal nav row (clean 2-tier layout) */}
        <div className="lg:hidden mt-2 pt-2 border-t border-[#1E293B]/90 flex flex-col gap-1.5">
          <p className="text-[11px] text-[#94A3B8] leading-snug flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span className="font-mono tabular-nums text-[#E2E8F0] whitespace-nowrap">
              {STUDENT_PROFILE.studentId}
            </span>
            <span className="text-[#475569]" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{STUDENT_PROFILE.major}</span>
            <span className="text-[#475569]" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{STUDENT_PROFILE.university}</span>
          </p>

          <nav
            aria-label="Điều hướng di động"
            className="table-scroll-smooth flex items-center gap-1.5 overflow-x-auto pb-0.5 -mx-1 px-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#10B981]/18 text-[#34D399] ring-1 ring-[#10B981]/40'
                      : 'text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Subtle accent edge moved to bottom so top edge sits completely flush at y=0 */}
      <div className="creative-shimmer-line h-[2px] w-full" aria-hidden="true" />
    </header>
  );
}
