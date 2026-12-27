import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEvidenceSummary,
  filterProjects,
  getImageStorageKey,
  isSafeExternalUrl,
  normalizeAndValidateSubmissionUrl,
  normalizeSearchText,
  parseSection,
  parseStoredLinks,
  validateUploadedImage,
} from './portfolioLogic';
import type { ProjectItem } from '../types/portfolio';

const sampleProjects: ProjectItem[] = [
  {
    id: 'bai-1',
    number: 1,
    code: 'Mục 1.4 – BT 1',
    title: 'Thao tác cơ bản với tệp tin và thư mục',
    shortTitle: 'Quản trị tệp tin',
    moduleName: 'Bài 1',
    sourceFile: 'tmpqcdxzp_nguyen-hoang-long.docx',
    objective: 'Thành thạo File Explorer.',
    summary: 'Tạo thư mục ThucHanh_NguyenHoangLong trên ổ D:.',
    toolsUsed: ['Windows File Explorer'],
    stickerKey: 'pixelCoding',
    processSteps: [],
    outcomes: [],
    imageSlots: [
      { id: 'slot-1', sourceFile: 'tmpqcdxzp_nguyen-hoang-long.docx', figureLabel: 'Hình 1', title: 'Tạo thư mục' },
      { id: 'slot-2', sourceFile: 'tmpqcdxzp_nguyen-hoang-long.docx', figureLabel: 'Hình 2', title: 'Đổi tên tệp' },
    ],
  },
  {
    id: 'bai-5',
    number: 5,
    code: 'Mục 5.4 – BT 2',
    title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    shortTitle: 'Sáng tạo với AI',
    moduleName: 'Bài 5',
    sourceFile: 'tmpf0n0i2_26042501_nguyen-hoang-long_-bai-2-cua-bai-5-tuan-78.docx',
    objective: 'Tạo slide Canva.',
    summary: 'Thuyết trình thiên nhiên với Canva AI và Google Gemini.',
    toolsUsed: ['Canva AI', 'Google Gemini'],
    stickerKey: 'realStudy',
    processSteps: [],
    outcomes: [],
    imageSlots: [
      {
        id: 'slot-3',
        sourceFile: 'tmpf0n0i2_26042501_nguyen-hoang-long_-bai-2-cua-bai-5-tuan-78.docx',
        figureLabel: 'Hình 1',
        title: 'Trang bìa slide',
      },
    ],
  },
];

test('validateUploadedImage accepts valid image MIME types and rejects invalid ones', () => {
  assert.deepEqual(validateUploadedImage({ type: 'image/png', size: 1024 }), { valid: true });
  assert.deepEqual(validateUploadedImage({ type: 'image/jpeg', size: 50000 }), { valid: true });

  const badType = validateUploadedImage({ type: 'application/pdf', size: 1024 });
  assert.equal(badType.valid, false);

  const tooLarge = validateUploadedImage({ type: 'image/png', size: 12 * 1024 * 1024 });
  assert.equal(tooLarge.valid, false);

  const empty = validateUploadedImage({ type: 'image/webp', size: 0 });
  assert.equal(empty.valid, false);
});

test('normalizeSearchText removes Vietnamese diacritics and lowercases accurately', () => {
  assert.equal(normalizeSearchText('Đánh giá Burnout ở Việt Nam'), 'danh gia burnout o viet nam');
  assert.equal(normalizeSearchText('  Sáng Tạo Nội Dung Số  '), 'sang tao noi dung so');
});

test('filterProjects filters by lesson number and accent-insensitive query', () => {
  assert.equal(filterProjects(sampleProjects, 'all', '').length, 2);
  assert.equal(filterProjects(sampleProjects, 1, '').length, 1);
  assert.equal(filterProjects(sampleProjects, 1, '')[0]?.id, 'bai-1');
  assert.equal(filterProjects(sampleProjects, 'all', 'canva').length, 1);
  assert.equal(filterProjects(sampleProjects, 'all', 'thao tac').length, 1);
  assert.equal(filterProjects(sampleProjects, 5, 'file explorer').length, 0);
});

test('computeEvidenceSummary counts total slots and attached images accurately', () => {
  const summary = computeEvidenceSummary(sampleProjects, {
    'slot-1': { dataUrl: 'data:image/png;base64,abc', fileName: 'step1.png', updatedAt: 1 },
    'unrelated-slot': { dataUrl: 'data:image/png;base64,xyz', fileName: 'other.png', updatedAt: 2 },
  });
  assert.deepEqual(summary, { totalProjects: 2, totalSlots: 3, attachedSlots: 1 });
});

test('isSafeExternalUrl allows only http and https protocols', () => {
  assert.equal(isSafeExternalUrl('https://canva.link/a8ld5f5cwwrl1w7'), true);
  assert.equal(isSafeExternalUrl('http://example.com'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('not-a-url'), false);
});

test('parseSection defaults unknown values to about', () => {
  assert.equal(parseSection('projects'), 'projects');
  assert.equal(parseSection('reflection'), 'reflection');
  assert.equal(parseSection('appendix'), 'appendix');
  assert.equal(parseSection('unknown'), 'about');
  assert.equal(parseSection(null), 'about');
});

test('getImageStorageKey builds trimmed deterministic keys', () => {
  assert.equal(getImageStorageKey(' bai-1-fig-1 '), 'portfolio-img:bai-1-fig-1');
});

test('normalizeAndValidateSubmissionUrl trims valid URLs, allows clearing, and rejects invalid protocols', () => {
  assert.deepEqual(normalizeAndValidateSubmissionUrl('  '), { valid: true, url: '' });
  assert.deepEqual(normalizeAndValidateSubmissionUrl('  https://canva.link/a8ld5f5cwwrl1w7  '), {
    valid: true,
    url: 'https://canva.link/a8ld5f5cwwrl1w7',
  });

  const invalid = normalizeAndValidateSubmissionUrl('ftp://example.com');
  assert.equal(invalid.valid, false);
  assert.ok(invalid.reason);

  const scriptUrl = normalizeAndValidateSubmissionUrl('javascript:alert(1)');
  assert.equal(scriptUrl.valid, false);

  const missingProto = normalizeAndValidateSubmissionUrl('canva.link/abc');
  assert.equal(missingProto.valid, false);
});

test('parseStoredLinks merges defaults safely and drops corrupted or unsafe values', () => {
  const defaults = { 'bai-5': 'https://canva.link/a8ld5f5cwwrl1w7' };

  assert.deepEqual(parseStoredLinks(null, defaults), defaults);
  assert.deepEqual(parseStoredLinks('{invalid json', defaults), defaults);
  assert.deepEqual(parseStoredLinks('["array"]', defaults), defaults);

  const saved = JSON.stringify({
    'bai-1': 'https://drive.google.com/file/d/123',
    'bai-2': 'javascript:alert(1)',
    'bai-3': 42,
    'bai-5': '',
  });
  assert.deepEqual(parseStoredLinks(saved, defaults), {
    'bai-1': 'https://drive.google.com/file/d/123',
    'bai-5': '',
  });
});

