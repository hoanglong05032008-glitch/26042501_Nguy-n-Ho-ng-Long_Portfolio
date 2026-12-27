import { isSafeExternalUrl } from './portfolioLogic';

export const PDF_FILENAME = 'Portfolio_NguyenHoangLong_26042501.pdf';
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
export const PDF_MARGIN_MM = 10;

export interface PdfSlice {
  sourceY: number;
  sourceHeight: number;
  destY: number;
  destHeight: number;
  startNewPage: boolean;
}

export interface PdfLinkAnnotation {
  pageIndex: number;
  x: number;
  y: number;
  w: number;
  h: number;
  url: string;
}

/**
 * Splits a rendered block canvas (width x height in CSS px) across A4 pages.
 * Keeps short blocks together on the next page instead of splitting them mid-card.
 */
export function planBlockPlacement({
  blockWidthPx,
  blockHeightPx,
  cursorYmm,
  pageContentWidthMm,
  pageContentHeightMm,
}: {
  blockWidthPx: number;
  blockHeightPx: number;
  cursorYmm: number;
  pageContentWidthMm: number;
  pageContentHeightMm: number;
}): {
  slices: PdfSlice[];
  nextCursorYmm: number;
  mmPerPx: number;
  startOffsetYmm: number;
  startedOnNewPage: boolean;
} {
  if (blockWidthPx <= 0 || blockHeightPx <= 0) {
    return {
      slices: [],
      nextCursorYmm: cursorYmm,
      mmPerPx: 0,
      startOffsetYmm: cursorYmm,
      startedOnNewPage: false,
    };
  }

  const mmPerPx = pageContentWidthMm / blockWidthPx;
  const blockHeightMm = blockHeightPx * mmPerPx;
  const remainingMm = pageContentHeightMm - cursorYmm;

  const slices: PdfSlice[] = [];
  let startedOnNewPage = false;
  let currentYmm = cursorYmm;

  // If the block fits cleanly on a single page but not in the remaining space, start a new page.
  if (cursorYmm > 0 && blockHeightMm <= pageContentHeightMm && blockHeightMm > remainingMm) {
    currentYmm = 0;
    startedOnNewPage = true;
  }

  const startOffsetYmm = currentYmm;
  let consumedPx = 0;
  let isFirstSlice = true;

  while (consumedPx < blockHeightPx) {
    const availMm = pageContentHeightMm - currentYmm;
    const availPx = Math.max(1, Math.floor(availMm / mmPerPx));
    const sliceHeightPx = Math.min(blockHeightPx - consumedPx, availPx);
    const sliceHeightMm = sliceHeightPx * mmPerPx;

    slices.push({
      sourceY: consumedPx,
      sourceHeight: sliceHeightPx,
      destY: currentYmm,
      destHeight: sliceHeightMm,
      startNewPage: isFirstSlice ? startedOnNewPage : true,
    });

    consumedPx += sliceHeightPx;
    if (consumedPx < blockHeightPx) {
      currentYmm = 0;
    } else {
      currentYmm += sliceHeightMm;
    }
    isFirstSlice = false;
  }

  return {
    slices,
    nextCursorYmm: currentYmm,
    mmPerPx,
    startOffsetYmm,
    startedOnNewPage,
  };
}

/**
 * Maps an anchor element rect inside a block to its exact page index and mm coordinates.
 */
export function mapLinkRectToPdf({
  linkLeftPx,
  linkTopPx,
  linkWidthPx,
  linkHeightPx,
  mmPerPx,
  startPageIndex,
  startOffsetYmm,
  pageContentHeightMm,
  marginMm,
  url,
}: {
  linkLeftPx: number;
  linkTopPx: number;
  linkWidthPx: number;
  linkHeightPx: number;
  mmPerPx: number;
  startPageIndex: number;
  startOffsetYmm: number;
  pageContentHeightMm: number;
  marginMm: number;
  url: string;
}): PdfLinkAnnotation | null {
  if (!isSafeExternalUrl(url) || linkWidthPx <= 0 || linkHeightPx <= 0 || mmPerPx <= 0) {
    return null;
  }

  const relativeTopMm = startOffsetYmm + linkTopPx * mmPerPx;
  const pageDelta = Math.floor(Math.max(0, relativeTopMm) / pageContentHeightMm);
  const yOnPage = relativeTopMm - pageDelta * pageContentHeightMm;
  const heightMm = Math.min(linkHeightPx * mmPerPx, pageContentHeightMm - yOnPage);

  if (heightMm <= 0) return null;

  return {
    pageIndex: startPageIndex + pageDelta,
    x: marginMm + linkLeftPx * mmPerPx,
    y: marginMm + yOnPage,
    w: linkWidthPx * mmPerPx,
    h: heightMm,
    url,
  };
}

