import realHeroImg from '../assets/images/real_cat_hero_tech_1798307792787.jpg';
import realStudyImg from '../assets/images/real_cat_study_1798307791489.jpg';
import pixelCodingImg from '../assets/images/pixel_cat_coding_1798307793137.jpg';
import pixelWaveImg from '../assets/images/pixel_cat_wave_1798307793183.jpg';
import type { AppendixModule, ProjectItem, ReflectionPillar } from '../types/portfolio';
// Bài 1
import bai1_1 from '../assets/images/bai1-1-home.png.png';
import bai1_2 from '../assets/images/bai1-2-new-menu.png.png';
import bai1_3 from '../assets/images/bai1-3-folder-menu.png.jpg';
import bai1_4 from '../assets/images/bai1-4-thuchanh-folder.png.png';
import bai1_5 from '../assets/images/bai1-5-empty-folder.png.png';

// Bài 3
import bai3_1 from '../assets/images/bai3-1-summary.png.png';
import bai3_2 from '../assets/images/bai3-2-prompt-context.png.png';
import bai3_3 from '../assets/images/bai3-3-prompt-steps.png.png';

// Bài 4
import bai4_1 from '../assets/images/bai4-1-trello-card.png.png';
import bai4_2 from '../assets/images/bai4-2-trello-board.png.png';
import bai4_3 from '../assets/images/bai4-3-google-docs.png.png';

// Bài 5
import bai5_1 from '../assets/images/bai5-1-prompt-canva.png.png';
import bai5_2 from '../assets/images/bai5-2-canva-slides.jpg.png';
import bai5_3 from '../assets/images/bai5-3-palette-slides.jpg.png';

// Bài 6
import bai6_1 from '../assets/images/bai6-1-infographic-ai.pn.png';
// Cấu hình link minh chứng mặc định hiển thị cho mọi người xem công khai.
// Người dùng vẫn có thể tự sửa/thêm tạm trên trình duyệt (lưu vào localStorage).
 export const DEFAULT_SUBMISSION_LINKS: Record<string, string> = {
  'bai-1': 'https://docs.google.com/document/d/15aWB0qv6bbF8yttG-K3Guv2RsHa82aVg/edit?usp=sharing',
  'bai-2': 'https://docs.google.com/document/d/1G55JhHFV7qPFmnrlBMX-c9vN21TC6v--/edit?usp=sharing',
  'bai-3': 'https://docs.google.com/document/d/1GpRNPna_d5ClmlaqKzlSYzJCKHENfOho/edit?usp=sharing',
  'bai-4': 'https://docs.google.com/document/d/1USv9rAU0sWwKIXRt49wlN8oo_m67P7Zt/edit?usp=sharing',
  'bai-5': 'https://canva.link/a8ld5f5cwwrl1w7',
  'bai-6': 'https://docs.google.com/document/d/1Fjlp_SNmtPkZcimmj6JKNTBLHbEKN1hm/edit?usp=sharing',
  appendix: 'https://docs.google.com/document/d/1oypraqXSkCzQNsqgD0FTCI7FJgzB9G8a/edit?usp=sharing',
};


export const CAT_ASSETS = {
  realHero: realHeroImg,
  realStudy: realStudyImg,
  pixelCoding: pixelCodingImg,
  pixelWave: pixelWaveImg,
} as const;

