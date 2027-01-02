import type { PortfolioSection, ProjectItem, UploadedImageRecord } from '../types/portfolio';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
] as const;

export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export interface ImageValidationResult {
  valid: boolean;
  reason?: string;
}

export function validateUploadedImage(file: { type: string; size: number }): ImageValidationResult {
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number])) {
    return { valid: false, reason: 'Chỉ hỗ trợ tệp hình ảnh PNG, JPG, WEBP hoặc GIF.' };
  }
  if (file.size <= 0) {
    return { valid: false, reason: 'Tệp hình ảnh trống.' };
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return { valid: false, reason: 'Dung lượng ảnh vượt quá giới hạn 10 MB.' };
  }
  return { valid: true };
}

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function filterProjects(
  projects: ProjectItem[],
  activeLesson: number | 'all',
  query: string
): ProjectItem[] {
  const byLesson =
    activeLesson === 'all' ? projects : projects.filter((item) => item.number === activeLesson);

  const cleanedQuery = normalizeSearchText(query);
  if (!cleanedQuery) {
    return byLesson;
  }

  return byLesson.filter((project) => {
    const haystack = normalizeSearchText(
      [
        project.code,
        project.title,
        project.moduleName,
        project.sourceFile,
        project.objective,
        project.summary,
        project.toolsUsed.join(' '),
      ].join(' ')
    );
    return haystack.includes(cleanedQuery);
  });
}

export interface EvidenceSummary {
  totalProjects: number;
  totalSlots: number;
  attachedSlots: number;
}

export function computeEvidenceSummary(
  projects: ProjectItem[],
  uploadedImages: Record<string, UploadedImageRecord>
): EvidenceSummary {
  const allSlotIds = projects.flatMap((project) => project.imageSlots.map((slot) => slot.id));
  const attachedSlots = allSlotIds.filter((slotId) => Boolean(uploadedImages[slotId]?.dataUrl)).length;

  return {
    totalProjects: projects.length,
    totalSlots: allSlotIds.length,
    attachedSlots,
  };
}

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseSection(value: string | null | undefined): PortfolioSection {
  if (value === 'about' || value === 'projects' || value === 'reflection') {
    return value;
  }
  return 'about';
}

export function getImageStorageKey(slotId: string): string {
  return `portfolio-img:${slotId.trim()}`;
}

export const SUBMISSION_LINKS_STORAGE_KEY = 'portfolio-submission-links-v1';

export interface SubmissionUrlValidation {
  valid: boolean;
  url: string;
  reason?: string;
}

export function normalizeAndValidateSubmissionUrl(rawUrl: string): SubmissionUrlValidation {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, url: '' };
  }
  if (!isSafeExternalUrl(trimmed)) {
    return {
      valid: false,
      url: trimmed,
      reason: 'Vui lòng nhập đường link hợp lệ bắt đầu bằng https:// hoặc http://.',
    };
  }
  return { valid: true, url: trimmed };
}


export function parseStoredLinks(
  rawJson: string | null,
  defaults: Record<string, string>
): Record<string, string> {
  const result: Record<string, string> = { ...defaults };

  if (!rawJson) {
    return result;
  }

  try {
    const parsed: unknown = JSON.parse(rawJson);

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return result;
    }

    const storedLinks = parsed as Record<string, unknown>;

    for (const [key, value] of Object.entries(storedLinks)) {
      if (typeof value === 'string') {
        const trimmed = value.trim();

        if (trimmed === '' || isSafeExternalUrl(trimmed)) {
          result[key] = trimmed;
        }
      }
    }

    const hasNewBai7Link =
      typeof storedLinks['bai-7'] === 'string' &&
      (storedLinks['bai-7'] as string).trim() !== '' &&
      isSafeExternalUrl((storedLinks['bai-7'] as string).trim());

    const hasOldAppendixLink =
      typeof storedLinks['appendix'] === 'string' &&
      (storedLinks['appendix'] as string).trim() !== '' &&
      isSafeExternalUrl((storedLinks['appendix'] as string).trim());

    if (!hasNewBai7Link && hasOldAppendixLink) {
      result['bai-7'] = (storedLinks['appendix'] as string).trim();
    }

    delete result['appendix'];

    return result;
  } catch {
    return result;
  }
}

