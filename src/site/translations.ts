import type { Lang } from './content';
import type { SceneText } from '~/components/site/MedqlabScene.astro';

/**
 * Vietnamese and Simplified Chinese for the short texts in nav.ts and home.ts, keyed by the English text.
 * Longer page content is in content.vi.ts and content.zh.ts.
 */
const PHRASES: Record<string, { vi: string; zh: string }> = {
  // Messages and header
  'Hello MedQAps, I would like to know more about your products and services.': {
    vi: 'Xin chào MedQAps, tôi muốn tìm hiểu thêm về sản phẩm và dịch vụ của quý công ty.',
    zh: '您好 MedQAps，我想进一步了解贵公司的产品和服务。',
  },
  'Hello MedQAps, I would like a MedQLab presentation.': {
    vi: 'Xin chào MedQAps, tôi muốn được giới thiệu về MedQLab.',
    zh: '您好 MedQAps，我想预约 MedQLab 产品介绍。',
  },
  'Contact Us': { vi: 'Liên hệ', zh: '联系我们' },
  'Contact us': { vi: 'Liên hệ với chúng tôi', zh: '联系我们' },
  'Chat on WhatsApp': { vi: 'Chat qua WhatsApp', zh: 'WhatsApp 咨询' },
  'Ready to get started?': { vi: 'Sẵn sàng bắt đầu?', zh: '准备好开始了吗？' },
  'Ask for a MedQLab demo': { vi: 'Yêu cầu demo MedQLab', zh: '预约 MedQLab 演示' },
  'Switch language. Current Language - English': {
    vi: 'Đổi ngôn ngữ. Ngôn ngữ hiện tại: Tiếng Việt',
    zh: '切换语言。当前语言：简体中文',
  },
  'Open menu': { vi: 'Mở menu', zh: '打开菜单' },
  'Close menu': { vi: 'Đóng menu', zh: '关闭菜单' },
  'MedQAps home': { vi: 'Trang chủ MedQAps', zh: 'MedQAps 首页' },
  'All rights reserved.': { vi: 'Đã đăng ký bản quyền.', zh: '版权所有。' },
  'MedQLab, MedQLink and MedQBlood are products of MedQAps.': {
    vi: 'MedQLab, MedQLink và MedQBlood là sản phẩm của MedQAps.',
    zh: 'MedQLab、MedQLink 和 MedQBlood 是 MedQAps 的产品。',
  },
  'Monday to Friday, 08:00 to 17:00': {
    vi: 'Thứ Hai đến thứ Sáu, 08:00 đến 17:00 (giờ Jakarta)',
    zh: '周一至周五，08:00 至 17:00（雅加达时间）',
  },
  'Skip to main content': { vi: 'Chuyển đến nội dung chính', zh: '跳到主要内容' },

  // Menus
  'Why MedQAps': { vi: 'Vì sao MedQAps', zh: '为何选择 MedQAps' },
  Discover: { vi: 'Khám phá', zh: '了解更多' },
  'For Developers': { vi: 'Cho lập trình viên', zh: '面向开发者' },
  'For Hospital Leaders': { vi: 'Cho lãnh đạo bệnh viện', zh: '面向医院管理者' },
  'For Startups': { vi: 'Cho startup', zh: '面向初创企业' },
  'MedQLab Platform': { vi: 'Nền tảng MedQLab', zh: 'MedQLab 平台' },
  Customers: { vi: 'Khách hàng', zh: '客户' },
  'Our Clients': { vi: 'Khách hàng của chúng tôi', zh: '我们的客户' },
  Company: { vi: 'Công ty', zh: '公司' },
  'About MedQAps': { vi: 'Về MedQAps', zh: '关于 MedQAps' },
  'The software company behind MedQ': { vi: 'Công ty phần mềm đứng sau MedQ', zh: 'MedQ 背后的软件公司' },
  'Custom Software': { vi: 'Phần mềm theo yêu cầu', zh: '定制软件' },
  'Web, mobile and integration projects': { vi: 'Dự án web, di động và tích hợp', zh: '网页、移动和集成项目' },
  'Vision and Mission': { vi: 'Tầm nhìn và sứ mệnh', zh: '愿景与使命' },
  'What we work towards': { vi: 'Mục tiêu của chúng tôi', zh: '我们努力的方向' },
  Contact: { vi: 'Liên hệ', zh: '联系方式' },
  'WhatsApp, email and our office': { vi: 'WhatsApp, email và văn phòng', zh: 'WhatsApp、邮箱和办公室' },
  Product: { vi: 'Sản phẩm', zh: '产品' },
  'Platform Overview': { vi: 'Tổng quan nền tảng', zh: '平台概览' },
  'Laboratory information system': { vi: 'Hệ thống thông tin phòng xét nghiệm', zh: '实验室信息系统' },
  'One list from sample to result': { vi: 'Một danh sách từ mẫu đến kết quả', zh: '从样本到结果，一个列表' },
  Worklist: { vi: 'Danh sách công việc', zh: '工作列表' },
  'Quality Control': { vi: 'Kiểm soát chất lượng', zh: '质量控制' },
  Billing: { vi: 'Thanh toán', zh: '收费' },
  'Westgard Rules and Six Sigma': { vi: 'Quy tắc Westgard và Six Sigma', zh: 'Westgard 规则与六西格玛' },
  Microbiology: { vi: 'Vi sinh', zh: '微生物' },
  'Electronic worksheets and approval': { vi: 'Phiếu làm việc điện tử và phê duyệt', zh: '电子工作单与审核' },
  'Anatomical Pathology': { vi: 'Giải phẫu bệnh', zh: '解剖病理' },
  'Detailed reports and turnaround times': {
    vi: 'Báo cáo chi tiết và thời gian trả kết quả',
    zh: '详细报告与周转时间',
  },
  'Blood Bank': { vi: 'Ngân hàng máu', zh: '血库' },
  'For UTDRS and BDRS units': { vi: 'Cho đơn vị truyền máu bệnh viện', zh: '面向医院输血科和血库' },
  'Cash, card, insurance and QRIS': { vi: 'Tiền mặt, thẻ, bảo hiểm và QRIS', zh: '现金、银行卡、保险和 QRIS' },
  'Results sent to the Ministry of Health': {
    vi: 'Gửi kết quả đến Bộ Y tế Indonesia',
    zh: '向印尼卫生部上报结果',
  },
  'Mobile Apps': { vi: 'Ứng dụng di động', zh: '移动应用' },
  'Mobile apps': { vi: 'Ứng dụng di động', zh: '移动应用' },
  'For doctors, analysts and patients': {
    vi: 'Cho bác sĩ, kỹ thuật viên và bệnh nhân',
    zh: '面向医生、检验人员和患者',
  },
  'MedQ Family': { vi: 'Bộ sản phẩm MedQ', zh: 'MedQ 系列' },
  'Instrument data into the lab system': {
    vi: 'Đưa dữ liệu máy vào hệ thống xét nghiệm',
    zh: '将仪器数据传入实验室系统',
  },
  'Blood bank software': { vi: 'Phần mềm ngân hàng máu', zh: '血库管理软件' },
  'Learn More': { vi: 'Tìm hiểu thêm', zh: '更多信息' },
  'The MedQLab website': { vi: 'Trang web MedQLab', zh: 'MedQLab 网站' },
  'MedQLab Brochure': { vi: 'Tài liệu giới thiệu MedQLab', zh: 'MedQLab 宣传册' },
  'Every module on a few pages': { vi: 'Mọi phân hệ trong vài trang', zh: '几页看完所有模块' },
  Solutions: { vi: 'Giải pháp', zh: '解决方案' },
  'For Labs and Hospitals': { vi: 'Cho phòng xét nghiệm và bệnh viện', zh: '面向实验室和医院' },
  'Hospital Laboratories': { vi: 'Phòng xét nghiệm bệnh viện', zh: '医院实验室' },
  'Public, regional and university hospitals': {
    vi: 'Bệnh viện công, khu vực và đại học',
    zh: '公立、地区和大学附属医院',
  },
  'Clinical Laboratories': { vi: 'Phòng xét nghiệm lâm sàng', zh: '临床实验室' },
  'Private labs and clinics': { vi: 'Phòng xét nghiệm và phòng khám tư nhân', zh: '私立实验室和诊所' },
  'Blood Banks': { vi: 'Ngân hàng máu', zh: '血库' },
  'Donors, stock and compatibility checks': {
    vi: 'Người hiến, tồn kho và xét nghiệm hòa hợp',
    zh: '献血者、库存与配血',
  },
  'Instrument Integration': { vi: 'Tích hợp thiết bị', zh: '仪器集成' },
  'Instrument integration': { vi: 'Tích hợp thiết bị', zh: '仪器集成' },
  'MedQLink and instrument interfaces': { vi: 'MedQLink và giao tiếp thiết bị', zh: 'MedQLink 与仪器接口' },
  'Reporting to the national platform': {
    vi: 'Báo cáo lên nền tảng quốc gia Indonesia',
    zh: '向印尼国家平台上报',
  },
  'Web Development': { vi: 'Phát triển web', zh: '网页开发' },
  'Android Development': { vi: 'Phát triển Android', zh: 'Android 开发' },
  'iOS Development': { vi: 'Phát triển iOS', zh: 'iOS 开发' },
  'Web Design': { vi: 'Thiết kế web', zh: '网页设计' },
  'IT Consulting': { vi: 'Tư vấn CNTT', zh: 'IT 咨询' },
  'Hardware Development': { vi: 'Phát triển phần cứng', zh: '硬件开发' },
  Resources: { vi: 'Tài nguyên', zh: '资源' },
  Learn: { vi: 'Tìm hiểu', zh: '了解' },
  'Modules, apps and integrations': { vi: 'Phân hệ, ứng dụng và tích hợp', zh: '模块、应用与集成' },
  'Product news and details': { vi: 'Tin tức và chi tiết sản phẩm', zh: '产品动态与详情' },
  Support: { vi: 'Hỗ trợ', zh: '支持' },
  'Our Office': { vi: 'Văn phòng của chúng tôi', zh: '我们的办公室' },
  Questions: { vi: 'Câu hỏi', zh: '问题' },
  'Frequently Asked Questions': { vi: 'Câu hỏi thường gặp', zh: '常见问题' },
  'MedQLab, services and support': { vi: 'MedQLab, dịch vụ và hỗ trợ', zh: 'MedQLab、服务与支持' },
  About: { vi: 'Giới thiệu', zh: '关于我们' },
  'Who We Are': { vi: 'Chúng tôi là ai', zh: '我们是谁' },
  Office: { vi: 'Văn phòng', zh: '办公室' },
  'Get in Touch': { vi: 'Kết nối', zh: '联系' },
  'Ask for a demo': { vi: 'Yêu cầu demo', zh: '预约演示' },

  // Home page
  'Ask for a MedQLab presentation': { vi: 'Yêu cầu giới thiệu MedQLab', zh: '预约 MedQLab 产品介绍' },
  'Trusted by labs and hospitals': {
    vi: 'Được phòng xét nghiệm và bệnh viện tin dùng',
    zh: '深受实验室和医院信赖',
  },
  Pause: { vi: 'Tạm dừng', zh: '暂停' },
  'The MedQ product family': { vi: 'Bộ sản phẩm MedQ', zh: 'MedQ 产品系列' },
  'Software for every step of laboratory work': {
    vi: 'Phần mềm cho mọi bước của công việc xét nghiệm',
    zh: '覆盖实验室工作每一步的软件',
  },
  'All MedQ products': { vi: 'Tất cả sản phẩm MedQ', zh: '所有 MedQ 产品' },
  'The laboratory information system': { vi: 'Hệ thống thông tin phòng xét nghiệm', zh: '实验室信息系统' },
  'Explore MedQLab': { vi: 'Khám phá MedQLab', zh: '了解 MedQLab' },
  'See the modules': { vi: 'Xem các phân hệ', zh: '查看模块' },
  'See the apps': { vi: 'Xem các ứng dụng', zh: '查看应用' },
  'Instrument data that keeps flowing': { vi: 'Dữ liệu thiết bị luôn thông suốt', zh: '仪器数据持续传输' },
  'Explore MedQLink': { vi: 'Khám phá MedQLink', zh: '了解 MedQLink' },
  'Custom software': { vi: 'Phần mềm theo yêu cầu', zh: '定制软件' },
  'See our services': { vi: 'Xem dịch vụ của chúng tôi', zh: '查看我们的服务' },
  'Proven in the lab': { vi: 'Đã được chứng minh trong phòng xét nghiệm', zh: '经实验室验证' },
  'See all our clients': { vi: 'Xem tất cả khách hàng', zh: '查看所有客户' },
  '5M+': { vi: '5 triệu+', zh: '500万+' },
  'clients use MedQLab across Indonesia and Malaysia': {
    vi: 'khách hàng sử dụng MedQLab tại Indonesia và Malaysia',
    zh: '家印尼和马来西亚客户使用 MedQLab',
  },
  'mobile apps: doctors, analysts and patients': {
    vi: 'ứng dụng di động: bác sĩ, kỹ thuật viên và bệnh nhân',
    zh: '款移动应用：医生、检验人员和患者',
  },
  'patients with results in MedQLab': { vi: 'bệnh nhân có kết quả trong MedQLab', zh: '名患者的结果记录在 MedQLab 中' },
  'The worklist, quality control, billing and SATUSEHAT reporting all work from the same patient and sample records.': {
    vi: 'Danh sách công việc, kiểm soát chất lượng, thanh toán và báo cáo SATUSEHAT đều dùng chung một hồ sơ bệnh nhân và mẫu.',
    zh: '工作列表、质量控制、收费和 SATUSEHAT 上报都使用同一套患者和样本记录。',
  },
  'cities with a MedQLab laboratory': {
    vi: 'thành phố có phòng xét nghiệm dùng MedQLab',
    zh: '座城市有使用 MedQLab 的实验室',
  },
  'From Aceh to Sulawesi, laboratories in more than twenty cities follow their samples in MedQLab.': {
    vi: 'Từ Aceh đến Sulawesi, các phòng xét nghiệm tại hơn hai mươi thành phố theo dõi mẫu trong MedQLab.',
    zh: '从亚齐到苏拉威西，二十多座城市的实验室在 MedQLab 中跟踪样本。',
  },
  'instruments connected to MedQLab': { vi: 'thiết bị kết nối với MedQLab', zh: '台仪器已连接 MedQLab' },
  'Instruments send their data straight into MedQLab, so staff work from one list instead of copying results by hand.':
    {
      vi: 'Thiết bị gửi dữ liệu thẳng vào MedQLab, nên nhân viên làm việc trên một danh sách thay vì chép kết quả bằng tay.',
      zh: '仪器将数据直接传入 MedQLab，工作人员只需处理一个列表，无需手工抄录结果。',
    },
  'Custom development and application integration': {
    vi: 'Phát triển theo yêu cầu và tích hợp ứng dụng',
    zh: '定制开发与应用集成',
  },
  'Laboratories and hospitals use MedQLab': {
    vi: 'Phòng xét nghiệm và bệnh viện sử dụng MedQLab',
    zh: '家实验室和医院使用 MedQLab',
  },
  'Cities from Aceh to Sulawesi': { vi: 'Thành phố từ Aceh đến Sulawesi', zh: '座城市，从亚齐到苏拉威西' },
  'Lab instruments connected': { vi: 'Thiết bị xét nghiệm đã kết nối', zh: '台实验室仪器已连接' },
  Service: { vi: 'Dịch vụ', zh: '服务' },
  'Ask on WhatsApp': { vi: 'Hỏi qua WhatsApp', zh: '通过 WhatsApp 咨询' },
  'Web development and design': { vi: 'Phát triển và thiết kế web', zh: '网页开发与设计' },
  'Android and iOS apps': { vi: 'Ứng dụng Android và iOS', zh: 'Android 和 iOS 应用' },
  'Email us': { vi: 'Gửi email', zh: '发送邮件' },
  'Get to know MedQAps': { vi: 'Tìm hiểu về MedQAps', zh: '认识 MedQAps' },
  'Expand All': { vi: 'Mở tất cả', zh: '全部展开' },
  'Collapse All': { vi: 'Thu gọn tất cả', zh: '全部收起' },
  'What is MedQLab?': { vi: 'MedQLab là gì?', zh: 'MedQLab 是什么？' },
  'Can doctors see results on their phones?': {
    vi: 'Bác sĩ có xem được kết quả trên điện thoại không?',
    zh: '医生可以在手机上查看结果吗？',
  },
  'How do lab instruments send their data?': {
    vi: 'Thiết bị xét nghiệm gửi dữ liệu như thế nào?',
    zh: '实验室仪器如何传输数据？',
  },
  'What else does MedQAps build?': { vi: 'MedQAps còn phát triển những gì?', zh: 'MedQAps 还开发什么？' },
  'Where is your office?': { vi: 'Văn phòng của quý công ty ở đâu?', zh: '你们的办公室在哪里？' },
  'How do I ask for a presentation?': {
    vi: 'Làm thế nào để yêu cầu buổi giới thiệu?',
    zh: '如何预约产品介绍？',
  },

  // From the MedQLab 2026 presentation
  'Security and Compliance': { vi: 'Bảo mật và tuân thủ', zh: '安全与合规' },
  'ISO 27001 and laboratory rules': { vi: 'ISO 27001 và quy định phòng xét nghiệm', zh: 'ISO 27001 与实验室法规' },
  'One list from sample to result. Barcodes track each specimen, and QC, instrument flags and earlier results are checked before release.':
    {
      vi: 'Một danh sách từ mẫu đến kết quả. Mã vạch theo dõi từng mẫu; QC, cờ cảnh báo của thiết bị và kết quả trước đó được kiểm tra trước khi trả kết quả.',
      zh: '从样本到结果只需一个列表。条形码跟踪每份标本，结果发布前会核查质控、仪器报警标记和既往结果。',
    },
  'Microbiology with CLSI interpretation and WHONET reports, anatomical pathology with dictated reports, and blood bank records from donor to transfusion.':
    {
      vi: 'Vi sinh với diễn giải theo CLSI và báo cáo WHONET, giải phẫu bệnh với báo cáo nhập bằng giọng nói, và hồ sơ ngân hàng máu từ người hiến đến truyền máu.',
      zh: '微生物检验支持 CLSI 判读和 WHONET 报告，解剖病理支持语音录入报告，血库记录覆盖从献血到输血的全过程。',
    },
  'Queue kiosks, billing, reagent stock, dashboards and SATUSEHAT reporting. Approved results go out by email or WhatsApp.':
    {
      vi: 'Ki-ốt xếp hàng, thanh toán, kho hóa chất, bảng điều khiển và báo cáo SATUSEHAT. Kết quả đã duyệt được gửi qua email hoặc WhatsApp.',
      zh: '排队自助机、收费、试剂库存、仪表板和 SATUSEHAT 上报。已审核的结果可通过邮件或 WhatsApp 发送。',
    },
  'device types MedQLab can connect to': {
    vi: 'loại thiết bị có thể kết nối với MedQLab',
    zh: '种仪器型号可连接 MedQLab',
  },
  'Which systems does MedQLab connect to?': {
    vi: 'MedQLab kết nối với những hệ thống nào?',
    zh: 'MedQLab 可以连接哪些系统？',
  },
  'Can MedQLab run on our own servers?': {
    vi: 'MedQLab có chạy được trên máy chủ của chúng tôi không?',
    zh: 'MedQLab 可以部署在我们自己的服务器上吗？',
  },
  'What support do we get after go-live?': {
    vi: 'Chúng tôi được hỗ trợ gì sau khi vận hành?',
    zh: '上线后可以获得哪些支持？',
  },
  Inventory: { vi: 'Quản lý kho', zh: '库存管理' },
  'Reagents, purchasing and maintenance': { vi: 'Hóa chất, mua hàng và bảo trì', zh: '试剂、采购与维护' },
  'Dashboards and Reports': { vi: 'Bảng điều khiển và báo cáo', zh: '仪表板与报表' },
  'Volumes, turnaround and instrument use': {
    vi: 'Số lượng, thời gian và mức dùng thiết bị',
    zh: '检验量、周转时间与仪器使用',
  },
  'Queue and Kiosk': { vi: 'Xếp hàng và ki-ốt', zh: '排队与自助机' },
  'Self-service check-in for patients': { vi: 'Bệnh nhân tự đăng ký', zh: '患者自助签到' },

  // Texts with a name in them
  '{name} uses MedQLab': { vi: '{name} sử dụng MedQLab', zh: '{name} 使用 MedQLab' },
  'Outside {name}': { vi: 'Bên ngoài {name}', zh: '{name} 外观' },
  'Photo: {name} (cropped)': { vi: 'Ảnh: {name} (đã cắt)', zh: '照片：{name}（已裁剪）' },
  'Ask us about {name}.': { vi: 'Hỏi chúng tôi về {name}.', zh: '向我们咨询 {name}。' },
  'WhatsApp {phone} or email {email}.': {
    vi: 'WhatsApp {phone} hoặc email {email}.',
    zh: 'WhatsApp：{phone}，邮箱：{email}。',
  },
};

