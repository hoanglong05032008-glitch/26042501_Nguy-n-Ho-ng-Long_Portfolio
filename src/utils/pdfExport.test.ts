import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPdfExportError,
  mapLinkRectToPdf,
  PDF_FILENAME,
  planBlockPlacement,
} from './pdfExport';

test('PDF_FILENAME matches requested filename exactly', () => {
  assert.equal(PDF_FILENAME, 'Portfolio_NguyenHoangLong_26042501.pdf');
});

test('planBlockPlacement fits short block on current page when space permits', () => {
  const plan = planBlockPlacement({
    blockWidthPx: 1000,
    blockHeightPx: 500,
    cursorYmm: 20,
    pageContentWidthMm: 190,
    pageContentHeightMm: 277,
  });

  assert.equal(plan.startedOnNewPage, false);
  assert.equal(plan.slices.length, 1);
  assert.equal(plan.startOffsetYmm, 20);
  assert.ok(Math.abs(plan.slices[0].destHeight - 95) < 0.01);
  assert.ok(Math.abs(plan.nextCursorYmm - 115) < 0.01);
});

test('planBlockPlacement moves a single-page block to next page when remaining space is too small', () => {
  const plan = planBlockPlacement({
    blockWidthPx: 1000,
    blockHeightPx: 600,
    cursorYmm: 220,
    pageContentWidthMm: 190,
    pageContentHeightMm: 277,
  });

  assert.equal(plan.startedOnNewPage, true);
  assert.equal(plan.startOffsetYmm, 0);
  assert.equal(plan.slices.length, 1);
  assert.equal(plan.slices[0].startNewPage, true);
});

test('planBlockPlacement slices a multi-page block across consecutive A4 pages', () => {
  const plan = planBlockPlacement({
    blockWidthPx: 1000,
    blockHeightPx: 3000, // ~570mm -> 3 A4 pages of 277mm
    cursorYmm: 0,
    pageContentWidthMm: 190,
    pageContentHeightMm: 277,
  });

  assert.equal(plan.slices.length, 3);
  assert.equal(plan.slices[0].sourceY, 0);
  assert.equal(plan.slices[1].startNewPage, true);
  assert.equal(plan.slices[2].startNewPage, true);
  const totalConsumed = plan.slices.reduce((sum, s) => sum + s.sourceHeight, 0);
  assert.equal(totalConsumed, 3000);
});

test('mapLinkRectToPdf maps safe URLs accurately across pages and rejects unsafe protocols', () => {
  const onPageTwo = mapLinkRectToPdf({
    linkLeftPx: 100,
    linkTopPx: 1600, // 1600 * 0.19 = 304mm -> page 2 (delta 1, y=27mm)
    linkWidthPx: 400,
    linkHeightPx: 30,
    mmPerPx: 0.19,
    startPageIndex: 1,
    startOffsetYmm: 0,
    pageContentHeightMm: 277,
    marginMm: 10,
    url: 'https://canva.link/a8ld5f5cwwrl1w7',
  });

  assert.ok(onPageTwo);
  assert.equal(onPageTwo.pageIndex, 2);
  assert.ok(Math.abs(onPageTwo.x - 29) < 0.01);
  assert.ok(Math.abs(onPageTwo.y - 37) < 0.01);

  const unsafe = mapLinkRectToPdf({
    linkLeftPx: 0,
    linkTopPx: 0,
    linkWidthPx: 100,
    linkHeightPx: 20,
    mmPerPx: 0.19,
    startPageIndex: 0,
    startOffsetYmm: 0,
    pageContentHeightMm: 277,
    marginMm: 10,
    url: 'javascript:alert(1)',
  });
  assert.equal(unsafe, null);
});

test('formatPdfExportError returns user-friendly Vietnamese messages for CORS, library load, and general errors', () => {
  assert.match(formatPdfExportError(new Error('Tainted canvases may not be exported')), /CORS/);
  assert.match(formatPdfExportError(new Error('Failed to fetch dynamically imported module')), /Thư viện xuất PDF/);
  assert.match(formatPdfExportError(new Error('boom')), /Thử lại/);
});