export const STUDENT_PROFILE = {
  fullName: 'Nguyễn Hoàng Long',
  studentId: '26042501',
  university: 'Đại học Quốc gia Hà Nội',
  course: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo (VNU1001)',
  courseShort: 'VNU1001',
  major: 'Tâm lý giáo dục liên văn hóa',
  majorEn: 'Intercultural Educational Psychology',
  aiTool: 'Google Gemini',
  hobbies: [
    'Chơi cầu lông (Badminton)',
    'Ăn bánh ngọt',
    'Đi chơi với người bạn tạo cảm giác vui vẻ',
  ],
  learningGoal:
    'Từ học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo, em đặt mục tiêu làm chủ các công cụ kỹ thuật số và AI để nghiên cứu, phát triển các giải pháp hỗ trợ tâm lý cộng đồng. Cụ thể, hướng tới việc xây dựng và ứng dụng chatbot AI tư vấn tâm lý, trợ giúp hiệu quả cho những người gặp khó khăn, không đủ điều kiện kinh tế để tiếp cận dịch vụ tư vấn trực tiếp.',
  portfolioGoal:
    'Hệ thống hóa toàn bộ tiến trình học tập, lưu trữ minh chứng và sản phẩm công nghệ số xuyên suốt học phần, xây dựng hồ sơ năng lực cá nhân sẵn sàng cho học tập và công việc tương lai.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bai-1',
    number: 1,
    code: 'Mục 1.4 – BT 1',
    title: 'Thao tác cơ bản với tệp tin và thư mục',
    shortTitle: 'Tệp tin & thư mục',
    moduleName: 'Bài 1',
    sourceFile: 'tmpqcdxzp_nguyen-hoang-long.docx',
    objective:
      'Nắm vững kỹ năng quản lý, tổ chức tệp tin và thao tác File Explorer trên Windows 11.',
    summary:
      'Thực hiện trọn vẹn quy trình 7 bước trên ổ đĩa Local Disk (D:): khởi tạo thư mục gốc, tạo/đổi tên tệp, xây dựng thư mục con, sao chép, xóa vĩnh viễn và khôi phục từ Recycle Bin.',
    toolsUsed: ['Windows 11 File Explorer', 'Notepad', 'Recycle Bin'],
    stickerKey: 'pixelCoding',
    highlights: [
      { label: 'Thư mục gốc', value: 'D:\\ThucHanh_NguyenHoangLong' },
      { label: 'Thư mục con', value: 'TaiLieu' },
      { label: 'Tệp thực hành', value: 'GhiChuQuanTrong.txt, DiChuyen.txt' },
    ],
    processSteps: [
      {
        step: 'Mở File Explorer',
        detail: 'Nhấn tổ hợp Windows + E và truy cập ổ đĩa Local Disk (D:).',
      },
      {
        step: 'Tạo thư mục gốc',
        detail: 'Chuột phải → New → Folder, đặt tên “ThucHanh_NguyenHoangLong”.',
      },
      {
        step: 'Tạo và đổi tên tệp',
        detail: 'Tạo tệp tin văn bản GhiChu.txt rồi đổi tên thành GhiChuQuanTrong.txt.',
      },
      {
        step: 'Tạo thư mục con',
        detail: 'Tạo thư mục con mang tên “TaiLieu” bên trong thư mục gốc.',
      },
      {
        step: 'Sao chép tệp tin',
        detail: 'Copy tệp GhiChuQuanTrong.txt và dán vào thư mục con TaiLieu.',
      },
      {
        step: 'Thử nghiệm xóa vĩnh viễn',
        detail: 'Tạo tệp DiChuyen.txt và thực hiện thao tác Shift + Delete.',
      },
      {
        step: 'Xóa tạm & Khôi phục',
        detail: 'Xóa tệp GhiChuQuanTrong.txt vào Recycle Bin, sau đó chọn Restore để khôi phục lại thư mục.',
      },
    ],
    outcomes: [
      'Cấu trúc thư mục gọn gàng, khoa học và dễ tra cứu trên ổ D:.',
      'Phân biệt chính xác giữa Copy/Paste, Delete thường (vào Recycle Bin) và Shift + Delete (xóa vĩnh viễn).',
      'Chủ động khôi phục được tệp tin bị xóa nhầm qua Recycle Bin.',
    ],
    imageSlots: [
      {
        id: 'b1-fig1',
        sourceFile: bai1_1,
        figureLabel: 'Ảnh 1',
        title: 'Tạo thư mục ổ D:',
        description: 'Khởi tạo thư mục ThucHanh_NguyenHoangLong trên ổ đĩa Local Disk (D:).',
        aspect: '16:9',
      },
      {
        id: 'b1-fig2',
        sourceFile: bai1_2,
        figureLabel: 'Ảnh 2',
        title: 'Đổi tên GhiChu.txt',
        description: 'Tạo tệp văn bản GhiChu.txt và đổi tên thành GhiChuQuanTrong.txt.',
        aspect: '16:9',
      },
      {
        id: 'b1-fig3',
        sourceFile: bai1_3,
        figureLabel: 'Ảnh 3',
        title: 'Copy sang thư mục TaiLieu',
        description: 'Tạo thư mục con TaiLieu và sao chép tệp GhiChuQuanTrong.txt vào bên trong.',
        aspect: '16:9',
      },
      {
        id: 'b1-fig4',
        sourceFile: bai1_4,
        figureLabel: 'Ảnh 4',
        title: 'Recycle Bin & Khôi phục',
        description: 'Thao tác Shift + Delete với DiChuyen.txt và khôi phục GhiChuQuanTrong.txt từ Recycle Bin.',
        aspect: '16:9',
      },
    ],
  },
  {
    id: 'bai-2',
    number: 2,
    code: 'Mục 2.4 – BT 2',
    title: 'Tìm kiếm và đánh giá thông tin học thuật',
    shortTitle: 'Thông tin học thuật',
    moduleName: 'Bài 2',
    sourceFile: 'tmpldfbmw_new-microsoft-word-document-6 (2).docx',
    objective:
      'Tìm kiếm, sàng lọc và đánh giá độ tin cậy của 10 tài liệu nghiên cứu về chủ đề “Burnout ở Việt Nam”.',
    summary:
      'Khai thác Google Scholar, cơ sở dữ liệu tạp chí khoa học, sách chuyên khảo và nguồn internet mở; đối chiếu đầy đủ tác giả, cơ quan xuất bản, phương pháp, trích dẫn APA 7, tính cập nhật và mức độ tin cậy.',
    toolsUsed: ['Google Scholar', 'Tạp chí chuyên ngành', 'Sách chuyên khảo', 'Nguồn mở internet'],
    stickerKey: 'realStudy',
    highlights: [
      { label: 'Chủ đề nghiên cứu', value: 'Burnout ở Việt Nam' },
      { label: 'Tổng số tài liệu', value: '10 nguồn đối chiếu' },
      { label: 'Bậc ưu tiên cao nhất', value: 'Google Scholar / Tạp chí chuyên ngành' },
    ],
    academicRanking: [
      'Bậc 1 (Cao nhất): Google Scholar / Tạp chí chuyên ngành có phản biện khoa học.',
      'Bậc 2: Sách chuyên khảo (tổng quan lý thuyết, khung khái niệm nền tảng).',
      'Bậc 3: Nguồn mở internet (tham khảo phổ thông, cần kiểm chứng cẩn trọng).',
    ],
    academicSources: [
      {
        sourceName: 'Tạp chí chuyên ngành',
        title: 'Nghiên cứu về Burnout',
        authors: 'Huỳnh Kim Ngọc và cs. (2026)',
        institution: 'Tạp chí Giáo dục',
        year: '2026',
        method: 'Bảng hỏi, ĐCCX',
        citations: 'Tạp chí Giáo dục, 26(03)',
        recency: '05/02/2026',
        note: 'Rất đáng tin cậy, phù hợp, tính cập nhật cao.',
      },
      {
        sourceName: 'Tạp chí chuyên ngành',
        title: 'Nghiên cứu sức khỏe tâm thần & Burnout',
        authors: 'Đặng Thanh Tùng và cs. (2026)',
        institution: 'Viện Sức khỏe Tâm thần, BV Bạch Mai',
        year: '2026',
        method: 'Chọn mẫu, xử lý số liệu',
        citations: 'Tạp chí Y học Cộng đồng, 67',
        recency: '05/03/2026',
        note: 'Đáng tin cậy, thực tiễn y tế cao.',
      },
      {
        sourceName: 'Tạp chí chuyên ngành',
        title: 'Burnout trong tâm lý giáo dục mầm non',
        authors: 'Nguyễn Tuấn Vĩnh và cs. (2026)',
        institution: 'ĐH Sư phạm Huế, ĐH RMIT',
        year: '2026',
        method: 'Thang đo CBI',
        citations: 'Tạp chí KH ĐH Sư phạm TPHCM, 23(6)',
        recency: '27/06/2026',
        note: 'Đáng tin cậy, chuyên sâu tâm lý mầm non.',
      },
      {
        sourceName: 'Tạp chí chuyên ngành',
        title: 'Khảo sát hội chứng Burnout lâm sàng',
        authors: 'Lý Quốc Trung và cs. (2026)',
        institution: 'Bệnh viện Sản-Nhi Sóc Trăng',
        year: '2026',
        method: 'Thang đo MBI',
        citations: 'Tạp chí Y Dược học Quân sự, 51(9)',
        recency: '28/09/2026',
        note: 'Đáng tin cậy, thực tế lâm sàng.',
      },
      {
        sourceName: 'Tạp chí chuyên ngành',
        title: 'Burnout ở học sinh THPT',
        authors: 'Trần Thị Cẩm Tú & Vũ Bá Tuấn (2026)',
        institution: 'ĐH Sư phạm Hà Nội, KU Leuven',
        year: '2026',
        method: 'Thang đo MBI-SS',
        citations: 'Tạp chí Giáo dục, 26(11)',
        recency: '05/06/2026',
        note: 'Đáng tin cậy, chuẩn học sinh THPT.',
      },
      {
        sourceName: 'Sách chuyên khảo',
        title: 'Tổng quan lý thuyết Burnout',
        authors: 'Robert W. Motta (2024)',
        institution: 'IntechOpen London',
        year: '2024',
        method: 'Tổng quan tài liệu, định lượng',
        citations: 'Sách chuyên khảo',
        recency: '2024',
        note: 'Tham khảo lý thuyết tổng quan, ít tính thời sự Việt Nam.',
      },
      {
        sourceName: 'Sách chuyên khảo',
        title: 'Work-Life balance & kiệt sức',
        authors: 'Andreas Schwingshackl và cs. (2017)',
        institution: 'Frontiers Media',
        year: '2017',
        method: 'Y văn, khảo sát',
        citations: 'Sách chuyên khảo',
        recency: '2017',
        note: 'Khá đáng tin cậy về Work-Life balance, nhưng hơi cũ.',
      },
      {
        sourceName: 'Tạp chí chuyên ngành',
        title: 'Burnout ở học sinh Gen Z',
        authors: 'Phạm Minh Thu và cs. (2026)',
        institution: 'Viện Xã hội học và Tâm lý học',
        year: '2026',
        method: 'Thang đo Rosenberg, School Burnout Inventory',
        citations: 'VNU Journal of Social Sciences and Humanities, 12(2)',
        recency: '30/06/2026',
        note: 'Rất đáng tin cậy về học sinh Gen Z.',
      },
      {
        sourceName: 'Nguồn mở internet',
        title: 'Bài viết phổ biến kiến thức về căng thẳng',
        authors: 'Tác giả mạng (Nguyễn Thị Thảo)',
        institution: 'VnExpress, Sức Khỏe Đời Sống',
        year: '2026',
        method: 'Công cụ PSS-10',
        citations: 'Nguồn mở internet',
        recency: '01/05/2026',
        note: 'Cần cẩn trọng, mang tính phổ thông không chuyên sâu.',
      },
      {
        sourceName: 'Nguồn mở internet',
        title: 'Tin tức tổng hợp',
        authors: 'Không rõ tác giả',
        institution: 'Báo Đảng Cộng Sản',
        year: '2025',
        method: 'Tổng hợp thông tin',
        citations: 'Nguồn mở internet',
        recency: '09/08/2025',
        note: 'Cần thận trọng khi dùng cho nghiên cứu khoa học.',
      },
    ],
    processSteps: [
      {
        step: 'Xác định chủ đề & từ khóa',
        detail: 'Tập trung khai thác chủ đề “Burnout ở Việt Nam” gắn trực tiếp với ngành Tâm lý giáo dục liên văn hóa.',
      },
      {
        step: 'Thu thập 10 tài liệu đa tầng',
        detail: 'Tìm kiếm song song trên Google Scholar, tạp chí chuyên ngành, sách chuyên khảo và nguồn mở internet.',
      },
      {
        step: 'Xếp hạng & phản biện độ tin cậy',
        detail: 'Đối chiếu tác giả, cơ quan, phương pháp, trích dẫn APA 7 và tính cập nhật của từng tài liệu.',
      },
    ],
    outcomes: [
      'Hoàn thành bảng đối chiếu 10 tài liệu thực tế với đầy đủ thông tin phương pháp, cơ quan xuất bản và tính cập nhật.',
      'Chuẩn hóa nguyên tắc xếp hạng: Google Scholar / Tạp chí chuyên ngành > Sách chuyên khảo > Nguồn mở internet.',
    ],
    imageSlots: [],
  },
  {
    id: 'bai-3',
    number: 3,
    code: 'Mục 3.4 – BT 2',
    title: 'Viết Prompt hiệu quả cho các tác vụ học tập',
    shortTitle: 'Prompt Engineering',
    moduleName: 'Bài 3',
    sourceFile: 'tmpqcdxzp_nguyen-hoang-long.docx',
    objective:
      'Thực hành kỹ năng kỹ nghệ prompt (Prompt Engineering) trên AI để tối ưu hóa học tập qua 3 tác vụ thực tế.',
    summary:
      'Đối chiếu kết quả 3 cấp độ (Cơ bản → Cải tiến → Nâng cao) cho các tác vụ tóm tắt nghiên cứu Parental Burnout (Phan Thị Lý & Lăng Huy), giải thích Tính quyết định vs. Ý chí tự do và tạo câu hỏi ôn tập Burnout học đường.',
    toolsUsed: ['Google Gemini', 'Microsoft Word'],
    stickerKey: 'pixelCoding',
    highlights: [
      { label: 'Số tác vụ thực tế', value: '3 tác vụ học tập' },
      { label: 'Cấp độ thiết kế', value: 'Cơ bản → Cải tiến → Nâng cao' },
      { label: 'Nguyên tắc cốt lõi', value: '5 nguyên tắc vàng' },
    ],
    promptTasks: [
      {
        taskTitle: 'Tác vụ 1: Tóm tắt bài đọc nghiên cứu về Parental Burnout (PB) tại Việt Nam (Phan Thị Lý & Lăng Huy)',
        context: 'Xử lý tài liệu nghiên cứu khoa học dài thành bản tóm tắt chuẩn xác, dễ học.',
        basicPrompt: '“Giờ tôi cần bạn tóm tắt cho tôi file tôi đã gửi”',
        improvedPrompt:
          'Thêm bối cảnh, đối tượng (sinh viên), giới hạn 500 từ, yêu cầu định dạng số và gạch đầu dòng.',
        advancedPrompt:
          'Khung [TÔI MUỐN BẠN LÀ...] chuyên gia tóm tắt, kèm ví dụ mẫu, quy trình 2 bước (phân tích → tóm tắt), ký hiệu dấu cộng/gạch đầu dòng rõ ràng.',
        evaluation:
          'Cơ bản còn lan man, dài dòng; Cải tiến rõ ràng hơn; Nâng cao ngắn gọn và bám đúng trọng tâm nghiên cứu.',
      },
      {
        taskTitle: 'Tác vụ 2: Giải thích khái niệm “Tính quyết định vs. Ý chí tự do”',
        context: 'Hiểu sâu hai khái niệm triết học và khoa học nhận thức trừu tượng.',
        basicPrompt: 'Hỏi định nghĩa trực tiếp hai khái niệm.',
        improvedPrompt: 'Đặt bối cảnh học sinh/sinh viên và giới hạn độ dài 500 từ.',
        advancedPrompt:
          'Đóng vai chuyên gia, thực hiện quy trình 2 bước phân tích & tổng hợp với ký hiệu trình bày trực quan.',
        evaluation:
          'Cơ bản quá dài và nặng triết học hàn lâm; Cải tiến gọn gàng hơn; Nâng cao dễ nhớ, đối chiếu triết học – khoa học nhận thức rõ nét.',
      },
      {
        taskTitle: 'Tác vụ 3: Tạo bộ câu hỏi ôn tập chủ đề Burnout học đường',
        context: 'Ôn tập nhanh và nhớ kiến thức trọng tâm trước kỳ thi giữa kỳ.',
        basicPrompt: '“Tạo bộ câu hỏi ôn tập chủ đề Burnout dạng liệt kê”',
        improvedPrompt: 'Giới hạn 5 câu hỏi ôn thi giữa kỳ trọng tâm.',
        advancedPrompt:
          'Yêu cầu 3 câu hỏi cốt lõi ngắn gọn dễ nhớ kèm phần giải thích súc tích.',
        evaluation:
          'Cơ bản câu hỏi quá dài, đáp án rườm rà; Cải tiến khá tập trung; Nâng cao cực kỳ hiệu quả để ôn thi.',
      },
    ],
    promptComparisonTable: [
      {
        criteria: 'Mức độ cụ thể',
        basic: 'Chung chung, ít ngữ cảnh',
        improved: 'Có đối tượng, mục tiêu và giới hạn từ',
        advanced: 'Đầy đủ vai trò, quy trình 2 bước và ví dụ mẫu',
      },
      {
        criteria: 'Cấu trúc trình bày',
        basic: 'Văn bản dài, lan man',
        improved: 'Chia mục và gạch đầu dòng rõ ràng',
        advanced: 'Ký hiệu cộng/gạch rõ, đối chiếu trực quan',
      },
      {
        criteria: 'Hiệu quả ôn tập & học tập',
        basic: 'Tốn thời gian đọc lọc',
        improved: 'Tập trung hơn vào trọng tâm',
        advanced: 'Ngắn gọn, dễ nhớ, sát nhu cầu thi cử',
      },
    ],
    promptGoldenRules: [
      'Rõ ràng và cụ thể (Be Specific)',
      'Cung cấp bối cảnh (Context)',
      'Giao vai trò (Role-playing)',
      'Quy định định dạng đầu ra (Output format)',
      'Đưa ví dụ minh họa (Few-shot prompting)',
    ],
    processSteps: [
      {
        step: 'Xây dựng câu lệnh 3 cấp độ',
        detail: 'Viết lần lượt Prompt Cơ bản, Cải tiến và Nâng cao cho cả 3 tác vụ học tập thực tế.',
      },
      {
        step: 'Phân tích & đối chiếu phản hồi AI',
        detail: 'So sánh độ dài, mức độ dễ hiểu, tính chính xác và sự phù hợp với bối cảnh sinh viên.',
      },
      {
        step: 'Hệ thống hóa 5 nguyên tắc vàng',
        detail: 'Đúc kết thành bộ quy chuẩn viết prompt để tái sử dụng cho các môn học khác.',
      },
    ],
    outcomes: [
      'Hiểu rõ tác động của cấu trúc prompt đến chất lượng đầu ra của Google Gemini.',
      'Nắm vững 5 nguyên tắc vàng để tự thiết kế prompt chuyên sâu và hiệu quả.',
    ],
    imageSlots: [
      {
        id: 'b3-fig1',
        sourceFile: bai3_1,
        figureLabel: 'Ảnh 1',
        title: 'Prompt tác vụ Parental Burnout (PB)',
        description: 'Ảnh chụp đối chiếu 3 cấp độ prompt cho nghiên cứu của Phan Thị Lý & Lăng Huy.',
        aspect: '16:9',
      },
      {
        id: 'b3-fig2',
        sourceFile: bai3_2,
        figureLabel: 'Ảnh 2',
        title: 'Prompt Tính quyết định vs. Ý chí tự do',
        description: 'So sánh câu trả lời triết học hàn lâm và bản phân tích trực quan.',
        aspect: '16:9',
      },
      {
        id: 'b3-fig3',
        sourceFile: bai3_3,
        figureLabel: 'Ảnh 3',
        title: 'Bộ câu hỏi ôn tập Burnout học đường',
        description: 'Kết quả so sánh bản liệt kê dài và 3 câu hỏi cốt lõi dễ nhớ.',
        aspect: '16:9',
      },
    ],
  },
  {
    id: 'bai-4',
    number: 4,
    code: 'Mục 4.4 – BT 3',
    title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
    shortTitle: 'Hợp tác trực tuyến',
    moduleName: 'Bài 4',
    sourceFile: 'tmpepzdxq_26042501_nguyen-hoang-long_bai-3-cua-bai-4-tuan-6 (3).docx',
    objective:
      'Trải nghiệm công cụ quản lý tiến độ, lưu trữ đám mây và cộng tác làm việc nhóm trực tuyến.',
    summary:
      'Xây dựng luồng Trello 4 giai đoạn theo từng ngày trong tuần, lưu trữ đám mây trên thư mục Google Drive “Btvn môn cns” và đồng biên tập tài liệu “Khái niệm của Bệnh stress” qua Google Docs.',
    toolsUsed: ['Trello', 'Google Drive', 'Google Docs', 'Họp trực tuyến'],
    stickerKey: 'pixelWave',
    highlights: [
      { label: 'Bảng Trello', value: 'Luồng 4 bước theo ngày' },
      { label: 'Thư mục Drive', value: 'Btvn môn cns' },
      { label: 'Tệp cộng tác', value: 'Khái niệm của Bệnh stress' },
    ],
    workflowColumns: [
      { name: 'Btvn môn nmcns thứ 2', description: 'Khởi tạo danh sách đầu việc và phân công thành viên.' },
      { name: 'Đang làm (thứ 3, 4)', description: 'Cập nhật tiến độ thực hiện giữa tuần trực quan.' },
      { name: 'Chờ duyệt (thứ 5, 6)', description: 'Kiểm tra chéo bản thảo và góp ý hoàn thiện.' },
      { name: 'Đã xong (thứ 7)', description: 'Chốt sản phẩm cuối cùng và sẵn sàng nộp bài.' },
    ],
    collaborationChallenges: [
      {
        challenge: 'Thiếu tương tác trực quan khi họp nhóm online',
        solution: 'Bật camera toàn bộ buổi họp để tăng sự tập trung và kết nối giữa các thành viên.',
      },
      {
        challenge: 'Các thành viên nói chồng chéo, khó tổng hợp ý kiến',
        solution: 'Quy định giơ tay phát biểu lần lượt và phân công rõ người điều phối buổi họp.',
      },
    ],
    processSteps: [
      {
        step: 'Quản lý tiến độ (Trello)',
        detail: 'Tạo luồng 4 bước từ thứ 2 đến thứ 7 giúp dễ quan sát tiến độ và kiểm soát công việc nhóm trực quan.',
      },
      {
        step: 'Lưu trữ đám mây (Google Drive)',
        detail: 'Tạo thư mục “Btvn môn cns”, tải lên tệp “Khái niệm của Bệnh stress” để bảo vệ dữ liệu an toàn.',
      },
      {
        step: 'Soạn thảo cộng tác (Google Docs)',
        detail: 'Cộng tác trực tuyến, ghi chú khái niệm stress và đồng bộ chỉnh sửa theo thời gian thực.',
      },
    ],
    outcomes: [
      'Theo dõi tiến độ nhóm theo từng ngày rõ ràng, không thất lạc tệp tin khi gặp lỗi phần cứng.',
      'Rút ra bộ quy tắc họp online hiệu quả: bật camera, giơ tay phát biểu lần lượt và có người điều phối.',
    ],
    imageSlots: [
      {
        id: 'b4-fig1',
        sourceFile: bai4_1,
        figureLabel: 'Ảnh 1',
        title: 'Ảnh Trello 4 bước',
        description: 'Luồng Btvn môn nmcns thứ 2 → Đang làm (thứ 3,4) → Chờ duyệt (thứ 5,6) → Đã xong (thứ 7).',
        aspect: '16:9',
      },
      {
        id: 'b4-fig2',
        sourceFile: bai4_2,
        figureLabel: 'Ảnh 2',
        title: 'Ảnh Google Drive',
        description: 'Thư mục “Btvn môn cns” và tệp “Khái niệm của Bệnh stress”.',
        aspect: '16:9',
      },
      {
        id: 'b4-fig3',
        sourceFile: bai4_3,
        figureLabel: 'Ảnh 3',
        title: 'Ảnh Google Docs',
        description: 'Màn hình cộng tác soạn thảo trực tuyến và ghi chú theo thời gian thực.',
        aspect: '16:9',
      },
    ],
  },
  {
    id: 'bai-5',
    number: 5,
    code: 'Mục 5.4 – BT 2',
    title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
    shortTitle: 'AI tạo sinh & Canva',
    moduleName: 'Bài 5',
    sourceFile: 'tmpf0n0i2_26042501_nguyen-hoang-long_-bai-2-cua-bai-5-tuan-78.docx',
    objective:
      'Sử dụng AI tạo sinh để xây dựng và thiết kế nội dung số (bài thuyết trình về thiên nhiên).',
    summary:
      'Kết hợp Google Gemini, ChatGPT, Canva AI, Adobe Firefly, DALL-E và Stable Diffusion để lên ý tưởng, chọn bảng màu, tạo hình ảnh minh họa và hoàn thiện bài thuyết trình thiên nhiên trên Canva. Đây là bài tập tâm đắc nhất trong cả 6 bài.',
    toolsUsed: ['Google Gemini', 'ChatGPT', 'Canva AI', 'Adobe Firefly', 'DALL-E', 'Stable Diffusion'],
    stickerKey: 'realStudy',
    highlights: [
      { label: 'Chủ đề sản phẩm', value: 'Bài thuyết trình về thiên nhiên' },
      { label: 'Nền tảng chính', value: 'Canva / Canva AI' },
      { label: 'Mức độ yêu thích', value: 'Bài tập tâm đắc nhất' },
    ],
    colorPalette: [
      { hex: '#FFFFFF', name: 'Nền sáng' },
      { hex: '#2E7D32', name: 'Xanh lá rừng' },
      { hex: '#E3F2FD', name: 'Xanh trời nhạt' },
      { hex: '#FBC02D', name: 'Vàng ánh nắng' },
    ],
    sampleQuote:
      'Hãy trân trọng thiên nhiên vì thiên nhiên đem lại nhiều thứ hơn bạn nghĩ',
    aiToolsTable: [
      {
        tool: 'Google Gemini & ChatGPT',
        role: 'Lên ý tưởng slide, dàn bài & gợi ý bảng màu',
        strengths: 'Đề xuất cấu trúc rõ ràng cùng bảng màu (#FFFFFF, #2E7D32, #E3F2FD, #FBC02D); ChatGPT nhỉnh hơn về gợi ý hình ảnh minh họa cụ thể cho từng slide.',
        limitations: 'Cần chọn lọc và biên tập lại nội dung để giữ mạch kể chuyện tự nhiên.',
      },
      {
        tool: 'Canva AI & Adobe Firefly',
        role: 'Thiết kế slide hoàn chỉnh & tạo hình minh họa',
        strengths: 'Canva AI tạo slide hoàn chỉnh có bố cục, nội dung và phong cách đồng bộ; Adobe Firefly nổi trội ở khả năng tạo hình ảnh chất lượng.',
        limitations: 'Adobe Firefly phù hợp tạo ảnh lẻ hơn là dựng toàn bộ bộ slide.',
      },
      {
        tool: 'DALL-E & Stable Diffusion',
        role: 'Tạo hình ảnh thiên nhiên kèm thông điệp chữ',
        strengths: 'Thể hiện thông điệp “Hãy trân trọng thiên nhiên vì thiên nhiên đem lại nhiều thứ hơn bạn nghĩ”; Stable Diffusion nổi bật về độ sắc nét.',
        limitations: 'Cần tinh chỉnh câu lệnh và hậu kỳ kỹ khi lồng chữ tiếng Việt.',
      },
    ],
    processChanges: [
      'Chuyển từ thiết kế thủ công từ trang trắng sang quy trình cộng tác với AI: lên ý tưởng, phối màu và tìm chất liệu thị giác nhanh hơn.',
      'Dành nhiều thời gian hơn để tự tay dàn trang, cân chỉnh bố cục và nâng cao kỹ năng Canva cũng như xử lý hình ảnh.',
    ],
    ethicsAnalysis: [
      'Minh bạch ghi nhận các công cụ AI tạo sinh đã hỗ trợ ý tưởng và hình ảnh.',
      'Tôn trọng bản quyền và kiểm tra độ chính xác của hình ảnh/thông điệp trước khi trình bày.',
    ],
    processSteps: [
      {
        step: 'Lên dàn bài & bảng màu',
        detail: 'Dùng Google Gemini và ChatGPT xây dựng cấu trúc slide và hệ màu chủ đạo thiên nhiên.',
      },
      {
        step: 'Tạo ảnh & đối chiếu công cụ',
        detail: 'Thử nghiệm Adobe Firefly, DALL-E và Stable Diffusion để tạo hình ảnh thiên nhiên gắn thông điệp.',
      },
      {
        step: 'Hoàn thiện bài thuyết trình Canva',
        detail: 'Tự tay bố cục, chỉnh màu, chữ và xuất bản sản phẩm tại link Canva đính kèm.',
      },
    ],
    outcomes: [
      'Hoàn thiện bài thuyết trình thiên nhiên đồng bộ trên Canva (đã gắn sẵn link mặc định bên dưới).',
      'Nâng cao rõ rệt kỹ năng thiết kế Canva và xử lý hình ảnh trong quá trình thực hành.',
    ],
    imageSlots: [
      {
        id: 'b5-fig1',
        sourceFile: bai5_1,
        figureLabel: 'Ảnh 1',
        title: 'Trang bìa slide Canva',
        description: 'Bố cục mở đầu bài thuyết trình thiên nhiên hoàn thiện trên Canva.',
        aspect: '16:9',
      },
      {
        id: 'b5-fig2',
        sourceFile: bai5_2,
        figureLabel: 'Ảnh 2',
        title: 'Slide nội dung & bảng màu',
        description: 'Minh họa phối màu #FFFFFF, #2E7D32, #E3F2FD, #FBC02D trong các slide.',
        aspect: '16:9',
      },
      {
        id: 'b5-fig3',
        sourceFile: bai5_3,
        figureLabel: 'Ảnh 3',
        title: 'So sánh DALL-E & Stable Diffusion',
        description: 'Kết quả tạo ảnh thiên nhiên kèm câu thông điệp môi trường.',
        aspect: '16:9',
      },
    ],
  },
  {
    id: 'bai-6',
    number: 6,
    code: 'Mục 6.4 – BT 4',
    title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
    shortTitle: 'Đạo đức & trách nhiệm AI',
    moduleName: 'Bài 6',
    sourceFile: 'tmpxjosqg_26042501-nguyen-hoang-long--bai-4-cua-bai-6-tuan-910-2.docx',
    objective:
      'Tìm hiểu chính sách ứng dụng AI trong giáo dục, thực hành quy trình dùng AI có trách nhiệm qua bài luận “Thói quen trì hoãn và cách khắc phục ở người trẻ” và xây dựng bộ nguyên tắc cá nhân kèm Infographic.',
    summary:
      'Đối chiếu quy định của ĐHQGHN và Bộ GD&ĐT, triển khai 3 lượt prompt có đánh giá – chỉnh sửa cho bài luận, phân tích đạo đức AI, đề ra bộ nguyên tắc cá nhân và thiết kế Infographic (Hình 1).',
    toolsUsed: ['Google Gemini', 'Công cụ thiết kế Infographic', 'Microsoft Word'],
    stickerKey: 'pixelWave',
    highlights: [
      { label: 'Chủ đề bài luận', value: 'Thói quen trì hoãn và cách khắc phục ở người trẻ' },
      { label: 'Căn cứ chính sách', value: 'QĐ 3499/QĐ-ĐHQGHN · VNU1001 · TT 02/2025/TT-BGDĐT' },
      { label: 'Sản phẩm trực quan', value: 'Infographic (Hình 1)' },
    ],
    policyReferences: [
      {
        code: 'Quyết định 3499/QĐ-ĐHQGHN',
        title: 'Chính sách & hướng dẫn của ĐHQGHN về học tập số và AI',
        relevance: 'Cơ sở định hướng việc khai thác công nghệ số và AI minh bạch, đúng mục đích trong môi trường đại học.',
      },
      {
        code: 'Học phần VNU1001',
        title: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
        relevance: 'Chuẩn năng lực sử dụng AI hỗ trợ học tập chủ động, có kiểm chứng và giữ vững tư duy độc lập.',
      },
      {
        code: 'Thông tư 02/2025/TT-BGDĐT',
        title: 'Khung năng lực số của Bộ Giáo dục và Đào tạo',
        relevance: 'Khung tham chiếu về an toàn số, bảo mật dữ liệu và ứng xử có trách nhiệm trong không gian số.',
      },
    ],
    essayPrompts: [
      {
        stage: 'Prompt 1 — Lập dàn ý nghiên cứu',
        prompt: 'Đề nghị AI gợi ý khung dàn ý phân tích nguyên nhân tâm lý và giải pháp khắc phục thói quen trì hoãn ở người trẻ.',
        evaluation: 'Dàn ý ban đầu rõ ý nhưng còn khái quát, thiếu góc nhìn gần gũi với sinh viên.',
        revision: 'Chủ động chọn lọc cấu trúc phù hợp, bổ sung dẫn chứng thực tiễn học tập cá nhân.',
      },
      {
        stage: 'Prompt 2 — Mở rộng luận điểm & ví dụ',
        prompt: 'Phát triển các biện pháp quản lý thời gian và điều chỉnh cảm xúc đối phó với sự trì hoãn.',
        evaluation: 'Nội dung phong phú nhưng một số giải pháp lặp ý hoặc thiên về lý thuyết chung.',
        revision: 'Biên tập lại câu chữ theo giọng văn tự nhiên, cắt bỏ đoạn lan man và đối chiếu kiến thức tâm lý.',
      },
      {
        stage: 'Prompt 3 — Hoàn thiện mạch logic & diễn đạt',
        prompt: 'Kiểm tra sự liên kết giữa mở bài, thân bài, kết bài và gợi ý cách diễn đạt súc tích hơn.',
        evaluation: 'Giúp phát hiện điểm chuyển ý chưa mượt và cải thiện tính học thuật.',
        revision: 'Người viết trực tiếp quyết định bản cuối cùng và ghi rõ phần có sự hỗ trợ từ AI.',
      },
    ],
    ethicsAnalysis: [
      'Không sao chép nguyên văn nội dung AI tạo ra để nộp như sản phẩm tư duy độc lập hoàn toàn.',
      'Bảo vệ dữ liệu cá nhân: không nhập thông tin nhạy cảm, mã định danh hay dữ liệu riêng tư của người khác vào công cụ AI.',
      'Khai báo minh bạch mức độ sử dụng AI và chịu trách nhiệm cuối cùng về tính chính xác của bài viết.',
    ],
    personalPrinciples: [
      'AI là người trợ lý gợi ý và phản biện, không thay thế tư duy và tiếng nói của bản thân.',
      'Luôn kiểm chứng thông tin, số liệu và trích dẫn từ nguồn học thuật đáng tin cậy.',
      'Ghi nhận rõ ràng công cụ AI đã sử dụng (Google Gemini) trong quá trình thực hiện bài tập.',
      'Tôn trọng quyền riêng tư và không chia sẻ dữ liệu cá nhân nhạy cảm lên nền tảng AI.',
      'Ứng dụng AI hướng tới giá trị nhân văn, phục vụ học tập và hỗ trợ cộng đồng.',
    ],
    processSteps: [
      {
        step: 'Nghiên cứu khung chính sách',
        detail: 'Tổng hợp nội dung trọng tâm từ Quyết định 3499/QĐ-ĐHQGHN, VNU1001 và Thông tư 02/2025/TT-BGDĐT.',
      },
      {
        step: 'Thực hành viết luận 3 prompt kèm chỉnh sửa',
        detail: 'Viết bài “Thói quen trì hoãn và cách khắc phục ở người trẻ” với vòng lặp gợi ý – đánh giá – biên tập.',
      },
      {
        step: 'Xây dựng bộ nguyên tắc & Infographic',
        detail: 'Phân tích đạo đức AI, đúc kết nguyên tắc cá nhân và thiết kế Infographic (Hình 1).',
      },
    ],
    outcomes: [
      'Hoàn thiện bài luận có quy trình đánh giá và chỉnh sửa minh bạch qua 3 lượt prompt.',
      'Xác lập bộ nguyên tắc ứng dụng AI có trách nhiệm làm nền tảng cho mục tiêu xây dựng chatbot tư vấn tâm lý sau này.',
    ],
    imageSlots: [
      {
        
    imageSlots: [
      {
        id: 'b6-fig1',
        sourceFile: bai6_1,
        figureLabel: 'Hình 1',
        title: 'Infographic AI có trách nhiệm',
        description: 'Sản phẩm trực quan tổng hợp chính sách và nguyên tắc sử dụng AI có trách nhiệm.',
        aspect: '3:4',
      },
    ],
  },
  {
    id: 'bai-7',
    number: 7,
    code: 'Bài 7',
    title: 'Học liệu mở rộng IELTS 5.5 → 6.5 và ứng dụng AI cá nhân hóa',
    shortTitle: 'IELTS & AI cá nhân hóa',
    moduleName: 'Bài 7',
    sourceFile: 'tmpzhf5m6_26042501-nguyen-hoang-long-bai-2-cua-bai-7c-tuan-11.docx',
    objective:
      'Phát triển học liệu IELTS theo mục tiêu nâng band từ 5.5 lên 6.5 và nghiên cứu ứng dụng AI trong cá nhân hóa hoạt động học tập.',
    summary:
      'Gồm hai nội dung: bộ học liệu IELTS với chủ đề Environment and Sustainable Living và báo cáo nghiên cứu về ứng dụng AI cá nhân hóa trong học tập.',
    toolsUsed: ['AI hỗ trợ học tập'],
    stickerKey: 'realStudy',
    processSteps: [
      {
        step: 'Xây dựng học liệu IELTS',
        detail:
          'Phát triển hệ thống từ vựng và bài tập thực hành theo chủ đề Environment and Sustainable Living, hướng tới mục tiêu IELTS 6.5.',
      },
      {
        step: 'Nghiên cứu ứng dụng AI',
        detail:
          'Phân tích khả năng cá nhân hóa trải nghiệm học tập theo năng lực và mục tiêu của người học.',
      },
    ],
    outcomes: [
      'Xây dựng học liệu hỗ trợ phát triển từ vựng học thuật, đọc hiểu và viết luận IELTS.',
      'Nhận diện vai trò của AI trong cá nhân hóa học tập, đồng thời nhấn mạnh việc kiểm chứng thông tin và duy trì tính chủ động của người học.',
    ],
    contentModules: [
      {
        moduleName: 'Học liệu mở rộng',
        title: 'Bộ học liệu IELTS 5.5 → 6.5: Environment and Sustainable Living',
        focus:
          'Ứng dụng AI hỗ trợ cá nhân hóa lộ trình nâng band từ 5.5 lên 6.5 theo chủ đề Môi trường và Lối sống bền vững.',
        items: [
          'Phát triển hệ thống từ vựng học thuật theo chủ đề môi trường và phát triển bền vững.',
          'Tổ chức bài tập thực hành hướng tới nâng cao năng lực đọc hiểu, viết luận và diễn đạt ý tưởng rõ ràng hơn.',
          'Điều chỉnh mức độ khó và phản hồi phù hợp với xuất phát điểm IELTS 5.5 hướng đến mục tiêu 6.5.',
        ],
      },
      {
        moduleName: 'Báo cáo nghiên cứu',
        title: 'Báo cáo ứng dụng AI cá nhân hóa trong học tập',
        focus:
          'Phân tích cách công nghệ AI hỗ trợ thiết kế trải nghiệm học tập linh hoạt theo năng lực và mục tiêu cá nhân.',
        items: [
          'Ghi nhận tiềm năng tiết kiệm thời gian tổng hợp học liệu và xây dựng kế hoạch ôn tập cá nhân hóa.',
          'Nhấn mạnh vai trò chủ động kiểm chứng nội dung và giữ kỷ luật tự học của người học.',
          'Kết nối trực tiếp với định hướng tương lai về ứng dụng AI nhân văn trong giáo dục và hỗ trợ tâm lý.',
        ],
      },
    ],
    imageSlots: [],
  },
];

export const APPENDIX_SOURCE = 'tmpzhf5m6_26042501-nguyen-hoang-long-bai-2-cua-bai-7c-tuan-11.docx';

export const APPENDIX_MODULES: AppendixModule[] = [
  {
    moduleName: 'Học liệu mở rộng',
    title: 'Bộ học liệu IELTS 5.5 → 6.5: Environment and Sustainable Living',
    focus: 'Ứng dụng AI hỗ trợ cá nhân hóa lộ trình nâng band từ 5.5 lên 6.5 theo chủ đề Môi trường và Lối sống bền vững.',
    items: [
      'Phát triển hệ thống từ vựng học thuật theo chủ đề môi trường và phát triển bền vững.',
      'Tổ chức bài tập thực hành hướng tới nâng cao năng lực đọc hiểu, viết luận và diễn đạt ý tưởng rõ ràng hơn.',
      'Điều chỉnh mức độ khó và phản hồi phù hợp với xuất phát điểm IELTS 5.5 hướng đến mục tiêu 6.5.',
    ],
  },
  {
    moduleName: 'Báo cáo nghiên cứu',
    title: 'Báo cáo ứng dụng AI cá nhân hóa trong học tập',
    focus: 'Phân tích cách công nghệ AI hỗ trợ thiết kế trải nghiệm học tập linh hoạt theo năng lực và mục tiêu cá nhân.',
    items: [
      'Ghi nhận tiềm năng tiết kiệm thời gian tổng hợp học liệu và xây dựng kế hoạch ôn tập cá nhân hóa.',
      'Nhấn mạnh vai trò chủ động kiểm chứng nội dung và giữ kỷ luật tự học của người học.',
      'Kết nối trực tiếp với định hướng tương lai về ứng dụng AI nhân văn trong giáo dục và hỗ trợ tâm lý.',
    ],
  },
];

export const REFLECTION_DATA = {
  experience:
    'Sau quá trình em làm Portfolio, em đã nhìn lại được toàn bộ hành trình học học phần này cùng những bài tập đã hoàn thành. Đây không chỉ là một bài tập mà là minh chứng cho quá trình trưởng thành với những sản phẩm đầu tay dựa theo hướng dẫn của thầy cô. Em cảm thấy rất tuyệt vời khi thầy/cô giao một bài tập cuối học phần ý nghĩa như vậy. Em cảm ơn thầy cô.',
  pillars: [
    {
      number: '01',
      title: 'Quản trị tệp tin, lưu trữ đám mây và điều phối nhóm số',
      description:
        'Tổ chức thư mục khoa học trên Windows 11 File Explorer, đồng bộ lưu trữ Google Drive, đồng biên tập Google Docs và quản lý tiến độ trực quan qua Trello.',
    },
    {
      number: '02',
      title: 'Khai thác, kiểm chứng nguồn học thuật & tư duy phản biện',
      description:
        'Ưu tiên nguồn tin cậy (Google Scholar, tạp chí chuyên ngành, sách chuyên khảo), sàng lọc nguồn mở internet và đánh giá khách quan tác giả, phương pháp, trích dẫn và tính cập nhật.',
    },
    {
      number: '03',
      title: 'Kỹ thuật thiết kế prompt đa tầng và đối chiếu các mô hình AI',
      description:
        'Áp dụng 5 nguyên tắc vàng viết prompt (Be Specific, Context, Role-playing, Output format, Few-shot prompting). Trong suốt quá trình học, em sử dụng Google Gemini cho các bài liên quan đến AI.',
    },
    {
      number: '04',
      title: 'Liêm chính học thuật, bảo mật dữ liệu và sử dụng AI có trách nhiệm',
      description:
        'Nắm vững tinh thần quy định của ĐHQGHN và Bộ GD&ĐT, minh bạch khi sử dụng AI, tôn trọng bản quyền và bảo vệ dữ liệu cá nhân — nền tảng hướng tới xây dựng chatbot hỗ trợ tâm lý.',
    },
  ] as ReflectionPillar[],
  favoriteWork:
    'Điểm tâm đắc nhất của em sau khi xem lại cả 6 bài chính là “Bài tập 2: Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung” thuộc Bài 5: Sáng tạo nội dung số. Nhờ bài này, em đã tự tay tạo ra thiết kế Canva đẹp và đúng ý, đồng thời nâng cao kỹ năng làm Canva cũng như xử lý hình ảnh trong thực hành.',
  challenges:
    'Học môn này kết hợp với nền tảng công nghệ còn chưa thật sự tốt khiến em tốn khá nhiều thời gian ở Bài 1 và Bài 2, nhưng khi đã quen dần thì thao tác ngày càng thành thạo hơn. Trong quá trình làm theo hướng dẫn và thực hiện, em đã chủ động nhờ bạn bè hỗ trợ cũng như tự tìm hiểu thêm trên mạng (và dùng Gemini cho các bài liên quan đến AI).',
};