export function formatPdfExportError(error: unknown): string {
  const message = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  if (message.includes('tainted') || message.includes('cors') || message.includes('securityerror')) {
    return 'Không thể chụp một số hình ảnh ngoài do hạn chế bảo mật CORS. Vui lòng kiểm tra lại ảnh hoặc thử tải lại.';
  }
  if (message.includes('import') || message.includes('module') || message.includes('chunk')) {
    return 'Thư viện xuất PDF chưa tải kịp. Vui lòng bấm "Thử lại" sau vài giây.';
  }
  return 'Chưa thể tạo file PDF lúc này. Vui lòng bấm "Thử lại".';
}

async function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (img.complete && img.naturalWidth > 0) return;
      await new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 2500);
        img.addEventListener(
          'load',
          () => {
            window.clearTimeout(timer);
            resolve();
          },
          { once: true }
        );
        img.addEventListener(
          'error',
          () => {
            window.clearTimeout(timer);
            resolve();
          },
          { once: true }
        );
      });
    })
  );
}

/**
 * Collects top-level logical capture blocks inside `.print-only` so cards and sections
 * paginate cleanly without exceeding browser max canvas height limits.
 */
function collectCaptureBlocks(root: HTMLElement): { element: HTMLElement; forceBreakBefore: boolean }[] {
  const blocks: { element: HTMLElement; forceBreakBefore: boolean }[] = [];
  const sections = Array.from(root.children) as HTMLElement[];

  sections.forEach((section, secIdx) => {
    const isBreakSection = secIdx > 0 && section.classList.contains('print-break-before');
    const articles = Array.from(section.querySelectorAll(':scope article')) as HTMLElement[];

    // Check if this section holds project cards (Bài 1..6) so each article is its own crisp block
    const projectCards = articles.filter((el) => el.id.startsWith('bai-'));
    if (projectCards.length > 0) {
      const headerBlock = section.querySelector(':scope > div > div:first-child') as HTMLElement | null;
      if (headerBlock) {
        blocks.push({ element: headerBlock, forceBreakBefore: isBreakSection });
      }
      projectCards.forEach((card, idx) => {
        blocks.push({ element: card, forceBreakBefore: idx === 0 && !headerBlock && isBreakSection });
      });
    } else {
      blocks.push({ element: section, forceBreakBefore: isBreakSection });
    }
  });

  return blocks.filter((b) => b.element.getBoundingClientRect().height > 0);
}

