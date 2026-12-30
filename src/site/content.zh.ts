import type { SiteContent } from './content';

export const zh: SiteContent = {
  path: '/zh',
  meta: {
    title: 'MedQAps：实验室、医院及定制软件',
    description: 'MedQAps 为实验室和医院开发 MedQLab 及 MedQ 系列产品，并提供网页和移动软件定制开发。',
  },
  ui: {
    skip: '跳到内容',
    menu: '菜单',
    mainNav: '主导航',
    whatsapp: 'WhatsApp 咨询',
    askProduct: '咨询',
    visit: '访问',
    switchTo: 'Read in English',
    rights: '版权所有。',
  },
  whatsappMessage: '您好 MedQAps，我想进一步了解贵公司的产品和服务。',
  productMessage: (product) => `您好 MedQAps，我想进一步了解${/^[a-z]/i.test(product) ? ' ' : ''}${product}。`,
  nav: [
    { text: '产品', href: '#products' },
    { text: '客户', href: '#clients' },
    { text: '服务', href: '#services' },
    { text: '关于', href: '#about' },
    { text: '联系', href: '#contact' },
  ],
  hero: {
    title: '为实验室和医院打造的软件',
    text: '我们开发 MedQLab、MedQLink 和 MedQBlood，并提供网页和移动应用定制开发。',
    products: '查看产品',
    imageAlt: 'MedQLab 在笔记本电脑和手机上显示患者检验结果',
  },
  stats: {
    caption: 'MedQLab 使用情况',
    items: [
      { value: '90+', label: '客户' },
      { value: '20+', label: '城市' },
      { value: '700+', label: '仪器' },
      { value: '500万+', label: '患者' },
    ],
  },
  medqlab: {
    title: '面向医院和临床实验室的实验室信息系统',
    text: 'MedQLab 全程跟踪样本，从开单到结果审核。工作人员只需处理一个列表，仪器自动传入数据，医生在手机上查看结果。',
    imageAlt: '在带键盘的平板电脑上打开的 MedQLab 工作列表',
    visit: '访问 medqlab.id',
    brochure: '打开 MedQLab 宣传册',
    groups: [
      {
        title: '检验台工作',
        items: [
          { name: '工作列表', text: '从样本检测到结果，集中在一个列表中，并提供 Fast Mode 加快录入。' },
          { name: '质量控制', text: '基于 Westgard 规则和六西格玛的室内质控，在结果发布前核查。' },
          { name: '标本跟踪', text: '从识别到确认，跟踪每一份标本。' },
        ],
      },
      {
        title: '专科检验',
        items: [
          { name: '微生物', text: '电子工作单，用于记录观察、追加检验、标签、报告和审核。' },
          { name: '解剖病理', text: '详细的患者报告，并为管理者提供统计数据和周转时间。' },
          {
            name: '血库',
            text: '为医院输血科（UTDRS）和医院血库（BDRS）管理献血者、库存、输血申请和配血。',
          },
        ],
      },
      {
        title: '全院协同',
        items: [
          { name: '收费', text: '支持现金、银行卡、保险、QRIS、电子钱包和先用后付。' },
          {
            name: 'LOINC 与 SATUSEHAT',
            text: '检验项目名称映射到 LOINC，以便将结果发送到印尼卫生部的 SATUSEHAT 平台。',
          },
          { name: '访问控制', text: '使用 ID 和密码登录，并按角色和部门设置权限。' },
        ],
      },
    ],
    mobile: {
      title: '不在实验室也能查看结果',
      text: 'MedQLab 有自己的移动应用，无需为了查看结果而回到工作站。',
      roles: [
        { name: '医生', text: '查看检验结果、危急值提醒和累积报告。' },
        { name: '检验人员', text: '在手机上跟进实验室工作和质量控制。' },
        { name: '患者', text: '查看自己的结果并提交新的检验申请。' },
      ],
      imageAlt: '两部手机显示 MedQLab 患者列表和累积结果图表',
    },
  },
  family: {
    title: 'MedQ 系列其他产品',
    text: '同一团队开发的其他产品，用于仪器数据和血库。',
    items: [
      {
        logo: 'medqlink',
        name: 'MedQLink',
        text: '将仪器数据传入实验室系统，服务器出现问题时仍可继续运行。包含仪表板、提醒和远程访问。',
      },
      {
        logo: 'medqblood',
        name: 'MedQBlood',
        text: '面向医院输血科和血库的软件：献血者、库存、输血申请和配血。',
      },
    ],
  },
  clients: {
    title: '从亚齐到苏拉威西的实验室都在使用',
    text: '公立医院、大学附属医院和私立实验室都在使用 MedQLab，其中包括马来西亚的机构。',
    mapAlt: 'MedQLab 实验室分布图，覆盖苏门答腊、爪哇、加里曼丹、苏拉威西和马来西亚',
  },
  services: {
    title: '需要定制软件？',
    text: '无论是一个想法、一套内部流程，还是正在开发的产品，都可以交给我们。我们负责设计、开发，并与您现有的系统对接。',
    items: [
      { name: '网页开发', text: '根据您的品牌和工作方式规划的网页应用。' },
      { name: 'Android 开发', text: '满足您特定业务需求的 Android 应用。' },
      { name: 'iOS 开发', text: '适用于 iPhone 和 iPad 的应用。' },
      { name: '网页设计', text: '清晰展示您业务的网站。' },
      { name: 'IT 咨询', text: '针对您所面临 IT 问题的实用建议。' },
      { name: '硬件开发', text: '为您的项目搭建和开发硬件环境。' },
    ],
  },
  about: {
    title: '关于 MedQAps',
    text: [
      '我们是一家不断成长的软件公司，专注于定制开发和应用集成，涵盖网页平台和移动应用。',
      '我们的客户包括海外公司、印尼私营企业和国有机构。',
    ],
    values: [
      { name: '愿景', text: '成为信息技术开发领域的领先者。' },
      { name: '使命', text: '打造创新、有创意、有竞争力且高效的信息技术产品和服务。' },
      { name: '理念', text: '掌握新的信息技术，并加以善用。' },
    ],
  },
  contact: {
    title: '告诉我们您的需求',
    text: '预约 MedQLab 产品介绍，或说明您计划中的项目。',
    email: '邮箱',
    address: '办公室',
    map: '在 Google 地图中打开',
    hours: '办公时间',
    hoursValue: '周一至周五，08:00 至 17:00（雅加达时间）',
  },
};
