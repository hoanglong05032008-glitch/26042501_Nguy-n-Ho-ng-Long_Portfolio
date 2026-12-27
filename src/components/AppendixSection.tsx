import { APPENDIX_MODULES, APPENDIX_SOURCE } from '../data/portfolioData';
import { CatSticker } from './CatSticker';
import { SubmissionLinkBox } from './SubmissionLinkBox';

interface AppendixSectionProps {
  submissionUrl: string;
  onSaveSubmissionLink: (itemId: string, url: string) => void;
}

export function AppendixSection({ submissionUrl, onSaveSubmissionLink }: AppendixSectionProps) {
  return (
    <div className="space-y-8">
      <div className="creative-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DCE3EC] pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0284C7]">
            <span className="creative-pulse-dot" aria-hidden="true" />
            Học liệu mở rộng
          </p>
          <h2 className="creative-title-accent font-display text-3xl sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight block">
            Phụ lục: IELTS 5.5 → 6.5 &amp; AI cá nhân hóa
          </h2>
          <p className="text-xs font-mono text-[#64748B] break-all">{APPENDIX_SOURCE}</p>
        </div>
        <div className="hidden md:flex shrink-0 items-center justify-center rounded-xl bg-white border border-[#DCE3EC] p-2.5 shadow-[0_8px_22px_-10px_rgba(2,132,199,0.2)] ring-1 ring-[#0284C7]/10 creative-float-slow">
          <CatSticker
            name="realStudy"
            alt="Mèo cam ngồi cạnh sổ tay minh họa phần phụ lục"
            className="w-28 h-20 creative-cat-photo-hover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {APPENDIX_MODULES.map((module) => (
          <article
            key={module.title}
            className="print-avoid-break creative-reveal creative-card-glow rounded-2xl border border-[#DCE3EC] border-t-2 border-t-[#0284C7] bg-white p-6 sm:p-7 space-y-4 shadow-[0_6px_18px_-10px_rgba(15,23,42,0.09)] hover:-translate-y-0.5"
          >
            <div className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.07em] font-bold text-[#0284C7]">
                {module.moduleName}
              </p>
              <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#0F172A] leading-snug">
                {module.title}
              </h3>
            </div>
            <p className="text-sm text-[#334155] leading-[1.68]">{module.focus}</p>
            <ul className="space-y-2 pt-3.5 border-t border-[#E2E8F0] text-sm text-[#334155] leading-[1.65]">
              {module.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <SubmissionLinkBox
        itemId="appendix"
        itemLabel="Phụ lục (Học liệu mở rộng IELTS)"
        savedUrl={submissionUrl}
        onSave={onSaveSubmissionLink}
      />
    </div>
  );
}