export async function exportPortfolioToPdf(containerEl: HTMLElement): Promise<string> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas-pro'),
    import('jspdf'),
  ]);

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness promise rejects
    }
  }
  await waitForImages(containerEl);

  const pageContentWidthMm = A4_WIDTH_MM - PDF_MARGIN_MM * 2;
  const pageContentHeightMm = A4_HEIGHT_MM - PDF_MARGIN_MM * 2;
  const blockGapMm = 6;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const blocks = collectCaptureBlocks(containerEl);
  const allLinks: PdfLinkAnnotation[] = [];

  let currentPageIndex = 0;
  let cursorYmm = 0;

  for (let i = 0; i < blocks.length; i += 1) {
    const { element, forceBreakBefore } = blocks[i];

    if (forceBreakBefore && cursorYmm > 0) {
      pdf.addPage();
      currentPageIndex += 1;
      cursorYmm = 0;
    }

    const blockRect = element.getBoundingClientRect();
    const blockLinks = Array.from(element.querySelectorAll('a[href]')).map((anchor) => {
      const a = anchor as HTMLAnchorElement;
      const r = a.getBoundingClientRect();
      return {
        url: a.getAttribute('href') ?? '',
        left: r.left - blockRect.left,
        top: r.top - blockRect.top,
        width: r.width,
        height: r.height,
      };
    });

    const canvas = await html2canvas(element, {
      scale: 1.75,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#FFFFFF',
      logging: false,
      imageTimeout: 8000,
      ignoreElements: (el) => {
        if (!(el instanceof HTMLElement)) return false;
        const tag = el.tagName;
        if (tag === 'INPUT' || tag === 'FORM') return true;
        return el.classList.contains('no-print') || el.classList.contains('export-hide');
      },
    });

    const scaleFactor = blockRect.width > 0 ? canvas.width / blockRect.width : 1;
    const placement = planBlockPlacement({
      blockWidthPx: canvas.width,
      blockHeightPx: canvas.height,
      cursorYmm,
      pageContentWidthMm,
      pageContentHeightMm,
    });

    let blockStartPageIndex = currentPageIndex;
    if (placement.startedOnNewPage) {
      pdf.addPage();
      currentPageIndex += 1;
      blockStartPageIndex = currentPageIndex;
    }

    // Record mapped clickable hyperlinks relative to the block's first rendered page
    for (const rawLink of blockLinks) {
      const mapped = mapLinkRectToPdf({
        linkLeftPx: rawLink.left * scaleFactor,
        linkTopPx: rawLink.top * scaleFactor,
        linkWidthPx: rawLink.width * scaleFactor,
        linkHeightPx: rawLink.height * scaleFactor,
        mmPerPx: placement.mmPerPx,
        startPageIndex: blockStartPageIndex,
        startOffsetYmm: placement.startOffsetYmm,
        pageContentHeightMm,
        marginMm: PDF_MARGIN_MM,
        url: rawLink.url,
      });
      if (mapped) {
        allLinks.push(mapped);
      }
    }

    // Draw each slice onto its A4 page via offscreen canvas
    const sliceCanvas = document.createElement('canvas');
    const sliceCtx = sliceCanvas.getContext('2d');
    if (!sliceCtx) {
      throw new Error('Không thể khởi tạo vùng vẽ canvas.');
    }

    placement.slices.forEach((slice, sliceIdx) => {
      if (sliceIdx > 0) {
        pdf.addPage();
        currentPageIndex += 1;
      }
      sliceCanvas.width = canvas.width;
      sliceCanvas.height = slice.sourceHeight;
      sliceCtx.fillStyle = '#FFFFFF';
      sliceCtx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      sliceCtx.drawImage(
        canvas,
        0,
        slice.sourceY,
        canvas.width,
        slice.sourceHeight,
        0,
        0,
        canvas.width,
        slice.sourceHeight
      );
      const imgData = sliceCanvas.toDataURL('image/jpeg', 0.92);
      pdf.addImage(
        imgData,
        'JPEG',
        PDF_MARGIN_MM,
        PDF_MARGIN_MM + slice.destY,
        pageContentWidthMm,
        slice.destHeight,
        undefined,
        'FAST'
      );
    });

    cursorYmm = placement.nextCursorYmm;
    if (cursorYmm > 0 && i < blocks.length - 1) {
      const nextBlock = blocks[i + 1];
      if (!nextBlock.forceBreakBefore && cursorYmm + blockGapMm < pageContentHeightMm) {
        cursorYmm += blockGapMm;
      }
    }
  }

  // Overlay real clickable PDF link annotations on their exact pages
  const totalPages = pdf.getNumberOfPages();
  for (const link of allLinks) {
    if (link.pageIndex >= 0 && link.pageIndex < totalPages) {
      pdf.setPage(link.pageIndex + 1);
      pdf.link(link.x, link.y, link.w, link.h, { url: link.url });
    }
  }

  pdf.save(PDF_FILENAME);
  return PDF_FILENAME;
}
