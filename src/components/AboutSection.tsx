import { ArrowRight } from 'lucide-react';
import { CAT_ASSETS, PROJECTS, STUDENT_PROFILE } from '../data/portfolioData';
import type { PortfolioSection } from '../types/portfolio';
import { CatSticker, PixelCatMini } from './CatSticker';

interface AboutSectionProps {
  onNavigateProjects: (lesson?: number) => void;
  onSelectSection: (section: PortfolioSection) => void;
}

export function AboutSection({ onNavigateProjects, onSelectSection }: AboutSectionProps) {
  return (
    <div className="space-y-14 md:space-y-18">
      {/* Split Hero: Navy/Slate Tech-Minimalist + Real Cute Cat Photo */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="creative-reveal lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.08em] font-semibold text-[#475569]">
              <span className="inline-flex items-center gap-2 text-[#0284C7]">
                <span className="creative-pulse-dot" aria-hidden="true" />
                Portfolio Kỹ thuật số
              </span>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#0F172A]">
                {STUDENT_PROFILE.studentId}
              </span>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <span>{STUDENT_PROFILE.university}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-4xl sm:text-[48px] lg:text-[54px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.08]">
                {STUDENT_PROFILE.fullName}
              </h1>
              <p className="text-sm sm:text-[15px] font-semibold tracking-[-0.01em] text-[#059669]">
                {STUDENT_PROFILE.major} ({STUDENT_PROFILE.majorEn})
              </p>
            </div>

            <p className="text-[15px] sm:text-base text-[#334155] leading-[1.7] max-w-xl">
              Hồ sơ năng lực học phần{' '}
              <strong className="font-semibold text-[#0F172A]">{STUDENT_PROFILE.course}</strong> tại{' '}
              {STUDENT_PROFILE.university}.
            </p>

            <div className="no-print flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigateProjects()}
                className="creative-btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F172A] to-[#1E293B] hover:from-[#1E293B] hover:to-[#0284C7] rounded-xl shadow-[0_10px_24px_-6px_rgba(15,23,42,0.42)] hover:shadow-[0_14px_28px_-8px_rgba(2,132,199,0.4)] transition-all duration-300 cursor-pointer"
              >
                Xem Dự Án (7 Bài)
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectSection('reflection')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] hover:border-[#94A3B8] rounded-xl shadow-xs transition-all duration-200 cursor-pointer"
              >
                Đọc Trang Tổng Kết
              </button>
            </div>
          </div>

          <div className="creative-reveal creative-reveal-delay-1 lg:col-span-6">
            <div className="creative-hero-aura h-full">
              <div className="creative-corner-frame relative z-10 h-full rounded-2xl overflow-hidden border border-[#DCE3EC] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.22)] ring-1 ring-slate-900/5">
                <div className="h-full rounded-[12px] overflow-hidden">
                  <img
                    src={CAT_ASSETS.realHero}
                    alt="Mèo Anh lông ngắn xám đáng yêu ngồi cạnh laptop màu xanh navy, cây xanh và quả cầu lông trên bàn học hiện đại"
                    referrerPolicy="no-referrer"
                    className="w-full h-full min-h-[280px] object-cover block transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              {/* Floating decorative 8-bit pixel cat emblem (screen only, no text) */}
              <div
                className="no-print creative-float absolute -bottom-3 left-1 sm:-bottom-4 sm:-left-4 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border border-[#CBD5E1] ring-4 ring-[#F2F6FB] shadow-[0_10px_24px_-6px_rgba(15,23,42,0.25)] flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <PixelCatMini className="w-7 h-7" />
              </div>
              {/* Subtle emerald corner square pixel accent */}
              <div
                className="no-print hidden sm:block absolute -top-3 -right-3 z-20 w-6 h-6 rounded-md bg-gradient-to-br from-[#0284C7] to-[#059669] shadow-[0_6px_14px_rgba(2,132,199,0.38)] rotate-12 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Student Metadata Strip */}
        <dl className="creative-reveal creative-reveal-delay-2 creative-card-glow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DCE3EC] divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] bg-white rounded-2xl overflow-hidden shadow-[0_8px_24px_-10px_rgba(15,23,42,0.1)]">
          <div className="p-5 sm:px-6 bg-gradient-to-b from-white to-[#F8FAFC]/60">
            <dt className="text-[11px] uppercase tracking-[0.07em] font-semibold text-[#64748B]">
              Mã sinh viên
            </dt>
            <dd className="font-mono tabular-nums text-[17px] font-bold text-[#0F172A] mt-1.5">
              {STUDENT_PROFILE.studentId}
            </dd>
          </div>
          <div className="p-5 sm:px-6 bg-gradient-to-b from-white to-[#F8FAFC]/60">
            <dt className="text-[11px] uppercase tracking-[0.07em] font-semibold text-[#64748B]">
              Ngành học
            </dt>
            <dd className="text-sm font-semibold text-[#0F172A] mt-1.5 leading-snug">
              {STUDENT_PROFILE.major}
            </dd>
          </div>
          <div className="p-5 sm:px-6 bg-gradient-to-b from-white to-[#F8FAFC]/60">
            <dt className="text-[11px] uppercase tracking-[0.07em] font-semibold text-[#64748B]">
              Học phần
            </dt>
            <dd className="text-sm font-semibold text-[#0F172A] mt-1.5 leading-snug">
              {STUDENT_PROFILE.course}
            </dd>
          </div>
          <div className="p-5 sm:px-6 bg-gradient-to-b from-white to-[#F8FAFC]/60">
            <dt className="text-[11px] uppercase tracking-[0.07em] font-semibold text-[#64748B]">
              Trường đào tạo
            </dt>
            <dd className="text-sm font-semibold text-[#0F172A] mt-1.5 leading-snug">
              {STUDENT_PROFILE.university}
            </dd>
          </div>
        </dl>
      </section>

      {/* Personal Bio: Hobbies & Goals */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="group print-avoid-break creative-reveal creative-reveal-delay-1 creative-card-glow rounded-2xl border border-[#DCE3EC] border-t-2 border-t-[#0284C7] bg-white p-7 flex flex-col justify-between gap-6 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.08)]">
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0F172A]">
              01. Sở thích cá nhân
            </h2>
            <ul className="space-y-2.5 text-sm text-[#334155] leading-[1.68]">
              {STUDENT_PROFILE.hobbies.map((hobby) => (
                <li key={hobby} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{hobby}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-end pt-2 border-t border-[#F1F5F9]">
            <CatSticker
              name="pixelWave"
              alt="Sticker mèo pixel art 8-bit đeo khăn xanh vẫy chân"
              className="w-24 h-24 creative-pixel-charm"
            />
          </div>
        </article>

        <article className="group print-avoid-break creative-reveal creative-reveal-delay-2 creative-card-glow rounded-2xl border border-[#DCE3EC] border-t-2 border-t-[#059669] bg-white p-7 flex flex-col justify-between gap-6 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.08)]">
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0F172A]">
              02. Mục tiêu học tập &amp; Định hướng
            </h2>
            <p className="text-sm text-[#334155] leading-[1.68]">
              {STUDENT_PROFILE.learningGoal}
            </p>
          </div>
          <div className="flex justify-end pt-2 border-t border-[#F1F5F9]">
            <CatSticker
              name="realStudy"
              alt="Ảnh chụp mèo cam trắng dễ thương ngồi bên sổ tay tối màu"
              className="w-32 h-24 creative-cat-photo-hover"
            />
          </div>
        </article>

        <article className="group print-avoid-break creative-reveal creative-reveal-delay-3 creative-card-glow rounded-2xl border border-[#DCE3EC] border-t-2 border-t-[#0F172A] bg-white p-7 flex flex-col justify-between gap-6 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.08)]">
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0F172A]">
              03. Mục tiêu Portfolio
            </h2>
            <p className="text-sm text-[#334155] leading-[1.68]">
              {STUDENT_PROFILE.portfolioGoal}
            </p>
          </div>
          <div className="flex justify-end pt-2 border-t border-[#F1F5F9]">
            <CatSticker
              name="pixelCoding"
              alt="Sticker mèo pixel art 8-bit đeo kính râm dùng laptop"
              className="w-24 h-24 creative-pixel-charm"
            />
          </div>
        </article>
      </section>

      {/* Artistic Divider */}
      <div className="no-print creative-divider" aria-hidden="true" />

      {/* Curriculum Directory of 7 Projects */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE3EC] pb-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0284C7]">
              <span className="creative-pulse-dot" aria-hidden="true" />
              Tổng quan hồ sơ
            </p>
            <h2 className="creative-title-accent font-display text-2xl sm:text-[30px] font-bold tracking-[-0.025em] text-[#0F172A] mt-1 block">
              7 bài tập thành phần
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateProjects()}
            className="no-print text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            Xem toàn bộ dự án
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onNavigateProjects(project.number)}
              className="print-avoid-break creative-card-glow text-left rounded-2xl border border-[#DCE3EC] bg-white hover:border-[#0284C7] p-6 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.07)] hover:-translate-y-1 flex flex-col justify-between gap-5 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.05em] text-[#64748B]">
                  <span className="font-bold text-[#0284C7]">{project.moduleName}</span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                  <span className="font-medium">{project.code}</span>
                </div>
                <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[#0F172A] group-hover:text-[#0284C7] transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-[#475569] leading-[1.65] line-clamp-3">
                  {project.summary}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-[#F1F5F9] text-xs text-[#64748B]">
                <span className="font-mono tabular-nums">
                  {project.imageSlots.length > 0
                    ? `${project.imageSlots.length} khung ảnh`
                    : project.academicSources
                      ? `${project.academicSources.length} nguồn đánh giá`
                      : project.shortTitle}
                </span>
                <span className="font-semibold text-[#0F172A] group-hover:text-[#059669] inline-flex items-center gap-1 transition-colors">
                  Chi tiết
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
