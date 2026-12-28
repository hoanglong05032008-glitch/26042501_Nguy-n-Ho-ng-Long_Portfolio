import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { ImageSlot, ProjectItem, UploadedImageRecord } from '../types/portfolio';
import { computeEvidenceSummary, filterProjects } from '../utils/portfolioLogic';
import { CatSticker } from './CatSticker';
import { EvidenceImageSlot } from './EvidenceImageSlot';
import { SubmissionLinkBox } from './SubmissionLinkBox';

interface ProjectsSectionProps {
  activeLesson: number | 'all';
  onChangeLesson: (lesson: number | 'all') => void;
  uploadedImages: Record<string, UploadedImageRecord>;
  onUploadImage: (slotId: string, record: UploadedImageRecord) => void;
  onRemoveImage: (slotId: string) => void;
  onInspectImage: (slot: ImageSlot) => void;
  submissionLinks: Record<string, string>;
  onSaveSubmissionLink: (itemId: string, url: string) => void;
  printAllMode?: boolean;
}

function ProjectCard({
  project,
  uploadedImages,
  onUploadImage,
  onRemoveImage,
  onInspectImage,
  submissionUrl,
  onSaveSubmissionLink,
}: {
  project: ProjectItem;
  uploadedImages: Record<string, UploadedImageRecord>;
  onUploadImage: (slotId: string, record: UploadedImageRecord) => void;
  onRemoveImage: (slotId: string) => void;
  onInspectImage: (slot: ImageSlot) => void;
  submissionUrl: string;
  onSaveSubmissionLink: (itemId: string, url: string) => void;
}) {
  return (
    <article
      id={project.id}
      className="group print-avoid-break creative-reveal creative-card-glow rounded-2xl border border-[#DCE3EC] bg-white overflow-hidden shadow-[0_10px_28px_-14px_rgba(15,23,42,0.14)]"
    >
      <div className="creative-shimmer-line h-[3px] w-full" aria-hidden="true" />
      {/* Card Header */}
      <div className="creative-corner-frame p-6 md:p-8 border-b border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFC] via-white to-[#E0F2FE]/25">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.06em] text-[#64748B]">
              <span className="font-bold text-[#0284C7]">{project.moduleName}</span>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <span className="font-semibold text-[#0F172A]">{project.code}</span>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <span className="font-mono normal-case tracking-normal break-all">
                {project.sourceFile}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#0F172A] leading-[1.22]">
              {project.title}
            </h3>

            <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
              {project.summary}
            </p>

            <p className="text-xs text-[#475569] pt-0.5">
              <span className="font-semibold text-[#0F172A]">Công cụ:</span>{' '}
              {project.toolsUsed.join(' · ')}
            </p>
          </div>

          <div className="hidden sm:flex shrink-0 items-center justify-center rounded-xl bg-white border border-[#DCE3EC] p-2.5 shadow-[0_6px_18px_-8px_rgba(15,23,42,0.14)] ring-1 ring-[#0284C7]/10">
            <CatSticker
              name={project.stickerKey}
              alt={`Hình mèo minh họa ${project.moduleName}`}
              className={
                project.stickerKey === 'realStudy' || project.stickerKey === 'realHero'
                  ? 'w-28 h-20 creative-cat-photo-hover'
                  : 'w-20 h-20 creative-pixel-charm'
              }
            />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 md:p-8 space-y-8">
        {/* Highlights Strip */}
        {project.highlights && project.highlights.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-7 border-b border-[#E2E8F0]">
            {project.highlights.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="text-[11px] uppercase tracking-[0.06em] font-semibold text-[#64748B]">
                  {item.label}
                </dt>
                <dd className="text-sm font-semibold text-[#0F172A] break-words leading-snug">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Objective & Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="space-y-2.5">
            <h4 className="font-display text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
              Mục tiêu bài thực hành
            </h4>
            <p className="text-sm text-[#334155] leading-[1.7]">{project.objective}</p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-display text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
              Kết quả đạt được
            </h4>
            <ul className="space-y-2 text-sm text-[#334155] leading-[1.68]">
              {project.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Process Steps */}
        <div className="space-y-3.5">
          <h4 className="font-display text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
            Quy trình &amp; minh chứng thực hiện
          </h4>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.processSteps.map((step, index) => (
              <li
                key={step.step}
                className="rounded-xl bg-[#F8FAFC] border border-[#DCE3EC] p-4 space-y-1.5"
              >
                <span className="font-mono tabular-nums text-[11px] uppercase tracking-[0.06em] font-semibold text-[#0284C7]">
                  Bước {index + 1}
                </span>
                <p className="text-sm font-semibold text-[#0F172A] leading-snug">{step.step}</p>
                <p className="text-xs sm:text-[13px] text-[#475569] leading-[1.62]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
                {project.contentModules && project.contentModules.length > 0 && (
          <div className="space-y-4">
            {project.contentModules.map((module) => (
              <section
                key={module.title}
                className="rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5 sm:p-6 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.07em] font-bold text-[#0284C7]">
                    {module.moduleName}
                  </p>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                    {module.title}
                  </h4>
                </div>

                <p className="text-sm text-[#334155] leading-[1.68]">
                  {module.focus}
                </p>

                <ul className="space-y-2 text-sm text-[#334155] leading-[1.65]">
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
              </section>
            ))}
          </div>
        )}

        {/* Bài 2: Academic Ranking & FULL 10-Study Table */}
        {project.academicRanking && (
          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
              Xếp hạng độ tin cậy nguồn tài liệu
            </h4>
            <ol className="space-y-2 text-sm text-[#334155] leading-[1.65] rounded-xl bg-[#F8FAFC] border border-[#DCE3EC] border-l-[3px] border-l-[#059669] p-5">
              {project.academicRanking.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </div>
        )}

        {project.academicSources && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-4">
              <h4 className="font-display text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
                Bảng đánh giá {project.academicSources.length} tài liệu về “Burnout ở Việt Nam”
              </h4>
              <span className="font-mono tabular-nums text-xs font-medium text-[#64748B]">
                {project.academicSources.length} nguồn
              </span>
            </div>
            <div className="table-scroll-smooth overflow-x-auto rounded-xl border border-[#CBD5E1] shadow-[0_4px_14px_-8px_rgba(15,23,42,0.1)]">
              <table className="w-full text-left border-collapse text-xs min-w-[920px]">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="px-4 py-3.5 text-[11px] uppercase tracking-[0.06em] font-semibold border-b border-[#1E293B]">
                      Tác giả
                    </th>
                    <th className="px-4 py-3.5 text-[11px] uppercase tracking-[0.06em] font-semibold border-b border-[#1E293B]">
                      Cơ quan xuất bản
                    </th>
                    <th className="px-4 py-3.5 text-[11px] uppercase tracking-[0.06em] font-semibold border-b border-[#1E293B]">
                      Phương pháp
                    </th>
                    <th className="px-4 py-3.5 text-[11px] uppercase tracking-[0.06em] font-semibold border-b border-[#1E293B]">
                      Trích dẫn APA 7
                    </th>
                    <th className="px-4 py-3.5 text-[11px] uppercase tracking-[0.06em] font-semibold border-b border-[#1E293B]">
                      Tính cập nhật
                    </th>
                    <th className="px-4 py-3.5 text-[11px] uppercase tracking-[0.06em] font-semibold border-b border-[#1E293B]">
                      Nhận xét độ tin cậy
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {project.academicSources.map((row, idx) => (
                    <tr
                      key={`${row.authors}-${idx}`}
                      className={`align-top transition-colors hover:bg-[#E0F2FE]/45 ${
                        idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'
                      }`}
                    >
                      <td className="px-4 py-3.5 font-semibold text-[#0F172A] leading-[1.55]">
                        {row.authors}
                      </td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.55]">
                        {row.institution}
                      </td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.55]">{row.method}</td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.55]">
                        {row.citations}
                      </td>
                      <td className="px-4 py-3.5 font-mono tabular-nums text-[#0F172A] whitespace-nowrap">
                        {row.recency}
                      </td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.58]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bài 3: Prompt Tasks, Comparison Table & 5 Golden Rules */}
        {project.promptTasks && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#0F172A]">
              So sánh 3 cấp độ Prompt cho 3 tác vụ thực tế
            </h4>
            <div className="space-y-4">
              {project.promptTasks.map((task) => (
                <div
                  key={task.taskTitle}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-3"
                >
                  <div>
                    <h5 className="text-sm font-bold text-[#0F172A]">{task.taskTitle}</h5>
                    <p className="text-xs text-[#64748B] mt-0.5">{task.context}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-[13px]">
                    <div className="bg-white rounded-lg border border-[#E2E8F0] p-3 space-y-1">
                      <p className="font-bold text-[#64748B]">Cơ bản</p>
                      <p className="text-[#334155] leading-relaxed">{task.basicPrompt}</p>
                    </div>
                    <div className="bg-white rounded-lg border border-[#BAE6FD] p-3 space-y-1">
                      <p className="font-bold text-[#0284C7]">Cải tiến</p>
                      <p className="text-[#334155] leading-relaxed">{task.improvedPrompt}</p>
                    </div>
                    <div className="bg-white rounded-lg border border-[#A7F3D0] p-3 space-y-1">
                      <p className="font-bold text-[#059669]">Nâng cao</p>
                      <p className="text-[#0F172A] leading-relaxed">{task.advancedPrompt}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#0F172A]">
                    <span className="font-bold">Đánh giá:</span> {task.evaluation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.promptComparisonTable && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">Bảng đối chiếu hiệu quả</h4>
            <div className="table-scroll-smooth overflow-x-auto rounded-xl border border-[#CBD5E1] shadow-[0_4px_14px_-8px_rgba(15,23,42,0.08)]">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px] min-w-[620px]">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Tiêu chí
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Prompt Cơ bản
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Prompt Cải tiến
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Prompt Nâng cao
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {project.promptComparisonTable.map((row, idx) => (
                    <tr
                      key={row.criteria}
                      className={`transition-colors hover:bg-[#E0F2FE]/45 ${
                        idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'
                      }`}
                    >
                      <td className="px-4 py-3.5 font-semibold text-[#0F172A]">{row.criteria}</td>
                      <td className="px-4 py-3.5 text-[#475569] leading-[1.55]">{row.basic}</td>
                      <td className="px-4 py-3.5 text-[#0284C7] leading-[1.55]">{row.improved}</td>
                      <td className="px-4 py-3.5 text-[#059669] font-medium leading-[1.55]">
                        {row.advanced}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {project.promptGoldenRules && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">5 Nguyên tắc vàng viết Prompt</h4>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-[#0F172A]">
              {project.promptGoldenRules.map((rule, idx) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3.5"
                >
                  <span className="font-mono tabular-nums font-bold text-[#059669] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="font-medium">{rule}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Bài 4: Trello Workflow & Challenges */}
        {project.workflowColumns && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">Luồng công việc Trello 4 bước</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {project.workflowColumns.map((col, idx) => (
                <div
                  key={col.name}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-1"
                >
                  <p className="font-mono tabular-nums text-[11px] font-semibold text-[#0284C7]">
                    Cột {idx + 1}
                  </p>
                  <p className="text-sm font-bold text-[#0F172A]">{col.name}</p>
                  <p className="text-xs text-[#475569] leading-relaxed">{col.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.collaborationChallenges && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Thách thức &amp; giải pháp khi làm việc nhóm trực tuyến
            </h4>
            <div className="table-scroll-smooth overflow-x-auto rounded-xl border border-[#CBD5E1] shadow-[0_4px_14px_-8px_rgba(15,23,42,0.08)]">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px] min-w-[540px]">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold w-1/2">
                      Thách thức gặp phải
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold w-1/2">
                      Cách giải quyết
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {project.collaborationChallenges.map((item, idx) => (
                    <tr
                      key={item.challenge}
                      className={`transition-colors hover:bg-[#E0F2FE]/45 ${
                        idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'
                      }`}
                    >
                      <td className="px-4 py-3.5 font-medium text-[#0F172A] leading-[1.55]">
                        {item.challenge}
                      </td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.55]">
                        {item.solution}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bài 5: Color Palette Swatches + Sample Quote + AI Tools Comparison */}
        {project.colorPalette && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">Bảng màu slide đề xuất</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.colorPalette.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden"
                >
                  <div
                    className="h-10 border-b border-[#E2E8F0]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="px-3 py-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#0F172A]">{swatch.name}</span>
                    <span className="font-mono text-[#64748B]">{swatch.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.sampleQuote && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm text-[#0F172A]">
            <span className="font-bold text-[#059669]">Thông điệp chèn trong ảnh:</span>{' '}
            <span className="italic">“{project.sampleQuote}”</span>
          </div>
        )}

        {project.aiToolsTable && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Công cụ đã sử dụng &amp; đối chiếu hiệu quả
            </h4>
            <div className="table-scroll-smooth overflow-x-auto rounded-xl border border-[#CBD5E1] shadow-[0_4px_14px_-8px_rgba(15,23,42,0.08)]">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px] min-w-[680px]">
                <thead className="bg-[#0F172A] text-white">
                  <tr>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Cặp công cụ
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Vai trò
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Ưu điểm nổi bật
                    </th>
                    <th className="px-4 py-3 text-[11px] uppercase tracking-[0.06em] font-semibold">
                      Lưu ý khi dùng
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {project.aiToolsTable.map((tool, idx) => (
                    <tr
                      key={tool.tool}
                      className={`align-top transition-colors hover:bg-[#E0F2FE]/45 ${
                        idx % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'
                      }`}
                    >
                      <td className="px-4 py-3.5 font-bold text-[#0F172A] leading-[1.55]">
                        {tool.tool}
                      </td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.55]">{tool.role}</td>
                      <td className="px-4 py-3.5 text-[#334155] leading-[1.55]">
                        {tool.strengths}
                      </td>
                      <td className="px-4 py-3.5 text-[#475569] leading-[1.55]">
                        {tool.limitations}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {project.processChanges && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#0F172A]">Thay đổi trong quy trình sáng tạo</h4>
            <ul className="space-y-1.5 text-sm text-[#334155] leading-relaxed">
              {project.processChanges.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Bài 6: Policy References & Essay Prompts */}
        {project.policyReferences && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">Căn cứ chính sách và quy định</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {project.policyReferences.map((policy) => (
                <div
                  key={policy.code}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-1"
                >
                  <p className="font-mono text-xs font-semibold text-[#0284C7]">{policy.code}</p>
                  <p className="text-sm font-bold text-[#0F172A]">{policy.title}</p>
                  <p className="text-xs text-[#475569] leading-relaxed">{policy.relevance}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.essayPrompts && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Quy trình 3 lượt Prompt cho bài luận “Thói quen trì hoãn và cách khắc phục ở người trẻ”
            </h4>
            <div className="space-y-3">
              {project.essayPrompts.map((step) => (
                <div
                  key={step.stage}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-[13px]"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-[#0284C7]">{step.stage}</p>
                    <p className="text-[#334155] leading-relaxed">{step.prompt}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-[#0F172A]">Đánh giá phản hồi</p>
                    <p className="text-[#334155] leading-relaxed">{step.evaluation}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-[#059669]">Chỉnh sửa cá nhân</p>
                    <p className="text-[#334155] leading-relaxed">{step.revision}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.ethicsAnalysis && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#0F172A]">Phân tích đạo đức sử dụng AI</h4>
            <ul className="space-y-1.5 text-sm text-[#334155] leading-relaxed">
              {project.ethicsAnalysis.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0F172A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.personalPrinciples && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Bộ nguyên tắc cá nhân khi sử dụng AI
            </h4>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#0F172A]">
              {project.personalPrinciples.map((principle, idx) => (
                <li
                  key={principle}
                  className="flex items-start gap-3 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-3.5"
                >
                  <span className="font-mono tabular-nums font-bold text-[#059669] shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Image Cards */}
        {project.imageSlots.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-[#E2E8F0]">
            <div className="flex items-center justify-between gap-4">
              <h4 className="font-display text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
                Khung ảnh minh họa
              </h4>
              <span className="text-xs font-mono tabular-nums font-medium text-[#64748B]">
                {project.imageSlots.filter((s) => Boolean(uploadedImages[s.id]?.dataUrl)).length}/
                {project.imageSlots.length} ảnh
              </span>
            </div>
            <div
              className={`grid grid-cols-1 ${
                project.imageSlots.length > 1 ? 'lg:grid-cols-2' : ''
              } gap-5`}
            >
              {project.imageSlots.map((slot, idx) => (
                <div
                  key={slot.id}
                  className={
                    project.imageSlots.length === 3 && idx === 2 ? 'lg:col-span-2' : undefined
                  }
                >
                  <EvidenceImageSlot
                    slot={slot}
                    record={uploadedImages[slot.id]}
                    onUpload={onUploadImage}
                    onRemove={onRemoveImage}
                    onInspect={onInspectImage}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Editable Submission Link Box */}
        <div className={project.imageSlots.length > 0 ? 'pt-2' : undefined}>
          <SubmissionLinkBox
            itemId={project.id}
            itemLabel={`${project.moduleName} (${project.code})`}
            savedUrl={submissionUrl}
            onSave={onSaveSubmissionLink}
          />
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({
  activeLesson,
  onChangeLesson,
  uploadedImages,
  onUploadImage,
  onRemoveImage,
  onInspectImage,
  submissionLinks,
  onSaveSubmissionLink,
  printAllMode = false,
}: ProjectsSectionProps) {
  const [query, setQuery] = useState('');
  const summary = computeEvidenceSummary(PROJECTS, uploadedImages);
  const visibleProjects = printAllMode ? PROJECTS : filterProjects(PROJECTS, activeLesson, query);

  return (
    <div className="space-y-8">
      <div className="creative-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DCE3EC] pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0284C7]">
            <span className="creative-pulse-dot" aria-hidden="true" />
            Tổng hợp minh chứng học phần
          </p>
          <h2 className="creative-title-accent font-display text-3xl sm:text-[38px] font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight block">
            Trang Dự Án (6 Bài)
          </h2>
          <p className="text-sm text-[#475569]">
            <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
              {summary.totalProjects}
            </span>{' '}
            bài tập thành phần
            <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums font-semibold text-[#059669]">
              {summary.attachedSlots}/{summary.totalSlots}
            </span>{' '}
            ảnh đã gắn
          </p>
        </div>
        <div className="hidden md:flex shrink-0 items-center justify-center rounded-xl bg-white border border-[#DCE3EC] p-2.5 shadow-[0_8px_22px_-10px_rgba(2,132,199,0.22)] ring-1 ring-[#0284C7]/10 creative-float">
          <CatSticker
            name="pixelWave"
            alt="Sticker mèo pixel art 8-bit chào phần dự án"
            className="w-20 h-20 creative-pixel-charm"
          />
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      {!printAllMode && (
        <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Lọc theo bài thực hành"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#E2E8F0]/70 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLesson === 'all'}
              onClick={() => onChangeLesson('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeLesson === 'all'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'text-[#334155] hover:text-[#0F172A]'
              }`}
            >
              Tất cả (6)
            </button>
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={activeLesson === project.number}
                onClick={() => onChangeLesson(project.number)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeLesson === project.number
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#334155] hover:text-[#0F172A]'
                }`}
              >
                {project.moduleName}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 w-full lg:w-auto">
            <label
              htmlFor="project-search"
              className="text-xs font-semibold text-[#475569] whitespace-nowrap shrink-0"
            >
              Tìm bài
            </label>
            <div className="relative flex-1 lg:w-64">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Tìm theo tên bài hoặc công cụ"
                className="w-full pl-9 pr-9 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Project List */}
      {visibleProjects.length === 0 ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center space-y-3">
          <p className="font-display text-lg font-bold text-[#0F172A]">
            Không tìm thấy bài phù hợp
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              onChangeLesson('all');
            }}
            className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
          >
            Hiển thị tất cả 6 bài
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              uploadedImages={uploadedImages}
              onUploadImage={onUploadImage}
              onRemoveImage={onRemoveImage}
              onInspectImage={onInspectImage}
              submissionUrl={submissionLinks[project.id] ?? ''}
              onSaveSubmissionLink={onSaveSubmissionLink}
            />
          ))}
        </div>
      )}
    </div>
  );
}