/** Picks the text for one language. A missing translation stops the build, so no page ships half translated. */
export const translator =
  (lang: Lang) =>
  (en: string, id: string, values: Record<string, string> = {}) => {
    let text = lang === 'id' ? id : en;
    if (lang === 'vi' || lang === 'zh') {
      const phrase = PHRASES[en];
      if (!phrase) throw new Error(`No ${lang} translation for "${en}" in src/site/translations.ts`);
      text = phrase[lang];
    }
    return text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
  };

/** Hero headline (the accent part is blue) and the texts inside the MedQLab animation. */
export const HERO: Record<Lang, { before: string; accent: string; after: string; scene: SceneText }> = {
  en: {
    before: 'Software for ',
    accent: 'labs and hospitals',
    after: '.',
    scene: {
      alt: 'The MedQLab release screen: blood test results arrive, a high value is flagged, the report is released and the doctor is notified.',
      worklist: 'Worklist',
      search: 'Search lab no.',
      samples: ['Hematology', 'Electrolytes', 'Urinalysis', 'Blood bank', 'Microbiology', 'Hematology'],
      nav: ['Work Status', 'Release', 'Approve'],
      labNumber: 'Lab number',
      source: 'Source',
      sourceValue: 'Emergency unit',
      collected: 'Collected',
      section: 'Complete blood count',
      columns: ['Test', 'Result', 'Flag', 'Unit', 'Reference'],
      tests: ['Hemoglobin', 'Hematocrit', 'Erythrocytes', 'Leukocytes', 'Platelets'],
      release: 'Release',
      released: 'Released',
      waiting: 'Waiting',
      noticeTitle: 'Result released',
      noticeText: 'Now in the doctor’s MedQLab app',
      sample: 'Sample data',
    },
  },
  id: {
    before: 'Software untuk ',
    accent: 'lab dan rumah sakit',
    after: '.',
    scene: {
      alt: 'Layar rilis MedQLab: hasil tes darah masuk, nilai tinggi ditandai, laporan dirilis, dan dokter menerima pemberitahuan.',
      worklist: 'Worklist',
      search: 'Cari no. lab',
      samples: ['Hematologi', 'Elektrolit', 'Urinalisis', 'Bank darah', 'Mikrobiologi', 'Hematologi'],
      nav: ['Work Status', 'Release', 'Approve'],
      labNumber: 'No. lab',
      source: 'Asal',
      sourceValue: 'Gawat Darurat',
      collected: 'Diambil',
      section: 'Darah lengkap',
      columns: ['Nama tes', 'Hasil', 'Flag', 'Satuan', 'Nilai rujukan'],
      tests: ['Hemoglobin', 'Hematokrit', 'Eritrosit', 'Leukosit', 'Trombosit'],
      release: 'Rilis',
      released: 'Dirilis',
      waiting: 'Menunggu',
      noticeTitle: 'Hasil dirilis',
      noticeText: 'Sudah ada di aplikasi MedQLab dokter',
      sample: 'Data contoh',
    },
  },
  vi: {
    before: 'Phần mềm cho ',
    accent: 'phòng xét\u00a0nghiệm và bệnh\u00a0viện',
    after: '.',
    scene: {
      alt: 'Màn hình trả kết quả của MedQLab: kết quả xét nghiệm máu được gửi đến, một giá trị cao được đánh dấu, kết quả được trả và bác sĩ nhận thông báo.',
      worklist: 'Danh sách',
      search: 'Tìm mã XN',
      samples: ['Huyết học', 'Điện giải', 'Nước tiểu', 'Ngân hàng máu', 'Vi sinh', 'Huyết học'],
      nav: ['Work Status', 'Release', 'Approve'],
      labNumber: 'Mã xét nghiệm',
      source: 'Nơi gửi',
      sourceValue: 'Khoa Cấp cứu',
      collected: 'Lấy mẫu',
      section: 'Công thức máu',
      columns: ['Xét nghiệm', 'Kết quả', 'Cờ', 'Đơn vị', 'Tham chiếu'],
      tests: ['Hemoglobin', 'Hematocrit', 'Hồng cầu', 'Bạch cầu', 'Tiểu cầu'],
      release: 'Trả kết quả',
      released: 'Đã trả',
      waiting: 'Đang chờ',
      noticeTitle: 'Đã trả kết quả',
      noticeText: 'Đã có trong ứng dụng của bác sĩ',
      sample: 'Dữ liệu mẫu',
    },
  },
  zh: {
    before: '为',
    accent: '实验室和医院',
    after: '打造的软件',
    scene: {
      alt: 'MedQLab 结果发布界面：血液检验结果传入，偏高数值被标记，报告发布后医生收到通知。',
      worklist: '工作列表',
      search: '搜索检验号',
      samples: ['血液学', '电解质', '尿液分析', '血库', '微生物', '血液学'],
      nav: ['Work Status', 'Release', 'Approve'],
      labNumber: '检验号',
      source: '来源',
      sourceValue: '急诊科',
      collected: '采样时间',
      section: '全血细胞计数',
      columns: ['项目', '结果', '标记', '单位', '参考范围'],
      tests: ['血红蛋白', '红细胞压积', '红细胞', '白细胞', '血小板'],
      release: '发布',
      released: '已发布',
      waiting: '等待中',
      noticeTitle: '结果已发布',
      noticeText: '医生可在 MedQLab 应用中查看',
      sample: '示例数据',
    },
  },
};
