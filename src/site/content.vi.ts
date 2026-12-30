import type { SiteContent } from './content';

export const vi: SiteContent = {
  path: '/vi',
  meta: {
    title: 'MedQAps: phần mềm xét nghiệm, bệnh viện và phần mềm theo yêu cầu',
    description:
      'MedQAps phát triển MedQLab và bộ sản phẩm MedQ cho phòng xét nghiệm và bệnh viện, cùng phần mềm web và di động theo yêu cầu.',
  },
  ui: {
    skip: 'Chuyển đến nội dung',
    menu: 'Menu',
    mainNav: 'Điều hướng chính',
    whatsapp: 'Chat qua WhatsApp',
    askProduct: 'Hỏi về',
    visit: 'Truy cập',
    switchTo: 'Read in English',
    rights: 'Đã đăng ký bản quyền.',
  },
  whatsappMessage: 'Xin chào MedQAps, tôi muốn tìm hiểu thêm về sản phẩm và dịch vụ của quý công ty.',
  productMessage: (product) => `Xin chào MedQAps, tôi muốn tìm hiểu thêm về ${product}.`,
  nav: [
    { text: 'Sản phẩm', href: '#products' },
    { text: 'Khách hàng', href: '#clients' },
    { text: 'Dịch vụ', href: '#services' },
    { text: 'Giới thiệu', href: '#about' },
    { text: 'Liên hệ', href: '#contact' },
  ],
  hero: {
    title: 'Phần mềm cho phòng xét nghiệm và bệnh viện.',
    text: 'Chúng tôi phát triển MedQLab, MedQLink, MedQBlood và các ứng dụng web, di động theo yêu cầu.',
    products: 'Xem sản phẩm',
    imageAlt: 'MedQLab hiển thị kết quả xét nghiệm của bệnh nhân trên laptop và điện thoại',
  },
  stats: {
    caption: 'MedQLab trong thực tế',
    items: [
      { value: '90+', label: 'khách hàng' },
      { value: '20+', label: 'thành phố' },
      { value: '700+', label: 'thiết bị' },
      { value: '5 triệu+', label: 'bệnh nhân' },
    ],
  },
  medqlab: {
    title: 'Hệ thống thông tin phòng xét nghiệm cho bệnh viện và phòng xét nghiệm lâm sàng',
    text: 'MedQLab theo dõi mẫu từ khi chỉ định đến khi kết quả được phê duyệt. Nhân viên làm việc trên một danh sách, thiết bị tự gửi dữ liệu, và bác sĩ xem kết quả trên điện thoại.',
    imageAlt: 'Danh sách công việc MedQLab trên máy tính bảng có bàn phím',
    visit: 'Truy cập medqlab.id',
    brochure: 'Mở tài liệu giới thiệu MedQLab',
    groups: [
      {
        title: 'Tại bàn xét nghiệm',
        items: [
          {
            name: 'Danh sách công việc',
            text: 'Một danh sách tập trung từ xét nghiệm mẫu đến kết quả, có Fast Mode để nhập nhanh hơn.',
          },
          {
            name: 'Kiểm soát chất lượng',
            text: 'Nội kiểm dựa trên quy tắc Westgard và Six Sigma, được kiểm tra trước khi trả kết quả.',
          },
          { name: 'Theo dõi mẫu', text: 'Theo dõi từng mẫu từ khi nhận dạng đến khi xác nhận.' },
        ],
      },
      {
        title: 'Xét nghiệm chuyên sâu',
        items: [
          {
            name: 'Vi sinh',
            text: 'Phiếu làm việc điện tử cho quan sát, xét nghiệm bổ sung, nhãn, báo cáo và phê duyệt.',
          },
          {
            name: 'Giải phẫu bệnh',
            text: 'Báo cáo bệnh nhân chi tiết, kèm thống kê và thời gian trả kết quả cho người quản lý.',
          },
          {
            name: 'Ngân hàng máu',
            text: 'Người hiến, tồn kho, yêu cầu truyền máu và xét nghiệm hòa hợp cho đơn vị truyền máu (UTDRS) và ngân hàng máu bệnh viện (BDRS).',
          },
        ],
      },
      {
        title: 'Trong toàn bệnh viện',
        items: [
          {
            name: 'Thanh toán',
            text: 'Tiền mặt, thẻ, bảo hiểm, QRIS, ví điện tử và trả sau.',
          },
          {
            name: 'LOINC và SATUSEHAT',
            text: 'Tên xét nghiệm được ánh xạ sang LOINC để gửi kết quả lên SATUSEHAT, nền tảng của Bộ Y tế Indonesia.',
          },
          {
            name: 'Kiểm soát truy cập',
            text: 'Đăng nhập bằng ID và mật khẩu, với quyền theo vai trò và bộ phận.',
          },
        ],
      },
    ],
    mobile: {
      title: 'Xem kết quả cả khi ở ngoài phòng xét nghiệm',
      text: 'MedQLab có ứng dụng di động riêng, nên không ai phải quay lại máy trạm chỉ để xem kết quả.',
      roles: [
        { name: 'Bác sĩ', text: 'Xem kết quả xét nghiệm, cảnh báo giá trị nguy kịch và báo cáo tích lũy.' },
        { name: 'Kỹ thuật viên', text: 'Theo dõi công việc xét nghiệm và kiểm soát chất lượng trên điện thoại.' },
        { name: 'Bệnh nhân', text: 'Xem kết quả của mình và đặt xét nghiệm mới.' },
      ],
      imageAlt: 'Hai điện thoại hiển thị danh sách bệnh nhân MedQLab và biểu đồ kết quả tích lũy',
    },
  },
  family: {
    title: 'Các sản phẩm khác của MedQ',
    text: 'Những sản phẩm khác từ cùng đội ngũ, cho dữ liệu thiết bị và ngân hàng máu.',
    items: [
      {
        logo: 'medqlink',
        name: 'MedQLink',
        text: 'Chuyển dữ liệu thiết bị vào hệ thống xét nghiệm và vẫn hoạt động khi máy chủ gặp sự cố. Có bảng điều khiển, cảnh báo và truy cập từ xa.',
      },
      {
        logo: 'medqblood',
        name: 'MedQBlood',
        text: 'Phần mềm ngân hàng máu cho bệnh viện: người hiến, tồn kho, yêu cầu truyền máu và xét nghiệm hòa hợp.',
      },
    ],
  },
  clients: {
    title: 'Được sử dụng từ Aceh đến Sulawesi',
    text: 'Bệnh viện công, bệnh viện đại học và phòng xét nghiệm tư nhân đang sử dụng MedQLab, bao gồm cả các cơ sở tại Malaysia.',
    mapAlt: 'Bản đồ các phòng xét nghiệm dùng MedQLab tại Sumatra, Java, Kalimantan, Sulawesi và Malaysia',
  },
  services: {
    title: 'Cần phần mềm riêng cho bạn?',
    text: 'Hãy mang đến một ý tưởng, một quy trình nội bộ hoặc một sản phẩm bạn đang phát triển. Chúng tôi thiết kế, xây dựng và kết nối với các hệ thống bạn đang có.',
    items: [
      {
        name: 'Phát triển web',
        text: 'Ứng dụng web được thiết kế theo thương hiệu và cách làm việc của bạn.',
      },
      { name: 'Phát triển Android', text: 'Ứng dụng Android cho nhu cầu riêng của doanh nghiệp.' },
      { name: 'Phát triển iOS', text: 'Ứng dụng cho iPhone và iPad.' },
      { name: 'Thiết kế web', text: 'Trang web giới thiệu doanh nghiệp của bạn một cách rõ ràng.' },
      { name: 'Tư vấn CNTT', text: 'Lời khuyên thực tế cho các vấn đề CNTT bạn đang gặp.' },
      { name: 'Phát triển phần cứng', text: 'Môi trường phần cứng được xây dựng cho dự án của bạn.' },
    ],
  },
  about: {
    title: 'Về MedQAps',
    text: [
      'Chúng tôi là công ty phần mềm đang phát triển, chuyên về phát triển theo yêu cầu và tích hợp ứng dụng, từ nền tảng web đến ứng dụng di động.',
      'Khách hàng của chúng tôi gồm các công ty nước ngoài, công ty tư nhân Indonesia và tổ chức thuộc sở hữu nhà nước.',
    ],
    values: [
      { name: 'Tầm nhìn', text: 'Trở thành đơn vị dẫn đầu trong phát triển công nghệ thông tin.' },
      {
        name: 'Sứ mệnh',
        text: 'Tạo ra sản phẩm và dịch vụ công nghệ thông tin đổi mới, sáng tạo, cạnh tranh và hiệu quả.',
      },
      { name: 'Triết lý', text: 'Làm chủ công nghệ thông tin mới, rồi ứng dụng đúng chỗ.' },
    ],
  },
  contact: {
    title: 'Hãy cho chúng tôi biết bạn cần gì',
    text: 'Yêu cầu buổi giới thiệu MedQLab, hoặc mô tả dự án bạn đang nghĩ đến.',
    email: 'Email',
    address: 'Văn phòng',
    map: 'Mở trong Google Maps',
    hours: 'Giờ làm việc',
    hoursValue: 'Thứ Hai đến thứ Sáu, 08:00 đến 17:00 (giờ Jakarta)',
  },
};
