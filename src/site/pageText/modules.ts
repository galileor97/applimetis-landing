/** Texts of the MedQBlood, MedQLink and MedQLab module pages: English, then [Indonesian, Vietnamese, Simplified Chinese]. */
export const MODULES: Record<string, [string, string, string]> = {
  // Shared by these pages
  'Works with': ['Bekerja bersama', 'Kết hợp với', '配套产品'],
  'Want to see {name}?': ['Ingin melihat {name}?', 'Bạn muốn xem {name}?', '想了解 {name}？'],
  'Ask about {name}': ['Tanya tentang {name}', 'Hỏi về {name}', '咨询 {name}'],
  'Explore MedQLab': ['Jelajahi MedQLab', 'Khám phá MedQLab', '了解 MedQLab'],
  'Explore MedQLink': ['Jelajahi MedQLink', 'Khám phá MedQLink', '了解 MedQLink'],
  'Clinical pathology': ['Patologi klinik', 'Xét nghiệm lâm sàng', '临床检验'],
  Microbiology: ['Mikrobiologi', 'Vi sinh', '微生物'],
  'Anatomical pathology': ['Patologi anatomi', 'Giải phẫu bệnh', '解剖病理'],
  'Lab operations': ['Operasional lab', 'Vận hành phòng xét nghiệm', '实验室运营'],
  'See clinical pathology': ['Lihat patologi klinik', 'Xem xét nghiệm lâm sàng', '查看临床检验'],
  'See microbiology': ['Lihat mikrobiologi', 'Xem vi sinh', '查看微生物'],
  'See anatomical pathology': ['Lihat patologi anatomi', 'Xem giải phẫu bệnh', '查看解剖病理'],
  'See lab operations': ['Lihat operasional lab', 'Xem vận hành phòng xét nghiệm', '查看实验室运营'],
  'Cultures, isolates and antibiotic susceptibility.': [
    'Kultur, isolat, dan kepekaan antibiotik.',
    'Nuôi cấy, chủng phân lập và độ nhạy kháng sinh.',
    '培养、分离株和抗生素敏感性。',
  ],

  // MedQBlood
  'MedQBlood blood bank software | MedQAps': [
    'MedQBlood, software bank darah | MedQAps',
    'MedQBlood, phần mềm ngân hàng máu | MedQAps',
    'MedQBlood 血库管理软件 | MedQAps',
  ],
  'MedQBlood follows blood from donor registration to transport, and manages stock, patient requests and compatibility checks for hospital blood banks.':
    [
      'MedQBlood mengikuti darah dari pendaftaran donor hingga pengiriman, serta mengelola stok, permintaan pasien, dan uji kecocokan untuk bank darah rumah sakit.',
      'MedQBlood theo dõi máu từ khi đăng ký người hiến đến khi vận chuyển, đồng thời quản lý tồn kho, yêu cầu của bệnh nhân và xét nghiệm hòa hợp cho ngân hàng máu bệnh viện.',
      'MedQBlood 跟踪血液从献血者登记到运输的全过程，并为医院血库管理库存、患者用血申请和配血。',
    ],
  'Blood bank software, from donor to transfusion': [
    'Software bank darah, dari donor hingga transfusi',
    'Phần mềm ngân hàng máu, từ người hiến đến truyền máu',
    '血库管理软件，从献血到输血',
  ],
  'One system for hospital transfusion units and blood banks.': [
    'Satu sistem untuk unit transfusi dan bank darah rumah sakit.',
    'Một hệ thống cho đơn vị truyền máu và ngân hàng máu bệnh viện.',
    '一套系统，服务医院输血科和血库。',
  ],
  'Every blood product in one record': [
    'Setiap produk darah dalam satu catatan',
    'Mọi chế phẩm máu trong một hồ sơ',
    '每份血液制品，一份记录',
  ],
  'MedQBlood manages blood products from the moment a donor registers until the blood reaches the patient. Staff at each stage work in the same application, so nobody has to copy records between separate lists.':
    [
      'MedQBlood mengelola produk darah sejak donor mendaftar hingga darah diterima pasien. Petugas di setiap tahap bekerja di aplikasi yang sama, sehingga tidak ada yang perlu menyalin catatan dari satu daftar ke daftar lain.',
      'MedQBlood quản lý chế phẩm máu từ khi người hiến đăng ký đến khi máu tới bệnh nhân. Nhân viên ở mọi giai đoạn dùng chung một ứng dụng, nên không ai phải chép dữ liệu giữa các danh sách riêng.',
      '从献血者登记到血液送达患者，MedQBlood 全程管理血液制品。各环节的工作人员使用同一个应用，无需在不同列表之间抄录记录。',
    ],
  'It is made for hospital blood transfusion units (UTDRS) and hospital blood banks (BDRS).': [
    'Dibuat untuk unit transfusi darah rumah sakit (UTDRS) dan bank darah rumah sakit (BDRS).',
    'Sản phẩm dành cho đơn vị truyền máu bệnh viện (UTDRS) và ngân hàng máu bệnh viện (BDRS) tại Indonesia.',
    '专为印尼的医院输血科（UTDRS）和医院血库（BDRS）打造。',
  ],
  'Follow blood through every stage': [
    'Ikuti darah di setiap tahap',
    'Theo dõi máu qua từng giai đoạn',
    '跟踪血液的每个环节',
  ],
  'The dashboard shows how many donors and blood products are at each stage.': [
    'Dashboard menampilkan jumlah donor dan produk darah di setiap tahap.',
    'Bảng điều khiển cho biết số người hiến và chế phẩm máu ở từng giai đoạn.',
    '仪表板显示每个环节的献血者和血液制品数量。',
  ],
  Registration: ['Pendaftaran', 'Đăng ký', '登记'],
  'The donor is registered.': ['Donor didaftarkan.', 'Người hiến được đăng ký.', '登记献血者信息。'],
  'Doctor assessment': ['Pemeriksaan dokter', 'Bác sĩ đánh giá', '医生评估'],
  'A doctor assesses the donor before donation.': [
    'Dokter memeriksa donor sebelum donor darah.',
    'Bác sĩ đánh giá người hiến trước khi lấy máu.',
    '献血前由医生评估献血者。',
  ],
  Collection: ['Pengambilan', 'Lấy máu', '采血'],
  'The blood donation (aftap) is recorded.': [
    'Pengambilan darah (aftap) dicatat.',
    'Lần hiến máu (aftap) được ghi lại.',
    '记录采血（aftap）过程。',
  ],
  Quarantine: ['Karantina', 'Cách ly', '隔离'],
  'Collected blood is listed separately while it waits.': [
    'Darah yang sudah diambil didaftar terpisah selama menunggu.',
    'Máu đã lấy được liệt kê riêng trong thời gian chờ.',
    '已采集的血液在等待期间单独列出。',
  ],
  'Infection screening': ['Uji saring infeksi', 'Sàng lọc nhiễm trùng', '感染筛查'],
  'Tests for infections passed on by transfusion (IMLTD).': [
    'Tes infeksi menular lewat transfusi darah (IMLTD).',
    'Xét nghiệm các bệnh lây qua đường truyền máu (IMLTD).',
    '检测经输血传播的感染（IMLTD）。',
  ],
  Production: ['Produksi', 'Điều chế', '制备'],
  'Donated blood is made into blood products.': [
    'Darah donor diolah menjadi produk darah.',
    'Máu hiến được điều chế thành các chế phẩm máu.',
    '将捐献的血液制成血液制品。',
  ],
  Transport: ['Pengiriman', 'Vận chuyển', '运输'],
  'Blood products are tracked as they are sent out.': [
    'Produk darah dilacak saat dikirim.',
    'Chế phẩm máu được theo dõi khi xuất đi.',
    '血液制品发出时全程跟踪。',
  ],
  'What the blood bank works with': ['Yang dikerjakan bank darah', 'Công việc của ngân hàng máu', '血库日常所需'],
  'Stock, requests and donor information sit beside the donation records.': [
    'Stok, permintaan, dan data donor berada di samping catatan donor darah.',
    'Tồn kho, yêu cầu và thông tin người hiến nằm cạnh hồ sơ hiến máu.',
    '库存、申请和献血者信息与采血记录集中在一起。',
  ],
  'Blood stock': ['Stok darah', 'Tồn kho máu', '血液库存'],
  'See the blood products the hospital has available.': [
    'Lihat produk darah yang tersedia di rumah sakit.',
    'Xem các chế phẩm máu bệnh viện đang có.',
    '查看医院现有的血液制品。',
  ],
  'Patient requests': ['Permintaan pasien', 'Yêu cầu của bệnh nhân', '患者用血申请'],
  'Receive and process transfusion requests for patients.': [
    'Terima dan proses permintaan transfusi untuk pasien.',
    'Tiếp nhận và xử lý yêu cầu truyền máu cho bệnh nhân.',
    '接收并处理患者的输血申请。',
  ],
  'Compatibility checks': ['Uji kecocokan', 'Xét nghiệm hòa hợp', '配血'],
  'Record compatibility checks between patient and blood before transfusion.': [
    'Catat uji kecocokan antara pasien dan darah sebelum transfusi.',
    'Ghi lại xét nghiệm hòa hợp giữa bệnh nhân và máu trước khi truyền.',
    '输血前记录患者与血液的配血结果。',
  ],
  'Blood from PMI': ['Darah dari PMI', 'Máu từ PMI', '来自 PMI 的血液'],
  'Record blood received from the Indonesian Red Cross (PMI).': [
    'Catat darah yang diterima dari Palang Merah Indonesia (PMI).',
    'Ghi nhận máu nhận từ Hội Chữ thập đỏ Indonesia (PMI).',
    '记录从印尼红十字会（PMI）接收的血液。',
  ],
  'Donor locations': ['Lokasi donor', 'Khu vực người hiến', '献血者分布'],
  'See which areas donors come from.': [
    'Lihat dari wilayah mana donor berasal.',
    'Xem người hiến đến từ khu vực nào.',
    '查看献血者来自哪些地区。',
  ],
  'Blood types': ['Golongan darah', 'Nhóm máu', '血型'],
  'See how donors are spread across A, B, O and AB.': [
    'Lihat sebaran donor untuk golongan A, B, O, dan AB.',
    'Xem phân bố người hiến theo nhóm A, B, O và AB.',
    '查看献血者在 A、B、O、AB 型中的分布。',
  ],
  'Who is MedQBlood for?': ['Untuk siapa MedQBlood?', 'MedQBlood dành cho ai?', 'MedQBlood 适合谁使用？'],
  'Hospital blood transfusion units (UTDRS) that collect and prepare blood, and hospital blood banks (BDRS) that store it and serve patient requests.':
    [
      'Unit transfusi darah rumah sakit (UTDRS) yang mengambil dan mengolah darah, serta bank darah rumah sakit (BDRS) yang menyimpan darah dan melayani permintaan pasien.',
      'Đơn vị truyền máu bệnh viện (UTDRS), nơi lấy và điều chế máu, và ngân hàng máu bệnh viện (BDRS), nơi lưu trữ máu và đáp ứng yêu cầu của bệnh nhân.',
      '负责采集和制备血液的医院输血科（UTDRS），以及负责储存血液并处理患者申请的医院血库（BDRS）。',
    ],
  'Which stages does it track?': [
    'Tahap apa saja yang dilacak?',
    'Hệ thống theo dõi những giai đoạn nào?',
    '系统跟踪哪些环节？',
  ],
  'Donor registration, doctor assessment, collection, quarantine, infection screening, production and transport.': [
    'Pendaftaran donor, pemeriksaan dokter, pengambilan, karantina, uji saring infeksi, produksi, dan pengiriman.',
    'Đăng ký người hiến, bác sĩ đánh giá, lấy máu, cách ly, sàng lọc nhiễm trùng, điều chế và vận chuyển.',
    '献血者登记、医生评估、采血、隔离、感染筛查、制备和运输。',
  ],
  'Can we record blood that comes from PMI?': [
    'Bisakah kami mencatat darah yang berasal dari PMI?',
    'Chúng tôi có thể ghi nhận máu đến từ PMI không?',
    '可以记录来自 PMI 的血液吗？',
  ],
  'Yes. Blood received from the Indonesian Red Cross (PMI) has its own section in the blood bank menu.': [
    'Bisa. Darah yang diterima dari Palang Merah Indonesia (PMI) memiliki bagian sendiri di menu bank darah.',
    'Có. Máu nhận từ Hội Chữ thập đỏ Indonesia (PMI) có mục riêng trong menu ngân hàng máu.',
    '可以。从印尼红十字会（PMI）接收的血液在血库菜单中有单独的栏目。',
  ],
  'How do we see MedQBlood working?': [
    'Bagaimana cara melihat MedQBlood bekerja?',
    'Làm thế nào để xem MedQBlood hoạt động?',
    '如何查看 MedQBlood 的实际效果？',
  ],
  'Chat with us on WhatsApp at {whatsapp} or email {email}, and tell us how your blood bank works today.': [
    'Hubungi kami lewat WhatsApp di {whatsapp} atau email {email}, dan ceritakan cara kerja bank darah Anda saat ini.',
    'Hãy chat với chúng tôi qua WhatsApp {whatsapp} hoặc gửi email đến {email}, và cho biết ngân hàng máu của bạn đang hoạt động ra sao.',
    '请通过 WhatsApp {whatsapp} 或邮箱 {email} 联系我们，并介绍贵院血库目前的工作方式。',
  ],
  'The laboratory information system for clinical pathology, microbiology and anatomical pathology.': [
    'Sistem informasi laboratorium untuk patologi klinik, mikrobiologi, dan patologi anatomi.',
    'Hệ thống thông tin phòng xét nghiệm cho xét nghiệm lâm sàng, vi sinh và giải phẫu bệnh.',
    '面向临床检验、微生物和解剖病理的实验室信息系统。',
  ],
  'Moves results from laboratory instruments into the lab system.': [
    'Mengirim hasil dari alat laboratorium ke sistem lab.',
    'Chuyển kết quả từ thiết bị xét nghiệm vào hệ thống.',
    '将实验室仪器的结果传入实验室系统。',
  ],

  // MedQLink
  'MedQLink: laboratory instrument integration | MedQAps': [
    'MedQLink: integrasi alat laboratorium | MedQAps',
    'MedQLink: tích hợp thiết bị xét nghiệm | MedQAps',
    'MedQLink：实验室仪器集成 | MedQAps',
  ],
  'MedQLink moves results from laboratory instruments into the lab system, and keeps running when the server has problems.':
    [
      'MedQLink mengirim hasil dari alat laboratorium ke sistem lab, dan tetap berjalan saat server bermasalah.',
      'MedQLink chuyển kết quả từ thiết bị xét nghiệm vào hệ thống và vẫn hoạt động khi máy chủ gặp sự cố.',
      'MedQLink 将实验室仪器的结果传入实验室系统，服务器出现故障时仍能继续运行。',
    ],
  'Instrument results, straight into the lab system': [
    'Hasil alat langsung masuk ke sistem lab',
    'Kết quả từ thiết bị vào thẳng hệ thống xét nghiệm',
    '仪器结果直接进入实验室系统',
  ],
  'MedQLink connects laboratory instruments to MedQLab.': [
    'MedQLink menghubungkan alat laboratorium ke MedQLab.',
    'MedQLink kết nối thiết bị xét nghiệm với MedQLab.',
    'MedQLink 将实验室仪器连接到 MedQLab。',
  ],
  'No more copying results by hand': [
    'Tidak perlu lagi menyalin hasil secara manual',
    'Không còn phải chép kết quả bằng tay',
    '告别手工抄录结果',
  ],
  'MedQLink takes the results from your instruments and moves them into the laboratory system, where staff check and release them.':
    [
      'MedQLink mengambil hasil dari alat Anda dan mengirimnya ke sistem laboratorium, tempat petugas memeriksa dan merilisnya.',
      'MedQLink lấy kết quả từ thiết bị của bạn và chuyển vào hệ thống xét nghiệm, nơi nhân viên kiểm tra và trả kết quả.',
      'MedQLink 从仪器获取结果并传入实验室系统，由工作人员核查并发布。',
    ],
  'It keeps running when the server has problems, so the bench does not have to stop.': [
    'MedQLink tetap berjalan saat server bermasalah, sehingga pekerjaan di lab tidak harus berhenti.',
    'MedQLink vẫn hoạt động khi máy chủ gặp sự cố, nên công việc tại bàn xét nghiệm không phải dừng lại.',
    '服务器出现故障时它仍能继续运行，检验工作不必中断。',
  ],
  'device types in the connection library': [
    'jenis alat dalam pustaka koneksi',
    'loại thiết bị trong thư viện kết nối',
    '种仪器型号已纳入连接库',
  ],
  'instruments connected to MedQLab': [
    'alat terhubung ke MedQLab',
    'thiết bị kết nối với MedQLab',
    '台仪器已连接 MedQLab',
  ],
  'From instrument to approved result': [
    'Dari alat hingga hasil disetujui',
    'Từ thiết bị đến kết quả được duyệt',
    '从仪器到审核结果',
  ],
  'MedQLink does the step between the instrument and the worklist.': [
    'MedQLink menangani langkah antara alat dan worklist.',
    'MedQLink đảm nhận bước giữa thiết bị và danh sách công việc.',
    'MedQLink 负责仪器与工作列表之间的环节。',
  ],
  'The instrument runs the test': ['Alat menjalankan tes', 'Thiết bị chạy xét nghiệm', '仪器进行检测'],
  'Staff process the specimen as usual.': [
    'Petugas memproses spesimen seperti biasa.',
    'Nhân viên xử lý mẫu như bình thường.',
    '工作人员照常处理标本。',
  ],
  'MedQLink moves the result': ['MedQLink mengirim hasilnya', 'MedQLink chuyển kết quả', 'MedQLink 传输结果'],
  'The result goes to the lab system without being typed in.': [
    'Hasil masuk ke sistem lab tanpa diketik.',
    'Kết quả vào hệ thống mà không cần nhập tay.',
    '结果无需手工录入即可进入实验室系统。',
  ],
  'Staff review it in MedQLab': [
    'Petugas meninjaunya di MedQLab',
    'Nhân viên xem lại trong MedQLab',
    '工作人员在 MedQLab 中复核',
  ],
  'The result appears in the worklist, ready to check and release.': [
    'Hasil muncul di worklist, siap diperiksa dan dirilis.',
    'Kết quả xuất hiện trong danh sách công việc, sẵn sàng để kiểm tra và trả.',
    '结果出现在工作列表中，可随时核查和发布。',
  ],
  'What MedQLink includes': ['Yang tersedia di MedQLink', 'MedQLink gồm những gì', 'MedQLink 包含的功能'],
  'The tools a lab needs to keep its instruments connected.': [
    'Fitur yang dibutuhkan lab agar alatnya tetap terhubung.',
    'Những công cụ phòng xét nghiệm cần để thiết bị luôn được kết nối.',
    '帮助实验室保持仪器连接的工具。',
  ],
  Dashboard: ['Dashboard', 'Bảng điều khiển', '仪表板'],
  'See your instrument connections in one place.': [
    'Lihat koneksi alat Anda di satu tempat.',
    'Xem mọi kết nối thiết bị ở một nơi.',
    '在一处查看所有仪器连接。',
  ],
  Alerts: ['Peringatan', 'Cảnh báo', '提醒'],
  'Get a warning when something needs attention.': [
    'Dapatkan peringatan saat ada yang perlu diperhatikan.',
    'Nhận cảnh báo khi có việc cần chú ý.',
    '需要关注时及时收到提醒。',
  ],
  'Remote access': ['Akses jarak jauh', 'Truy cập từ xa', '远程访问'],
  'Reach the system without standing next to the instrument.': [
    'Akses sistem tanpa harus berada di dekat alat.',
    'Truy cập hệ thống mà không cần đứng cạnh thiết bị.',
    '无需守在仪器旁即可访问系统。',
  ],
  'Runs through server problems': [
    'Tetap berjalan saat server bermasalah',
    'Vẫn chạy khi máy chủ gặp sự cố',
    '服务器故障时继续运行',
  ],
  'Keeps working when the server does not.': [
    'Terus bekerja meski server tidak.',
    'Tiếp tục làm việc ngay cả khi máy chủ ngừng.',
    '即使服务器停止，它仍能工作。',
  ],
  'ASTM and custom protocols': ['ASTM dan protokol khusus', 'ASTM và giao thức riêng', 'ASTM 与定制协议'],
  'Connects through the ASTM standard, or a protocol made for the instrument.': [
    'Terhubung lewat standar ASTM, atau protokol yang dibuat khusus untuk alat tersebut.',
    'Kết nối theo chuẩn ASTM hoặc giao thức được viết riêng cho thiết bị.',
    '通过 ASTM 标准或为仪器定制的协议进行连接。',
  ],
  'Beyond clinical pathology': ['Lebih dari patologi klinik', 'Không chỉ xét nghiệm lâm sàng', '不止于临床检验'],
  'Microbiology and immunohistochemistry (IHC) instruments can connect too.': [
    'Alat mikrobiologi dan imunohistokimia (IHK) juga dapat terhubung.',
    'Thiết bị vi sinh và hóa mô miễn dịch (IHC) cũng có thể kết nối.',
    '微生物和免疫组化（IHC）仪器同样可以连接。',
  ],
  'Is our instrument supported?': [
    'Apakah alat kami didukung?',
    'Thiết bị của chúng tôi có được hỗ trợ không?',
    '支持我们的仪器吗？',
  ],
  'The connection library covers more than 200 device types. Send us the brand and model, and we will tell you whether it is already there.':
    [
      'Pustaka koneksi mencakup lebih dari 200 jenis alat. Kirimkan merek dan modelnya, dan kami akan memberi tahu apakah sudah tersedia.',
      'Thư viện kết nối có hơn 200 loại thiết bị. Hãy gửi hãng và model, chúng tôi sẽ cho biết thiết bị đã có sẵn hay chưa.',
      '连接库涵盖 200 多种仪器型号。请告诉我们品牌和型号，我们会确认是否已支持。',
    ],
  'What happens when the server has problems?': [
    'Apa yang terjadi saat server bermasalah?',
    'Điều gì xảy ra khi máy chủ gặp sự cố?',
    '服务器出现故障时会怎样？',
  ],
  'MedQLink keeps running, and its alerts and dashboard show your team what needs attention.': [
    'MedQLink tetap berjalan, dan peringatan serta dashboard-nya menunjukkan apa yang perlu ditangani tim Anda.',
    'MedQLink vẫn hoạt động; cảnh báo và bảng điều khiển cho đội ngũ của bạn biết việc gì cần xử lý.',
    'MedQLink 会继续运行，并通过提醒和仪表板告诉您的团队需要处理什么。',
  ],
  'How do we start?': ['Bagaimana cara memulainya?', 'Chúng tôi bắt đầu như thế nào?', '如何开始？'],
  'Chat with us on WhatsApp at {whatsapp} or email {email} with a list of your instruments.': [
    'Hubungi kami lewat WhatsApp di {whatsapp} atau email {email} dengan daftar alat Anda.',
    'Hãy chat với chúng tôi qua WhatsApp {whatsapp} hoặc gửi email đến {email} kèm danh sách thiết bị của bạn.',
    '请通过 WhatsApp {whatsapp} 或邮箱 {email} 联系我们，并附上您的仪器清单。',
  ],
  'The laboratory information system that receives the results.': [
    'Sistem informasi laboratorium yang menerima hasilnya.',
    'Hệ thống thông tin phòng xét nghiệm tiếp nhận kết quả.',
    '接收结果的实验室信息系统。',
  ],
  'Custom integration': ['Integrasi khusus', 'Tích hợp theo yêu cầu', '定制集成'],
  'Our developers can also connect MedQLab to the other systems you use.': [
    'Developer kami juga dapat menghubungkan MedQLab ke sistem lain yang Anda gunakan.',
    'Lập trình viên của chúng tôi cũng có thể kết nối MedQLab với các hệ thống khác bạn đang dùng.',
    '我们的开发人员还可以将 MedQLab 与您使用的其他系统对接。',
  ],
  'See integration work': ['Lihat layanan integrasi', 'Xem dịch vụ tích hợp', '查看集成服务'],

  // Clinical pathology
  'Clinical pathology in MedQLab | MedQAps': [
    'Patologi klinik di MedQLab | MedQAps',
    'Xét nghiệm lâm sàng trong MedQLab | MedQAps',
    'MedQLab 临床检验 | MedQAps',
  ],
  'MedQLab for clinical pathology: barcode tracking, instrument results, automatic verification with delta check and RCV, quality control and referral results.':
    [
      'MedQLab untuk patologi klinik: pelacakan barcode, hasil alat, verifikasi otomatis dengan delta check dan RCV, quality control, dan hasil rujukan.',
      'MedQLab cho xét nghiệm lâm sàng: theo dõi bằng mã vạch, kết quả từ thiết bị, xác minh tự động với delta check và RCV, kiểm soát chất lượng và kết quả gửi ngoài.',
      '面向临床检验的 MedQLab：条形码跟踪、仪器结果、基于 delta check 和 RCV 的自动审核、质量控制和外送结果。',
    ],
  'Clinical pathology, from collection to finished result': [
    'Patologi klinik, dari pengambilan sampel hingga hasil selesai',
    'Xét nghiệm lâm sàng, từ lấy mẫu đến kết quả hoàn chỉnh',
    '临床检验，从采样到最终结果',
  ],
  'One worklist for routine, urgent and critical samples.': [
    'Satu worklist untuk sampel rutin, cito, dan kritis.',
    'Một danh sách công việc cho mẫu thường quy, khẩn và nguy kịch.',
    '常规、急诊和危急样本，一个工作列表。',
  ],
  'Everything about a sample on one screen': [
    'Semua tentang sampel dalam satu layar',
    'Mọi thông tin về mẫu trên một màn hình',
    '一屏掌握样本的全部信息',
  ],
  'Staff open a patient and see new results, earlier results, instrument flags and scattergrams together. Turnaround time counts in real time beside each sample.':
    [
      'Petugas membuka data pasien dan melihat hasil baru, hasil sebelumnya, flag alat, dan scattergram sekaligus. Waktu penyelesaian dihitung secara langsung di samping setiap sampel.',
      'Nhân viên mở hồ sơ bệnh nhân và xem cùng lúc kết quả mới, kết quả trước, cờ cảnh báo của thiết bị và biểu đồ phân tán. Thời gian trả kết quả được đếm trực tiếp bên cạnh từng mẫu.',
      '打开患者记录，即可同时查看新结果、既往结果、仪器报警标记和散点图。每份样本旁实时显示周转时间。',
    ],
  'Filters separate routine, urgent (cito) and critical samples, so the ones that cannot wait are easy to find.': [
    'Filter memisahkan sampel rutin, cito, dan kritis, sehingga yang tidak bisa menunggu mudah ditemukan.',
    'Bộ lọc tách mẫu thường quy, khẩn (cito) và nguy kịch, để dễ tìm những mẫu không thể chờ.',
    '筛选器可区分常规、急诊（cito）和危急样本，刻不容缓的样本一目了然。',
  ],
  'The path of every sample': ['Perjalanan setiap sampel', 'Hành trình của mỗi mẫu', '每份样本的流程'],
  'Each step is recorded with its time, so the lab can see where a sample is.': [
    'Setiap langkah dicatat beserta waktunya, sehingga lab tahu posisi sampel.',
    'Mỗi bước được ghi lại kèm thời gian, nên phòng xét nghiệm biết mẫu đang ở đâu.',
    '每一步都记录时间，实验室随时知道样本在哪里。',
  ],
  'Orders arrive from the hospital system.': [
    'Permintaan masuk dari sistem rumah sakit.',
    'Chỉ định được gửi đến từ hệ thống bệnh viện.',
    '检验申请来自医院系统。',
  ],
  Collect: ['Ambil sampel', 'Lấy mẫu', '采集'],
  'Staff print the barcode and record the time of collection.': [
    'Petugas mencetak barcode dan mencatat waktu pengambilan.',
    'Nhân viên in mã vạch và ghi thời gian lấy mẫu.',
    '工作人员打印条形码并记录采集时间。',
  ],
  Receive: ['Terima', 'Nhận mẫu', '接收'],
  'Specimens are received one by one or in bulk.': [
    'Spesimen diterima satu per satu atau sekaligus.',
    'Mẫu được nhận từng cái hoặc theo lô.',
    '标本可逐份或批量接收。',
  ],
  Process: ['Proses', 'Xử lý', '处理'],
  'Samples go to an instrument or to manual testing.': [
    'Sampel masuk ke alat atau pemeriksaan manual.',
    'Mẫu được chuyển đến thiết bị hoặc xét nghiệm thủ công.',
    '样本送至仪器或进行手工检测。',
  ],
  Worklist: ['Worklist', 'Danh sách công việc', '工作列表'],
  'Results are verified and validated.': [
    'Hasil diverifikasi dan divalidasi.',
    'Kết quả được xác minh và phê duyệt.',
    '结果经过核实和审核。',
  ],
  Finished: ['Selesai', 'Hoàn tất', '完成'],
  'The approved result is printed or sent.': [
    'Hasil yang disetujui dicetak atau dikirim.',
    'Kết quả đã duyệt được in hoặc gửi đi.',
    '已审核的结果被打印或发送。',
  ],
  'Checks before a result goes out': [
    'Pemeriksaan sebelum hasil keluar',
    'Kiểm tra trước khi trả kết quả',
    '结果发出前的核查',
  ],
  'Automatic verification looks at the sample, the instrument and the patient’s earlier results.': [
    'Verifikasi otomatis memeriksa sampel, alat, dan hasil pasien sebelumnya.',
    'Xác minh tự động xem xét mẫu, thiết bị và kết quả trước đó của bệnh nhân.',
    '自动审核会检查样本、仪器和患者的既往结果。',
  ],
  'Before testing': ['Sebelum tes', 'Trước khi xét nghiệm', '检测前'],
  'Checks that the specimen is still stable and that quality control is within limits.': [
    'Memastikan spesimen masih stabil dan quality control berada dalam batas.',
    'Kiểm tra mẫu còn ổn định và kiểm soát chất lượng nằm trong giới hạn.',
    '确认标本仍然稳定，且质控在控。',
  ],
  'During testing': ['Saat tes', 'Trong khi xét nghiệm', '检测中'],
  'Checks that the result is within the instrument’s linear range, and reads its flags.': [
    'Memastikan hasil berada dalam rentang linear alat, dan membaca flag-nya.',
    'Kiểm tra kết quả nằm trong khoảng tuyến tính của thiết bị và đọc các cờ cảnh báo.',
    '确认结果在仪器线性范围内，并读取报警标记。',
  ],
  'After testing': ['Setelah tes', 'Sau khi xét nghiệm', '检测后'],
  'Compares the result with the last one, using delta check and reference change value (RCV).': [
    'Membandingkan hasil dengan hasil terakhir, memakai delta check dan reference change value (RCV).',
    'So sánh với kết quả gần nhất bằng delta check và giá trị thay đổi tham chiếu (RCV).',
    '使用 delta check 和参考变化值（RCV）与上一次结果比较。',
  ],
  Notifications: ['Notifikasi', 'Thông báo', '通知'],
  'Alerts staff at each step, for critical results and for turnaround time.': [
    'Memberi tahu petugas di setiap langkah, untuk hasil kritis dan waktu penyelesaian.',
    'Báo cho nhân viên ở từng bước, khi có kết quả nguy kịch và về thời gian trả kết quả.',
    '在每个步骤、出现危急值及周转时间方面提醒工作人员。',
  ],
  'Repeat tests': ['Tes ulang', 'Xét nghiệm lặp lại', '复测'],
  'Keeps re-run and duplicate results beside the first one.': [
    'Menyimpan hasil re-run dan duplo di samping hasil pertama.',
    'Lưu kết quả chạy lại và chạy đôi bên cạnh kết quả đầu tiên.',
    '复测和双份检测结果与首次结果并列保存。',
  ],
  'Referral results': ['Hasil rujukan', 'Kết quả gửi ngoài', '外送结果'],
  'Type in or upload results from referral labs, with records and letters for each referral.': [
    'Ketik atau unggah hasil dari lab rujukan, lengkap dengan catatan dan surat untuk setiap rujukan.',
    'Nhập hoặc tải lên kết quả từ phòng xét nghiệm nhận gửi mẫu, kèm hồ sơ và thư cho từng lần gửi.',
    '录入或上传外送实验室的结果，并保留每次外送的记录和函件。',
  ],
  'Rejected specimens': ['Spesimen ditolak', 'Mẫu bị từ chối', '拒收标本'],
  'Records the reason and tells staff that a new specimen is needed.': [
    'Mencatat alasannya dan memberi tahu petugas bahwa spesimen baru diperlukan.',
    'Ghi lại lý do và báo cho nhân viên biết cần lấy mẫu mới.',
    '记录拒收原因，并通知工作人员需要重新采样。',
  ],
  'Quality control': ['Quality control', 'Kiểm soát chất lượng', '质量控制'],
  'Internal and external QC with Levey-Jennings charts, Westgard Rules and Six Sigma.': [
    'QC internal dan eksternal dengan grafik Levey-Jennings, Westgard Rules, dan Six Sigma.',
    'Nội kiểm và ngoại kiểm với biểu đồ Levey-Jennings, quy tắc Westgard và Six Sigma.',
    '室内与室间质控，采用 Levey-Jennings 质控图、Westgard 规则和六西格玛。',
  ],
  'Audit trail': ['Jejak audit', 'Nhật ký kiểm tra', '审计记录'],
  'Shows who collected, entered, validated, changed or cancelled something, and when.': [
    'Menunjukkan siapa yang mengambil, mengisi, memvalidasi, mengubah, atau membatalkan sesuatu, dan kapan.',
    'Cho biết ai đã lấy mẫu, nhập, duyệt, sửa hoặc hủy, và vào lúc nào.',
    '显示谁在何时采集、录入、审核、修改或取消了什么。',
  ],
  'What does delta check compare?': [
    'Apa yang dibandingkan delta check?',
    'Delta check so sánh điều gì?',
    'Delta check 比较什么？',
  ],
  'It compares a patient’s new result with the one before it. A large change can point to a mixed-up sample or a real change in the patient, so staff know which results to look at.':
    [
      'Delta check membandingkan hasil baru pasien dengan hasil sebelumnya. Perubahan besar bisa menandakan sampel tertukar atau perubahan nyata pada pasien, sehingga petugas tahu hasil mana yang perlu dilihat.',
      'Delta check so sánh kết quả mới của bệnh nhân với kết quả liền trước. Thay đổi lớn có thể do nhầm mẫu hoặc do tình trạng bệnh nhân thực sự thay đổi, nên nhân viên biết cần xem kết quả nào.',
      '它将患者的新结果与上一次结果进行比较。变化较大可能意味着样本混淆，也可能是患者病情确有变化，工作人员因此知道应重点查看哪些结果。',
    ],
  'Can we add results from another laboratory?': [
    'Bisakah kami menambahkan hasil dari laboratorium lain?',
    'Chúng tôi có thể thêm kết quả từ phòng xét nghiệm khác không?',
    '可以添加其他实验室的结果吗？',
  ],
  'Yes. Staff can type in the result or upload the document from the referral lab, and it stays with the patient’s other results.':
    [
      'Bisa. Petugas dapat mengetik hasilnya atau mengunggah dokumen dari lab rujukan, dan hasil itu tersimpan bersama hasil pasien lainnya.',
      'Có. Nhân viên có thể nhập kết quả hoặc tải lên tài liệu từ phòng xét nghiệm nhận gửi mẫu, và kết quả được lưu cùng các kết quả khác của bệnh nhân.',
      '可以。工作人员可以录入结果或上传外送实验室的文件，并与患者的其他结果一起保存。',
    ],
  'What happens when a specimen is rejected?': [
    'Apa yang terjadi saat spesimen ditolak?',
    'Điều gì xảy ra khi mẫu bị từ chối?',
    '标本被拒收后会怎样？',
  ],
  'Staff record the reason, and the system tells them that the patient needs a new specimen.': [
    'Petugas mencatat alasannya, dan sistem memberi tahu bahwa pasien perlu diambil spesimen baru.',
    'Nhân viên ghi lại lý do, và hệ thống báo rằng bệnh nhân cần được lấy mẫu mới.',
    '工作人员记录原因，系统会提示需要为患者重新采样。',
  ],
  'Want to see clinical pathology in MedQLab?': [
    'Ingin melihat patologi klinik di MedQLab?',
    'Bạn muốn xem xét nghiệm lâm sàng trong MedQLab?',
    '想了解 MedQLab 的临床检验？',
  ],
  'Moves results from laboratory instruments into MedQLab.': [
    'Mengirim hasil dari alat laboratorium ke MedQLab.',
    'Chuyển kết quả từ thiết bị xét nghiệm vào MedQLab.',
    '将实验室仪器的结果传入 MedQLab。',
  ],

  // Microbiology
  'Microbiology in MedQLab | MedQAps': [
    'Mikrobiologi di MedQLab | MedQAps',
    'Vi sinh trong MedQLab | MedQAps',
    'MedQLab 微生物 | MedQAps',
  ],
  'MedQLab for microbiology: phased culture results, several isolates in one worksheet, MIC and disk diffusion, CLSI interpretation and WHONET reports.':
    [
      'MedQLab untuk mikrobiologi: hasil kultur bertahap, beberapa isolat dalam satu lembar kerja, MIC dan difusi cakram, interpretasi CLSI, dan laporan WHONET.',
      'MedQLab cho vi sinh: kết quả nuôi cấy theo giai đoạn, nhiều chủng phân lập trong một phiếu, MIC và khuếch tán đĩa, diễn giải theo CLSI và báo cáo WHONET.',
      '面向微生物的 MedQLab：分阶段培养结果、同一工作单处理多个分离株、MIC 与纸片扩散法、CLSI 判读和 WHONET 报告。',
    ],
  'Microbiology results, reported as they develop': [
    'Hasil mikrobiologi, dilaporkan seiring perkembangannya',
    'Kết quả vi sinh, báo cáo theo từng diễn biến',
    '微生物结果，随进展及时报告',
  ],
  'Follow a culture from the first reading to the final report.': [
    'Ikuti kultur dari pembacaan pertama hingga laporan akhir.',
    'Theo dõi mẫu nuôi cấy từ lần đọc đầu tiên đến báo cáo cuối cùng.',
    '从首次读数到最终报告，全程跟踪培养。',
  ],
  'Made for work that takes days': [
    'Dibuat untuk pekerjaan yang butuh berhari-hari',
    'Dành cho công việc kéo dài nhiều ngày',
    '为历时数天的工作而设计',
  ],
  'A culture does not finish in one step. MedQLab lets the lab report progress in phases, for example every 24 hours, so doctors do not have to wait for the final result to know what is happening.':
    [
      'Kultur tidak selesai dalam satu langkah. MedQLab memungkinkan lab melaporkan perkembangan secara bertahap, misalnya setiap 24 jam, sehingga dokter tidak perlu menunggu hasil akhir untuk mengetahui perkembangannya.',
      'Nuôi cấy không hoàn thành trong một bước. MedQLab cho phép phòng xét nghiệm báo cáo tiến triển theo giai đoạn, ví dụ mỗi 24 giờ, nên bác sĩ không phải chờ kết quả cuối cùng mới biết tình hình.',
      '培养无法一步完成。MedQLab 支持实验室分阶段报告进展，例如每 24 小时一次，医生无需等到最终结果就能了解情况。',
    ],
  'Preliminary and final results stay in the same record.': [
    'Hasil sementara dan hasil akhir tersimpan dalam catatan yang sama.',
    'Kết quả sơ bộ và kết quả cuối cùng nằm trong cùng một hồ sơ.',
    '初步结果和最终结果保存在同一份记录中。',
  ],
  'From culture to final report': [
    'Dari kultur hingga laporan akhir',
    'Từ nuôi cấy đến báo cáo cuối cùng',
    '从培养到最终报告',
  ],
  'The worksheet stays open while the culture grows.': [
    'Lembar kerja tetap terbuka selama kultur tumbuh.',
    'Phiếu làm việc vẫn mở trong khi mẫu nuôi cấy phát triển.',
    '培养期间工作单始终保持开放。',
  ],
  'Record growth': ['Catat pertumbuhan', 'Ghi nhận sự phát triển', '记录生长'],
  'Enter each reading, for example every 24 hours.': [
    'Isi setiap pembacaan, misalnya setiap 24 jam.',
    'Nhập từng lần đọc, ví dụ mỗi 24 giờ.',
    '录入每次读数，例如每 24 小时一次。',
  ],
  'Report preliminary results': ['Laporkan hasil sementara', 'Báo cáo kết quả sơ bộ', '报告初步结果'],
  'Share what is known so far.': [
    'Sampaikan yang sudah diketahui sejauh ini.',
    'Chia sẻ những gì đã biết đến lúc này.',
    '及时分享目前已知的情况。',
  ],
  'Test antibiotics': ['Uji antibiotik', 'Thử kháng sinh', '药敏试验'],
  'Record results for every isolate.': [
    'Catat hasil untuk setiap isolat.',
    'Ghi kết quả cho từng chủng phân lập.',
    '记录每个分离株的结果。',
  ],
  'Approve the final result': ['Setujui hasil akhir', 'Phê duyệt kết quả cuối cùng', '审核最终结果'],
  'Staff verify, validate and release it.': [
    'Petugas memverifikasi, memvalidasi, dan merilisnya.',
    'Nhân viên xác minh, phê duyệt và trả kết quả.',
    '由工作人员核实、审核并发布。',
  ],
  'What the worksheet covers': ['Isi lembar kerja', 'Phiếu làm việc gồm những gì', '工作单涵盖的内容'],
  'Isolates, antibiotics and interpretation are kept together.': [
    'Isolat, antibiotik, dan interpretasi tersimpan bersama.',
    'Chủng phân lập, kháng sinh và diễn giải được lưu cùng nhau.',
    '分离株、抗生素和判读集中保存。',
  ],
  'Several isolates': ['Beberapa isolat', 'Nhiều chủng phân lập', '多个分离株'],
  'Record and compare more than one isolate from the same specimen.': [
    'Catat dan bandingkan lebih dari satu isolat dari spesimen yang sama.',
    'Ghi lại và so sánh nhiều chủng phân lập từ cùng một mẫu.',
    '记录并比较同一标本中的多个分离株。',
  ],
  'MIC and disk diffusion': ['MIC dan difusi cakram', 'MIC và khuếch tán đĩa', 'MIC 与纸片扩散法'],
  'Use either method, or both, for antibiotic susceptibility.': [
    'Gunakan salah satu atau kedua metode untuk uji kepekaan antibiotik.',
    'Dùng một hoặc cả hai phương pháp để xác định độ nhạy kháng sinh.',
    '可任选其一或同时使用两种方法检测抗生素敏感性。',
  ],
  'CLSI interpretation': ['Interpretasi CLSI', 'Diễn giải theo CLSI', 'CLSI 判读'],
  'Antibiotic results are interpreted using CLSI guidelines.': [
    'Hasil antibiotik diinterpretasikan dengan pedoman CLSI.',
    'Kết quả kháng sinh được diễn giải theo hướng dẫn CLSI.',
    '依据 CLSI 指南判读抗生素结果。',
  ],
  'Instrument connection': ['Koneksi alat', 'Kết nối thiết bị', '仪器连接'],
  'Results arrive automatically from microbiology instruments.': [
    'Hasil masuk otomatis dari alat mikrobiologi.',
    'Kết quả tự động được gửi từ thiết bị vi sinh.',
    '微生物仪器的结果自动传入。',
  ],
  'WHONET reports': ['Laporan WHONET', 'Báo cáo WHONET', 'WHONET 报告'],
  'Produce reports for WHONET from the results already in the system.': [
    'Buat laporan untuk WHONET dari hasil yang sudah ada di sistem.',
    'Tạo báo cáo cho WHONET từ kết quả đã có trong hệ thống.',
    '利用系统中已有的结果生成 WHONET 报告。',
  ],
  'Decision support': ['Pendukung keputusan', 'Hỗ trợ quyết định', '决策支持'],
  'Points out unusual organisms, resistance and possible contamination, and suggests follow-up tests.': [
    'Menandai organisme tidak lazim, resistansi, dan kemungkinan kontaminasi, serta menyarankan tes lanjutan.',
    'Chỉ ra vi khuẩn bất thường, tình trạng kháng thuốc và khả năng nhiễm bẩn, đồng thời gợi ý xét nghiệm tiếp theo.',
    '提示罕见菌、耐药情况和可能的污染，并建议后续检验。',
  ],
  'Can we send a result before the culture is finished?': [
    'Bisakah kami mengirim hasil sebelum kultur selesai?',
    'Chúng tôi có thể gửi kết quả trước khi nuôi cấy xong không?',
    '培养结束前可以发送结果吗？',
  ],
  'Yes. Results can be reported in phases, such as every 24 hours, and the final result follows in the same record.': [
    'Bisa. Hasil dapat dilaporkan bertahap, misalnya setiap 24 jam, dan hasil akhir menyusul di catatan yang sama.',
    'Có. Kết quả có thể được báo cáo theo giai đoạn, chẳng hạn mỗi 24 giờ, và kết quả cuối cùng được bổ sung vào cùng hồ sơ.',
    '可以。结果可分阶段报告，例如每 24 小时一次，最终结果随后记入同一份记录。',
  ],
  'Can one specimen have more than one isolate?': [
    'Bisakah satu spesimen memiliki lebih dari satu isolat?',
    'Một mẫu có thể có nhiều chủng phân lập không?',
    '一份标本可以有多个分离株吗？',
  ],
  'Yes. Each isolate has its own antibiotic results, shown side by side in one worksheet.': [
    'Bisa. Setiap isolat memiliki hasil antibiotiknya sendiri, ditampilkan berdampingan dalam satu lembar kerja.',
    'Có. Mỗi chủng có kết quả kháng sinh riêng, hiển thị cạnh nhau trong một phiếu làm việc.',
    '可以。每个分离株都有各自的药敏结果，并排显示在同一工作单中。',
  ],
  'Does decision support replace the microbiologist?': [
    'Apakah pendukung keputusan menggantikan ahli mikrobiologi?',
    'Hỗ trợ quyết định có thay thế chuyên gia vi sinh không?',
    '决策支持会取代微生物专业人员吗？',
  ],
  'No. It points out what may need attention and suggests tests. Laboratory staff review the suggestions and decide.': [
    'Tidak. Fitur ini menandai hal yang mungkin perlu diperhatikan dan menyarankan tes. Petugas laboratorium meninjau saran tersebut dan mengambil keputusan.',
    'Không. Tính năng này chỉ ra điều có thể cần chú ý và gợi ý xét nghiệm. Nhân viên phòng xét nghiệm xem xét gợi ý và quyết định.',
    '不会。它只提示可能需要关注的内容并建议检验项目，由实验室人员复核后作出决定。',
  ],
  'Want to see microbiology in MedQLab?': [
    'Ingin melihat mikrobiologi di MedQLab?',
    'Bạn muốn xem vi sinh trong MedQLab?',
    '想了解 MedQLab 的微生物模块？',
  ],
  'The main worklist, automatic verification and quality control.': [
    'Worklist utama, verifikasi otomatis, dan quality control.',
    'Danh sách công việc chính, xác minh tự động và kiểm soát chất lượng.',
    '主工作列表、自动审核和质量控制。',
  ],
  'From the gross room to the signed report.': [
    'Dari kamar potong hingga laporan yang ditandatangani.',
    'Từ phòng phẫu tích đến báo cáo đã ký.',
    '从取材室到签发报告。',
  ],

  // Anatomical pathology
  'Anatomical pathology in MedQLab | MedQAps': [
    'Patologi anatomi di MedQLab | MedQAps',
    'Giải phẫu bệnh trong MedQLab | MedQAps',
    'MedQLab 解剖病理 | MedQAps',
  ],
  'MedQLab for anatomical pathology: specimen, block and slide tracking, structured reports, voice to text, antibody mapping and turnaround time.':
    [
      'MedQLab untuk patologi anatomi: pelacakan spesimen, blok, dan slide, laporan terstruktur, suara ke teks, pemetaan antibodi, dan waktu penyelesaian.',
      'MedQLab cho giải phẫu bệnh: theo dõi mẫu, khối nến và tiêu bản, báo cáo có cấu trúc, giọng nói thành văn bản, ánh xạ kháng thể và thời gian trả kết quả.',
      '面向解剖病理的 MedQLab：标本、蜡块和切片跟踪、结构化报告、语音转文字、抗体映射和周转时间。',
    ],
  'Anatomical pathology, down to every block and slide': [
    'Patologi anatomi, hingga setiap blok dan slide',
    'Giải phẫu bệnh, chi tiết đến từng khối nến và tiêu bản',
    '解剖病理，细致到每个蜡块和切片',
  ],
  'Follow the tissue from the gross room to the signed report.': [
    'Ikuti jaringan dari kamar potong hingga laporan yang ditandatangani.',
    'Theo dõi mô từ phòng phẫu tích đến báo cáo đã ký.',
    '从取材室到签发报告，全程跟踪组织标本。',
  ],
  'Five laboratories, one record': [
    'Lima laboratorium, satu catatan',
    'Năm phòng xét nghiệm, một hồ sơ',
    '五个实验室，一份记录',
  ],
  'Histopathology, cytology, histochemistry, immunopathology and molecular pathology work in the same system, and frozen sections have their own list.':
    [
      'Histopatologi, sitologi, histokimia, imunopatologi, dan patologi molekuler bekerja di sistem yang sama, dan potong beku memiliki daftarnya sendiri.',
      'Mô bệnh học, tế bào học, hóa mô, miễn dịch bệnh học và bệnh học phân tử dùng chung một hệ thống, còn cắt lạnh có danh sách riêng.',
      '组织病理、细胞学、组织化学、免疫病理和分子病理在同一系统中工作，冰冻切片有单独的列表。',
    ],
  'Analysts and doctors share access according to their role, and turnaround time is shown for every specimen.': [
    'Analis dan dokter berbagi akses sesuai peran, dan waktu penyelesaian ditampilkan untuk setiap spesimen.',
    'Kỹ thuật viên và bác sĩ chia sẻ quyền truy cập theo vai trò, và thời gian trả kết quả được hiển thị cho từng mẫu.',
    '检验人员和医生按角色共享访问权限，每份标本都显示周转时间。',
  ],
  'From tissue to report': ['Dari jaringan hingga laporan', 'Từ mô đến báo cáo', '从组织到报告'],
  'The dashboard shows which cases are waiting, in progress, finished or late.': [
    'Dashboard menunjukkan kasus yang menunggu, sedang dikerjakan, selesai, atau terlambat.',
    'Bảng điều khiển cho biết ca nào đang chờ, đang xử lý, đã xong hoặc trễ hạn.',
    '仪表板显示哪些病例等待中、处理中、已完成或已超时。',
  ],
  'Specimen receipt': ['Penerimaan spesimen', 'Nhận mẫu', '标本接收'],
  'The specimen is received and identified.': [
    'Spesimen diterima dan diidentifikasi.',
    'Mẫu được nhận và nhận dạng.',
    '接收并识别标本。',
  ],
  'Gross room': ['Kamar potong', 'Phòng phẫu tích', '取材室'],
  'Tissue is described, cut and placed in blocks.': [
    'Jaringan dideskripsikan, dipotong, dan dimasukkan ke blok.',
    'Mô được mô tả, cắt và đúc khối.',
    '对组织进行描述、切取并制成蜡块。',
  ],
  Laboratory: ['Laboratorium', 'Phòng xét nghiệm', '实验室'],
  'Slides are prepared and stained in the right lab.': [
    'Slide disiapkan dan diwarnai di lab yang sesuai.',
    'Tiêu bản được chuẩn bị và nhuộm tại phòng phù hợp.',
    '在相应实验室制片和染色。',
  ],
  'Doctor review': ['Tinjauan dokter', 'Bác sĩ đọc kết quả', '医生阅片'],
  'Findings and diagnosis are entered.': [
    'Temuan dan diagnosis diisi.',
    'Nhận định và chẩn đoán được nhập vào.',
    '录入所见和诊断。',
  ],
  Report: ['Laporan', 'Báo cáo', '报告'],
  'The result is printed or sent.': ['Hasil dicetak atau dikirim.', 'Kết quả được in hoặc gửi đi.', '打印或发送结果。'],
  'What the pathology team works with': [
    'Yang digunakan tim patologi',
    'Công cụ của đội ngũ giải phẫu bệnh',
    '病理团队的工作工具',
  ],
  'Structured entry where it helps, and free text or voice where it does not.': [
    'Isian terstruktur saat dibutuhkan, teks bebas atau suara untuk selebihnya.',
    'Nhập liệu có cấu trúc khi cần, văn bản tự do hoặc giọng nói cho phần còn lại.',
    '需要时使用结构化录入，其余可用自由文本或语音。',
  ],
  'Specimens, blocks and slides': ['Spesimen, blok, dan slide', 'Mẫu, khối nến và tiêu bản', '标本、蜡块和切片'],
  'Track each one, and enter macroscopic findings for a block, a slide or the whole specimen.': [
    'Lacak satu per satu, dan isi temuan makroskopik untuk blok, slide, atau seluruh spesimen.',
    'Theo dõi từng cái và nhập nhận xét đại thể cho khối nến, tiêu bản hoặc toàn bộ mẫu.',
    '逐一跟踪，并可针对蜡块、切片或整份标本录入大体所见。',
  ],
  'Slide and block printers': ['Printer slide dan blok', 'Máy in tiêu bản và khối nến', '切片与蜡块打印机'],
  'Works with the printers that label slides and blocks.': [
    'Terhubung dengan printer yang memberi label slide dan blok.',
    'Hoạt động với máy in nhãn cho tiêu bản và khối nến.',
    '支持为切片和蜡块打标的打印机。',
  ],
  'Voice to text': ['Suara ke teks', 'Giọng nói thành văn bản', '语音转文字'],
  'Pathologists speak, and the report is written. The software knows medical terms.': [
    'Dokter patologi berbicara, dan laporan tertulis. Software mengenali istilah medis.',
    'Bác sĩ giải phẫu bệnh nói và báo cáo được viết ra. Phần mềm nhận biết thuật ngữ y khoa.',
    '病理医生口述，系统生成报告文字，并能识别医学术语。',
  ],
  'Report templates': ['Template laporan', 'Mẫu báo cáo', '报告模板'],
  'Set up templates for each division and change them when needed.': [
    'Siapkan template untuk setiap divisi dan ubah saat diperlukan.',
    'Tạo mẫu cho từng bộ phận và thay đổi khi cần.',
    '为每个部门设置模板，并可按需修改。',
  ],
  'Topology and morphology': ['Topologi dan morfologi', 'Vị trí và hình thái', '部位与形态'],
  'Separate fields for the site, tumour and non-tumour findings, and the diagnosis.': [
    'Kolom terpisah untuk lokasi, temuan tumor dan non-tumor, serta diagnosis.',
    'Các trường riêng cho vị trí, nhận định u và không u, và chẩn đoán.',
    '部位、肿瘤与非肿瘤所见及诊断分别设有字段。',
  ],
  'Antibody mapping': ['Pemetaan antibodi', 'Ánh xạ kháng thể', '抗体映射'],
  'Records antibody tests for molecular pathology.': [
    'Mencatat tes antibodi untuk patologi molekuler.',
    'Ghi lại xét nghiệm kháng thể cho bệnh học phân tử.',
    '记录分子病理的抗体检测。',
  ],
  'IHC instruments': ['Alat IHK', 'Thiết bị IHC', 'IHC 仪器'],
  'Receives data from immunohistochemistry instruments.': [
    'Menerima data dari alat imunohistokimia.',
    'Nhận dữ liệu từ thiết bị hóa mô miễn dịch.',
    '接收免疫组化仪器的数据。',
  ],
  'Supplies and staff': ['Bahan dan petugas', 'Vật tư và nhân viên', '耗材与人员'],
  'Records the supplies used and who did each step.': [
    'Mencatat bahan yang dipakai dan siapa yang mengerjakan setiap langkah.',
    'Ghi lại vật tư đã dùng và người thực hiện từng bước.',
    '记录所用耗材以及每一步的操作人员。',
  ],
  'Extra files': ['File tambahan', 'Tệp bổ sung', '附加文件'],
  'Upload supporting documents to the case.': [
    'Unggah dokumen pendukung ke kasus.',
    'Tải tài liệu hỗ trợ lên hồ sơ ca bệnh.',
    '将支持文件上传至病例。',
  ],
  'Which laboratories are covered?': [
    'Laboratorium apa saja yang tercakup?',
    'Bao gồm những phòng xét nghiệm nào?',
    '涵盖哪些实验室？',
  ],
  'Histopathology, cytology, histochemistry, immunopathology and molecular pathology, with frozen sections.': [
    'Histopatologi, sitologi, histokimia, imunopatologi, dan patologi molekuler, termasuk potong beku.',
    'Mô bệnh học, tế bào học, hóa mô, miễn dịch bệnh học và bệnh học phân tử, cùng với cắt lạnh.',
    '组织病理、细胞学、组织化学、免疫病理和分子病理，并包括冰冻切片。',
  ],
  'Can pathologists dictate their reports?': [
    'Bisakah dokter patologi mendiktekan laporannya?',
    'Bác sĩ giải phẫu bệnh có thể đọc báo cáo bằng giọng nói không?',
    '病理医生可以口述报告吗？',
  ],
  'Yes. Speech is turned into text in the report form, where the pathologist can check and correct it.': [
    'Bisa. Suara diubah menjadi teks di formulir laporan, lalu dokter patologi dapat memeriksa dan memperbaikinya.',
    'Có. Giọng nói được chuyển thành văn bản trong biểu mẫu báo cáo, nơi bác sĩ có thể kiểm tra và chỉnh sửa.',
    '可以。语音会在报告表单中转为文字，病理医生可核对并修改。',
  ],
  'Can we order more tests on the same specimen?': [
    'Bisakah kami meminta tes tambahan pada spesimen yang sama?',
    'Chúng tôi có thể chỉ định thêm xét nghiệm trên cùng một mẫu không?',
    '可以对同一标本追加检验吗？',
  ],
  'Yes. A follow-up section covers further work on specimens, blocks and additional examinations.': [
    'Bisa. Bagian tindak lanjut mencakup pekerjaan lanjutan pada spesimen, blok, dan pemeriksaan tambahan.',
    'Có. Mục theo dõi tiếp bao gồm các bước xử lý thêm trên mẫu, khối nến và xét nghiệm bổ sung.',
    '可以。后续处理部分涵盖标本、蜡块的进一步处理和追加检查。',
  ],
  'Want to see anatomical pathology in MedQLab?': [
    'Ingin melihat patologi anatomi di MedQLab?',
    'Bạn muốn xem giải phẫu bệnh trong MedQLab?',
    '想了解 MedQLab 的解剖病理模块？',
  ],
  'Inventory, dashboards, and the patient queue.': [
    'Inventaris, dashboard, dan antrean pasien.',
    'Kho, bảng điều khiển và hàng chờ bệnh nhân.',
    '库存、仪表板和患者排队。',
  ],

  // Lab operations
  'Inventory, dashboards and queue in MedQLab | MedQAps': [
    'Inventaris, dashboard, dan antrean di MedQLab | MedQAps',
    'Kho, bảng điều khiển và xếp hàng trong MedQLab | MedQAps',
    'MedQLab 库存、仪表板与排队 | MedQAps',
  ],
  'MedQLab for lab managers: reagent stock and purchasing, instrument maintenance, cost per test, dashboards by branch, and self-service kiosks for patients.':
    [
      'MedQLab untuk manajer lab: stok dan pembelian reagen, pemeliharaan alat, biaya per tes, dashboard per cabang, dan kios mandiri untuk pasien.',
      'MedQLab cho quản lý phòng xét nghiệm: tồn kho và mua hóa chất, bảo trì thiết bị, chi phí mỗi xét nghiệm, bảng điều khiển theo chi nhánh và ki-ốt tự phục vụ cho bệnh nhân.',
      '面向实验室管理者的 MedQLab：试剂库存与采购、仪器维护、单项检验成本、分支机构仪表板和患者自助机。',
    ],
  'Run the laboratory, not only the tests': [
    'Kelola laboratorium, bukan hanya tesnya',
    'Vận hành cả phòng xét nghiệm, không chỉ xét nghiệm',
    '管理整个实验室，而不只是检验',
  ],
  'Stock, costs, reports and the patient queue in one system.': [
    'Stok, biaya, laporan, dan antrean pasien dalam satu sistem.',
    'Kho, chi phí, báo cáo và hàng chờ bệnh nhân trong một hệ thống.',
    '库存、成本、报表和患者排队，一套系统。',
  ],
  'Know what you have and what it costs': [
    'Ketahui apa yang Anda punya dan biayanya',
    'Biết bạn có gì và chi phí bao nhiêu',
    '清楚库存，也清楚成本',
  ],
  'MedQLab records the materials, tools and reagents the lab uses: how many are left, in which unit, where they are stored and whether they are available.':
    [
      'MedQLab mencatat bahan, peralatan, dan reagen yang dipakai lab: berapa yang tersisa, satuannya, tempat penyimpanannya, dan ketersediaannya.',
      'MedQLab ghi lại vật tư, dụng cụ và hóa chất phòng xét nghiệm sử dụng: còn bao nhiêu, đơn vị nào, cất ở đâu và có sẵn hay không.',
      'MedQLab 记录实验室使用的材料、工具和试剂：剩余数量、单位、存放位置以及是否可用。',
    ],
  'It also works out the cost per reportable result (CPRR), so managers can see what each test uses.': [
    'MedQLab juga menghitung biaya per hasil pemeriksaan (CPRR), sehingga manajer tahu apa yang dipakai setiap tes.',
    'Hệ thống cũng tính chi phí trên mỗi kết quả (CPRR), để người quản lý biết mỗi xét nghiệm tiêu tốn những gì.',
    '系统还会计算单项可报告结果成本（CPRR），让管理者了解每项检验的消耗。',
  ],
  'From request to use': ['Dari permintaan hingga pemakaian', 'Từ yêu cầu đến sử dụng', '从申请到使用'],
  'Purchasing and stock are linked, so staff can follow each item.': [
    'Pembelian dan stok saling terhubung, sehingga petugas bisa mengikuti setiap barang.',
    'Mua hàng và tồn kho được liên kết, nên nhân viên có thể theo dõi từng mặt hàng.',
    '采购与库存相互关联，工作人员可跟踪每件物品。',
  ],
  'Purchase request': ['Permintaan pembelian', 'Yêu cầu mua hàng', '采购申请'],
  'Staff ask for what they need.': [
    'Petugas meminta yang dibutuhkan.',
    'Nhân viên yêu cầu những gì họ cần.',
    '工作人员提出所需物品。',
  ],
  'Quotation (RFQ)': ['Penawaran harga (RFQ)', 'Báo giá (RFQ)', '询价（RFQ）'],
  'Suppliers are asked for a price.': [
    'Pemasok dimintai harga.',
    'Nhà cung cấp được đề nghị báo giá.',
    '向供应商询价。',
  ],
  'Purchase order': ['Pesanan pembelian', 'Đơn mua hàng', '采购订单'],
  'The order is placed and tracked.': [
    'Pesanan dibuat dan dilacak.',
    'Đơn hàng được đặt và theo dõi.',
    '下单并跟踪订单。',
  ],
  Transfer: ['Transfer', 'Điều chuyển', '调拨'],
  'Materials move to the place that needs them.': [
    'Bahan dipindahkan ke tempat yang membutuhkan.',
    'Vật tư được chuyển đến nơi cần dùng.',
    '将物资调往需要的地点。',
  ],
  Use: ['Pemakaian', 'Sử dụng', '使用'],
  'Quantities used go into the cost reports.': [
    'Jumlah yang dipakai masuk ke laporan biaya.',
    'Số lượng đã dùng được đưa vào báo cáo chi phí.',
    '使用量计入成本报表。',
  ],
  'For managers, staff and patients': [
    'Untuk manajer, petugas, dan pasien',
    'Cho quản lý, nhân viên và bệnh nhân',
    '服务管理者、员工和患者',
  ],
  'Three parts of daily work outside the test itself.': [
    'Tiga bagian pekerjaan harian di luar tes itu sendiri.',
    'Ba phần công việc hằng ngày ngoài bản thân xét nghiệm.',
    '检验之外的三类日常工作。',
  ],
  Stock: ['Stok', 'Tồn kho', '库存'],
  'Quantity, unit, storage location and availability of every item.': [
    'Jumlah, satuan, lokasi penyimpanan, dan ketersediaan setiap barang.',
    'Số lượng, đơn vị, vị trí lưu trữ và tình trạng sẵn có của từng mặt hàng.',
    '每件物品的数量、单位、存放位置和可用状态。',
  ],
  'Instrument maintenance': ['Pemeliharaan alat', 'Bảo trì thiết bị', '仪器维护'],
  'Plan preventive work and record repairs.': [
    'Jadwalkan pemeliharaan preventif dan catat perbaikan.',
    'Lên kế hoạch bảo trì phòng ngừa và ghi lại việc sửa chữa.',
    '安排预防性维护并记录维修。',
  ],
  'Cost reports': ['Laporan biaya', 'Báo cáo chi phí', '成本报表'],
  'Cost per reportable result and cost of goods (HPP).': [
    'Biaya per hasil pemeriksaan dan harga pokok penjualan (HPP).',
    'Chi phí trên mỗi kết quả và giá vốn (HPP).',
    '单项可报告结果成本和成本价（HPP）。',
  ],
  'Results against targets': ['Capaian terhadap target', 'Kết quả so với mục tiêu', '目标完成情况'],
  'Compare the number of tests with the target for the month.': [
    'Bandingkan jumlah tes dengan target bulan ini.',
    'So sánh số lượng xét nghiệm với mục tiêu trong tháng.',
    '将检验量与当月目标进行比较。',
  ],
  'Branches and areas': ['Cabang dan wilayah', 'Chi nhánh và khu vực', '分支机构与地区'],
  'Compare locations on charts and a map.': [
    'Bandingkan lokasi lewat grafik dan peta.',
    'So sánh các địa điểm trên biểu đồ và bản đồ.',
    '通过图表和地图比较各地点。',
  ],
  'Custom reports': ['Laporan khusus', 'Báo cáo tùy chỉnh', '自定义报表'],
  'Filter by test, department or branch, then export the report.': [
    'Saring berdasarkan tes, departemen, atau cabang, lalu ekspor laporannya.',
    'Lọc theo xét nghiệm, khoa hoặc chi nhánh, rồi xuất báo cáo.',
    '按检验项目、科室或分支机构筛选，然后导出报表。',
  ],
  'Self-service kiosk': ['Kios mandiri', 'Ki-ốt tự phục vụ', '自助机'],
  'Patients register, check in and print a queue ticket themselves.': [
    'Pasien mendaftar, check-in, dan mencetak tiket antrean sendiri.',
    'Bệnh nhân tự đăng ký, làm thủ tục và in số thứ tự.',
    '患者自行登记、签到并打印排队号。',
  ],
  'Queue screens': ['Layar antrean', 'Màn hình xếp hàng', '排队显示屏'],
  'Patients see their place in the queue and whether their test is finished.': [
    'Pasien melihat posisi antreannya dan apakah tesnya sudah selesai.',
    'Bệnh nhân xem vị trí trong hàng chờ và xét nghiệm đã xong hay chưa.',
    '患者可查看排队位置以及检验是否完成。',
  ],
  'Queue dashboard': ['Dashboard antrean', 'Bảng điều khiển hàng chờ', '排队仪表板'],
  'Staff see what is waiting, from check-in to result verification.': [
    'Petugas melihat apa yang menunggu, dari check-in hingga verifikasi hasil.',
    'Nhân viên thấy việc gì đang chờ, từ lúc làm thủ tục đến khi xác minh kết quả.',
    '工作人员可查看从签到到结果核实的待办情况。',
  ],
  'What is CPRR?': ['Apa itu CPRR?', 'CPRR là gì?', '什么是 CPRR？'],
  'Cost per reportable result: the cost of the reagents and materials used to produce one result that goes to a patient.':
    [
      'Cost per reportable result: biaya reagen dan bahan yang dipakai untuk menghasilkan satu hasil yang diberikan kepada pasien.',
      'Cost per reportable result: chi phí hóa chất và vật tư để tạo ra một kết quả trả cho bệnh nhân.',
      '即单项可报告结果成本：为患者出具一项结果所消耗的试剂和材料成本。',
    ],
  'Can we compare branches?': [
    'Bisakah kami membandingkan cabang?',
    'Chúng tôi có thể so sánh các chi nhánh không?',
    '可以比较各分支机构吗？',
  ],
  'Yes. Dashboards show test volumes, turnaround times and instrument use by branch and department.': [
    'Bisa. Dashboard menampilkan jumlah tes, waktu penyelesaian, dan penggunaan alat per cabang dan departemen.',
    'Có. Bảng điều khiển hiển thị số lượng xét nghiệm, thời gian trả kết quả và mức sử dụng thiết bị theo chi nhánh và khoa.',
    '可以。仪表板按分支机构和科室显示检验量、周转时间和仪器使用情况。',
  ],
  'Can new patients register at the kiosk?': [
    'Bisakah pasien baru mendaftar di kios?',
    'Bệnh nhân mới có thể đăng ký tại ki-ốt không?',
    '新患者可以在自助机上登记吗？',
  ],
  'Yes. They can register, check in, print a ticket and follow the queue.': [
    'Bisa. Mereka dapat mendaftar, check-in, mencetak tiket, dan memantau antrean.',
    'Có. Họ có thể đăng ký, làm thủ tục, in số và theo dõi hàng chờ.',
    '可以。患者可以登记、签到、打印排队号并查看排队进度。',
  ],
  'Want to see lab operations in MedQLab?': [
    'Ingin melihat operasional lab di MedQLab?',
    'Bạn muốn xem phần vận hành phòng xét nghiệm trong MedQLab?',
    '想了解 MedQLab 的实验室运营功能？',
  ],
  'The laboratory information system these parts belong to.': [
    'Sistem informasi laboratorium tempat semua bagian ini berada.',
    'Hệ thống thông tin phòng xét nghiệm bao gồm các phần này.',
    '以上功能所属的实验室信息系统。',
  ],
  'For hospital leaders': ['Untuk pimpinan rumah sakit', 'Cho lãnh đạo bệnh viện', '面向医院管理者'],
  'What MedQLab changes for the people who run the hospital.': [
    'Yang berubah dengan MedQLab bagi pengelola rumah sakit.',
    'MedQLab thay đổi điều gì cho những người điều hành bệnh viện.',
    'MedQLab 为医院管理者带来的改变。',
  ],
  'See the overview': ['Lihat ringkasannya', 'Xem tổng quan', '查看概览'],
};
