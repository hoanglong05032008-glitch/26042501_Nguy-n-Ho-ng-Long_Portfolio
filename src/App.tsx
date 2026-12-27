import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppendixSection } from './components/AppendixSection';
import { ExportNotice, type ExportNoticeState } from './components/ExportNotice';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ReflectionSection } from './components/ReflectionSection';
import { DEFAULT_SUBMISSION_LINKS } from './data/portfolioData';
import type { ImageSlot, PortfolioSection, UploadedImageRecord } from './types/portfolio';
import { deleteImage, loadAllImages, saveImage } from './utils/imageStore';
import {
  exportPortfolioToPdf,
  formatPdfExportError,
  PDF_FILENAME,
} from './utils/pdfExport';
import {
  parseSection,
  parseStoredLinks,
  SUBMISSION_LINKS_STORAGE_KEY,
} from './utils/portfolioLogic';

export default function App() {
  const [activeSection, setActiveSection] = useState<PortfolioSection>(() => {
    if (typeof window === 'undefined') return 'about';
    return parseSection(window.location.hash.replace(/^#/, ''));
  });
  const [activeLesson, setActiveLesson] = useState<number | 'all'>('all');
  const [uploadedImages, setUploadedImages] = useState<Record<string, UploadedImageRecord>>({});
  const [submissionLinks, setSubmissionLinks] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') return { ...DEFAULT_SUBMISSION_LINKS };
    try {
      return parseStoredLinks(
        window.localStorage.getItem(SUBMISSION_LINKS_STORAGE_KEY),
        DEFAULT_SUBMISSION_LINKS
      );
    } catch {
      return { ...DEFAULT_SUBMISSION_LINKS };
    }
  });
  const [lightboxSlot, setLightboxSlot] = useState<ImageSlot | null>(null);
  const [exportNotice, setExportNotice] = useState<ExportNoticeState | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const printContainerRef = useRef<HTMLDivElement | null>(null);
  const dismissTimerRef = useRef<number | null>(null);

  const clearDismissTimer = useCallback(() => {
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  }, []);

  const dismissNotice = useCallback(() => {
    clearDismissTimer();
    setExportNotice(null);
  }, [clearDismissTimer]);

  useEffect(() => {
    let mounted = true;
    loadAllImages().then((records) => {
      if (mounted) {
        setUploadedImages(records);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const syncHash = () => {
      setActiveSection(parseSection(window.location.hash.replace(/^#/, '')));
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    return () => {
      clearDismissTimer();
      document.documentElement.classList.remove('is-exporting');
    };
  }, [clearDismissTimer]);

  const handleSelectSection = (section: PortfolioSection) => {
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.replaceState(null, '', `#${section}`);
    }
  };

  const handleNavigateProjects = (lesson?: number) => {
    setActiveLesson(lesson ?? 'all');
    handleSelectSection('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUploadImage = (slotId: string, record: UploadedImageRecord) => {
    setUploadedImages((prev) => ({ ...prev, [slotId]: record }));
    void saveImage(slotId, record);
  };

  const handleRemoveImage = (slotId: string) => {
    setUploadedImages((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    void deleteImage(slotId);
  };

  const handleInspectImage = (slot: ImageSlot) => {
    setLightboxSlot(slot);
  };

  const handleSaveSubmissionLink = (itemId: string, url: string) => {
    setSubmissionLinks((prev) => {
      const next = { ...prev, [itemId]: url };
      try {
        window.localStorage.setItem(SUBMISSION_LINKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota/access errors gracefully
      }
      return next;
    });
  };

  const handleExportPdf = useCallback(async () => {
    if (isExporting) return;
    const targetEl = printContainerRef.current;
    if (!targetEl) {
      setExportNotice({
        status: 'error',
        message: 'Không tìm thấy nội dung Portfolio để xuất PDF. Vui lòng thử lại.',
      });
      return;
    }

    clearDismissTimer();
    setIsExporting(true);
    setExportNotice({
      status: 'loading',
      message: `Đang chụp nội dung và tạo file "${PDF_FILENAME}".`,
    });

    // Hide inputs, edit/save/download buttons, and expose clean .print-only layout for capture
    document.documentElement.classList.add('is-exporting');
    await new Promise<void>((resolve) =>
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()))
    );

    try {
      const savedName = await exportPortfolioToPdf(targetEl);
      setExportNotice({
        status: 'success',
        message: `Đã tải xuống file "${savedName}" (giữ nguyên ảnh mèo, sticker và đường link bấm được).`,
      });
      dismissTimerRef.current = window.setTimeout(() => {
        setExportNotice(null);
      }, 6000);
    } catch (error) {
      setExportNotice({
        status: 'error',
        message: formatPdfExportError(error),
      });
    } finally {
      document.documentElement.classList.remove('is-exporting');
      setIsExporting(false);
    }
  }, [clearDismissTimer, isExporting]);

  return (
    <div className="min-h-screen relative flex flex-col overflow-x-clip bg-transparent text-[#0F172A]">
      {/* Screen-only layered ambient accents */}
      <div className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="creative-ambient-orb absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#0284C7]/[0.09] blur-[90px]" />
        <div className="creative-ambient-orb-alt absolute top-[18%] -right-28 w-[380px] h-[380px] rounded-full bg-[#059669]/[0.08] blur-[95px]" />
        <div className="creative-ambient-orb absolute bottom-[8%] left-[20%] w-[340px] h-[340px] rounded-full bg-[#0284C7]/[0.05] blur-[100px]" />
      </div>

      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onExportPdf={() => void handleExportPdf()}
        isExporting={isExporting}
      />

      {/* Interactive screen view */}
      <main className="no-print header-offset-main flex-1 max-w-6xl w-full mx-auto px-5 md:px-8 pb-10 md:pb-14">
        {activeSection === 'about' && (
          <AboutSection
            onNavigateProjects={handleNavigateProjects}
            onSelectSection={handleSelectSection}
          />
        )}

        {activeSection === 'projects' && (
          <ProjectsSection
            activeLesson={activeLesson}
            onChangeLesson={setActiveLesson}
            uploadedImages={uploadedImages}
            onUploadImage={handleUploadImage}
            onRemoveImage={handleRemoveImage}
            onInspectImage={handleInspectImage}
            submissionLinks={submissionLinks}
            onSaveSubmissionLink={handleSaveSubmissionLink}
          />
        )}

        {activeSection === 'reflection' && <ReflectionSection />}

        {activeSection === 'appendix' && (
          <AppendixSection
            submissionUrl={submissionLinks.appendix ?? ''}
            onSaveSubmissionLink={handleSaveSubmissionLink}
          />
        )}
      </main>

      {/* Complete unified document rendered exclusively for PDF Export / Print */}
      <div ref={printContainerRef} className="print-only space-y-12" aria-hidden="true">
        <section className="print-section">
          <AboutSection
            onNavigateProjects={handleNavigateProjects}
            onSelectSection={handleSelectSection}
          />
        </section>

        <section className="print-section print-break-before">
          <ProjectsSection
            activeLesson="all"
            onChangeLesson={() => {}}
            uploadedImages={uploadedImages}
            onUploadImage={handleUploadImage}
            onRemoveImage={handleRemoveImage}
            onInspectImage={handleInspectImage}
            submissionLinks={submissionLinks}
            onSaveSubmissionLink={handleSaveSubmissionLink}
            printAllMode
          />
        </section>

        <section className="print-section print-break-before">
          <AppendixSection
            submissionUrl={submissionLinks.appendix ?? ''}
            onSaveSubmissionLink={handleSaveSubmissionLink}
          />
        </section>

        <section className="print-section print-break-before">
          <ReflectionSection />
        </section>
      </div>

      <Footer
        onSelectSection={handleSelectSection}
        onExportPdf={() => void handleExportPdf()}
        isExporting={isExporting}
      />

      {exportNotice && (
        <ExportNotice
          notice={exportNotice}
          onRetry={() => void handleExportPdf()}
          onClose={dismissNotice}
        />
      )}

      <LightboxModal
        slot={lightboxSlot}
        record={lightboxSlot ? uploadedImages[lightboxSlot.id] : undefined}
        onUpload={handleUploadImage}
        onClose={() => setLightboxSlot(null)}
      />
    </div>
  );
}
