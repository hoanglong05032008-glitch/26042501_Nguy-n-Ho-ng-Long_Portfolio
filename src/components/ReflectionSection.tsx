import { REFLECTION_DATA } from '../data/portfolioData';
import { CatSticker, PixelCatMini } from './CatSticker';

export function ReflectionSection() {
  return (
    <div className="space-y-10">
      <div className="creative-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DCE3EC] pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0284C7]">
            <span className="creative-pulse-dot" aria-hidden="true" />
            Nhìn lại hành trình học phần
          </p>
          <h2 className="creative-title-accent font-display text-3xl sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight block">
            Trang Tổng Kết
          </h2>
        </div>
        <div className="hidden md:flex shrink-0 items-center justify-center rounded-xl bg-white border border-[#DCE3EC] p-2.5 shadow-[0_8px_22px_-10px_rgba(2,132,199,0.2)] ring-1 ring-[#0284C7]/10 creative-float">
          <CatSticker
            name="pixelCoding"
            alt="Sticker mèo pixel art 8-bit gõ laptop ở trang tổng kết"
            className="w-20 h-20 creative-pixel-charm"
          />
        </div>
      </div>

      {/* 01. Trải nghiệm & cảm nhận cá nhân */}
      <section className="print-avoid-break creative-reveal creative-reveal-delay-1 creative-corner-frame relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0F172A] text-white p-7 md:p-10 space-y-5 shadow-[0_22px_48px_-16px_rgba(15,23,42,0.52)]">
        <div
          className="no-print pointer-events-none absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full bg-gradient-to-b from-[#38BDF8] via-[#10B981] to-[#38BDF8]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#0284C7]/24 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-12 w-72 h-56 rounded-full bg-[#059669]/18 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none select-none absolute top-4 right-7 font-display text-[96px] leading-none font-extrabold text-[#10B981]/18"
          aria-hidden="true"
        >
          “
        </div>
        <h3 className="relative font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
          01. Trải nghiệm &amp; cảm nhận cá nhân
        </h3>
        <blockquote className="relative text-base sm:text-[17px] text-[#F1F5F9] leading-[1.78] italic max-w-4xl pr-0 sm:pr-12">
          “{REFLECTION_DATA.experience}”
        </blockquote>
        {/* Subtle decorative pixel cat charm inside navy corner (no text) */}
        <div
          className="no-print hidden sm:flex absolute bottom-5 right-6 w-10 h-10 rounded-xl bg-white/95 ring-2 ring-[#10B981]/35 shadow-[0_0_20px_rgba(16,185,129,0.28)] items-center justify-center creative-float-slow pointer-events-none"
          aria-hidden="true"
        >
          <PixelCatMini className="w-6 h-6" />
        </div>
      </section>

      {/* 02. Kiến thức & kỹ năng quan trọng nhất rút ra */}
      <section className="print-avoid-break space-y-5">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
          02. Kiến thức &amp; kỹ năng quan trọng nhất rút ra
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REFLECTION_DATA.pillars.map((pillar, idx) => (
            <article
              key={pillar.number}
              className={`creative-reveal creative-card-glow rounded-2xl border border-[#DCE3EC] border-t-2 ${
                idx % 2 === 0 ? 'border-t-[#0284C7]' : 'border-t-[#059669]'
              } bg-white p-6 sm:p-7 space-y-2.5 shadow-[0_4px_14px_-8px_rgba(15,23,42,0.08)] hover:-translate-y-0.5`}
            >
              <span
                className={`font-mono tabular-nums text-[11px] uppercase tracking-[0.07em] font-bold ${
                  idx % 2 === 0 ? 'text-[#0284C7]' : 'text-[#059669]'
                }`}
              >
                Trụ cột {pillar.number}
              </span>
              <h4 className="font-display text-lg font-bold tracking-[-0.015em] text-[#0F172A] leading-snug">
                {pillar.title}
              </h4>
              <p className="text-sm text-[#334155] leading-[1.68]">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="no-print creative-divider" aria-hidden="true" />

      {/* 03 & 04 side-by-side */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="group print-avoid-break creative-reveal creative-reveal-delay-1 creative-card-glow rounded-2xl border border-[#A7F3D0] border-t-[3px] border-t-[#059669] bg-gradient-to-br from-[#ECFDF5] to-white p-6 md:p-8 flex flex-col justify-between gap-6 shadow-[0_6px_20px_-10px_rgba(5,150,105,0.16)]">
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
              03. Điểm tâm đắc nhất
            </h3>
            <p className="text-sm sm:text-[15px] text-[#0F172A] leading-[1.72]">
              {REFLECTION_DATA.favoriteWork}
            </p>
          </div>
          <div className="flex justify-end pt-3 border-t border-[#A7F3D0]/60">
            <CatSticker
              name="realStudy"
              alt="Ảnh mèo cam dễ thương bên sổ tay"
              className="w-28 h-20 creative-cat-photo-hover"
            />
          </div>
        </article>

        <article className="group print-avoid-break creative-reveal creative-reveal-delay-2 creative-card-glow rounded-2xl border border-[#DCE3EC] border-t-[3px] border-t-[#0F172A] bg-white p-6 md:p-8 flex flex-col justify-between gap-6 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.09)]">
          <div className="space-y-3">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
              04. Thách thức &amp; cách vượt qua
            </h3>
            <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.72]">
              {REFLECTION_DATA.challenges}
            </p>
          </div>
          <div className="flex justify-end pt-3 border-t border-[#F1F5F9]">
            <CatSticker
              name="pixelWave"
              alt="Sticker mèo pixel art 8-bit vẫy chân động viên"
              className="w-20 h-20 creative-pixel-charm"
            />
          </div>
        </article>
      </section>
    </div>
  );
}
