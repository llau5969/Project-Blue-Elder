export type Lang = 'zh-Hant' | 'zh-Hans' | 'en' | 'es';
type T3 = Record<Lang, string>;
type L3 = Record<Lang, string[]>;

export const AGING_CONNECT = '2122446469';
export function formatPhone(p: string) {
  return `(${p.slice(0, 3)}) ${p.slice(3, 6)}-${p.slice(6)}`;
}

export type CategoryId = 'transport' | 'meals' | 'bilingual';

export interface Resource {
  id: string;
  category: CategoryId;
  icon: string;
  name: T3;
  provider: T3;
  summary: T3;
  description: T3;
  eligibility: L3;
  howTo: L3;
  url: string;
  phone?: string;
  phoneLabel?: T3;
  address?: string;
  extraLinks?: { label: T3; url: string }[];
}

export const categories: { id: CategoryId; icon: string; title: T3; sub: T3 }[] = [
  {
    id: 'transport',
    icon: 'bus',
    title: { 'zh-Hant': '買菜接送與交通', 'zh-Hans': '买菜接送与交通', en: 'Grocery Trips & Transportation', es: 'Compras y transporte' },
    sub: { 'zh-Hant': '紐約市老人局交通服務', 'zh-Hans': '纽约市老人局交通服务', en: 'NYC Aging transportation services', es: 'Servicios de transporte de NYC Aging' },
  },
  {
    id: 'meals',
    icon: 'food-variant',
    title: { 'zh-Hant': '送餐到府', 'zh-Hans': '送餐到家', en: 'Home Meal Delivery', es: 'Comidas a domicilio' },
    sub: { 'zh-Hant': 'Citymeals 送餐及義工', 'zh-Hans': 'Citymeals 送餐及义工', en: 'Citymeals meals & volunteers', es: 'Comidas y voluntariado de Citymeals' },
  },
  {
    id: 'bilingual',
    icon: 'translate',
    title: { 'zh-Hant': '雙語食物援助', 'zh-Hans': '双语食物援助', en: 'Bilingual Food Assistance', es: 'Ayuda alimentaria bilingüe' },
    sub: { 'zh-Hant': '華策會長者中心與 SNAP 糧食券', 'zh-Hans': '华策会长者中心与 SNAP 粮食券', en: 'CPC Open Door & SNAP benefits', es: 'CPC Open Door y beneficios SNAP' },
  },
];

export const resources: Resource[] = [
  {
    id: 'nyc-aging-transport',
    category: 'transport',
    icon: 'bus',
    name: { 'zh-Hant': '長者交通服務', 'zh-Hans': '长者交通服务', en: 'Transportation for Older Adults', es: 'Transporte para personas mayores' },
    provider: { 'zh-Hant': '紐約市老人局 NYC Aging', 'zh-Hans': '纽约市老人局 NYC Aging', en: 'NYC Department for the Aging', es: 'Departamento para las Personas Mayores de NYC' },
    summary: {
      'zh-Hant': '前往看醫生、長者中心及超市集體購物',
      'zh-Hans': '前往看医生、长者中心及超市集体购物',
      en: 'Rides to appointments, centers and group supermarket trips',
      es: 'Viajes a citas, centros y compras en grupo en el supermercado',
    },
    description: {
      'zh-Hant': '紐約市老人局透過社區服務機構提供交通服務，包括前往醫療預約、長者中心，以及超市集體購物行程。本程式不能直接預約車程，請致電 Aging Connect 或聯絡當地服務機構安排。',
      'zh-Hans': '纽约市老人局通过社区服务机构提供交通服务，包括前往医疗预约、长者中心，以及超市集体购物行程。本程序不能直接预约车程，请致电 Aging Connect 或联络当地服务机构安排。',
      en: 'NYC Aging funds transportation through local provider agencies, including trips to medical appointments, older adult centers, and group supermarket shopping trips. This app cannot book rides. Call Aging Connect or a local provider to arrange service.',
      es: 'NYC Aging financia transporte a través de organizaciones locales, incluidos viajes a citas médicas, centros para personas mayores y compras en grupo en supermercados. Esta aplicación no permite reservar viajes. Llame a Aging Connect o a un proveedor local para coordinar el servicio.',
    },
    eligibility: {
      'zh-Hant': ['60 歲或以上', '沒有交通工具，或無法使用公共交通', '超市集體購物行程最少需五人'],
      'zh-Hans': ['60 岁或以上', '没有交通工具，或无法使用公共交通', '超市集体购物行程最少需五人'],
      en: ['Age 60 or older', 'No access to transportation, or unable to use public transit', 'Group supermarket trips need at least five people'],
      es: ['Tener 60 años o más', 'No tener acceso a transporte o no poder usar el transporte público', 'Los viajes en grupo al supermercado requieren al menos cinco personas'],
    },
    howTo: {
      'zh-Hant': ['致電 Aging Connect 查詢附近的服務機構', '說明您需要的行程，例如每週買菜', '由服務機構確認資格及安排時間'],
      'zh-Hans': ['致电 Aging Connect 查询附近的服务机构', '说明您需要的行程，例如每周买菜', '由服务机构确认资格及安排时间'],
      en: ['Call Aging Connect to find a nearby provider', 'Describe the trips you need, such as weekly groceries', 'The provider confirms eligibility and schedules service'],
      es: ['Llame a Aging Connect para encontrar un proveedor cercano', 'Explique qué viajes necesita, por ejemplo, para comprar alimentos cada semana', 'El proveedor confirma los requisitos y programa el servicio'],
    },
    url: 'https://www.nyc.gov/site/dfta/services/transportation.page',
    phone: AGING_CONNECT,
    phoneLabel: { 'zh-Hant': 'Aging Connect 熱線', 'zh-Hans': 'Aging Connect 热线', en: 'Aging Connect', es: 'Aging Connect' },
  },
  {
    id: 'citymeals',
    category: 'meals',
    icon: 'food-variant',
    name: { 'zh-Hant': 'Citymeals 送餐服務', 'zh-Hans': 'Citymeals 送餐服务', en: 'Citymeals Meal Delivery', es: 'Entrega de comidas de Citymeals' },
    provider: { 'zh-Hant': 'Citymeals on Wheels', 'zh-Hans': 'Citymeals on Wheels', en: 'Citymeals on Wheels', es: 'Citymeals on Wheels' },
    summary: {
      'zh-Hant': '為無法自行煮食的長者送上已煮好的餐食',
      'zh-Hans': '为无法自行煮食的长者送上已煮好的餐食',
      en: 'Prepared meals delivered to older adults who cannot cook',
      es: 'Comidas preparadas para personas mayores que no pueden cocinar',
    },
    description: {
      'zh-Hant': 'Citymeals 主要提供已煮好的餐食送到家中，並不是即時的雜貨外送服務。申請頁面會協助您聯絡當地的個案管理機構，由該機構評估及安排。',
      'zh-Hans': 'Citymeals 主要提供已煮好的餐食送到家中，并不是即时的杂货外送服务。申请页面会协助您联络当地的个案管理机构，由该机构评估及安排。',
      en: 'Citymeals primarily delivers prepared meals to the home. It is not an on-demand grocery delivery service. The Get Meals page connects you with a local case management agency, which assesses and arranges service.',
      es: 'Citymeals entrega principalmente comidas preparadas a domicilio. No es un servicio de entrega de compras a pedido. La página Get Meals le ayuda a contactar una agencia local de gestión de casos, que evalúa y coordina el servicio.',
    },
    eligibility: {
      'zh-Hant': ['60 歲或以上', '無法自行準備餐食，也沒有人代為準備', '日常生活需要協助', '在服務支援下可以安全地在家居住'],
      'zh-Hans': ['60 岁或以上', '无法自行准备餐食，也没有人代为准备', '日常生活需要协助', '在服务支持下可以安全地在家居住'],
      en: ['Age 60 or older', 'Unable to prepare meals, with no one to do so', 'Needs assistance with daily living', 'Able to live safely at home with services'],
      es: ['Tener 60 años o más', 'No poder preparar comidas ni tener a alguien que las prepare', 'Necesitar ayuda con la vida diaria', 'Poder vivir de forma segura en casa con servicios de apoyo'],
    },
    howTo: {
      'zh-Hant': ['打開 Citymeals 申請頁面', '聯絡頁面上列出的當地個案管理機構', '如需一般協助，可致電 Aging Connect'],
      'zh-Hans': ['打开 Citymeals 申请页面', '联络页面上列出的当地个案管理机构', '如需一般协助，可致电 Aging Connect'],
      en: ['Open the Citymeals Get Meals page', 'Contact the local case management agency it lists', 'For general help, call Aging Connect'],
      es: ['Abra la página Get Meals de Citymeals', 'Contacte a la agencia local de gestión de casos que aparece allí', 'Para ayuda general, llame a Aging Connect'],
    },
    url: 'https://www.citymeals.org/get-meals',
    phone: AGING_CONNECT,
    phoneLabel: { 'zh-Hant': 'Aging Connect 一般協助', 'zh-Hans': 'Aging Connect 一般协助', en: 'Aging Connect (general help)', es: 'Aging Connect (ayuda general)' },
    extraLinks: [
      {
        label: { 'zh-Hant': '想幫忙？Citymeals 義工機會', 'zh-Hans': '想帮忙？Citymeals 义工机会', en: 'Want to help? Citymeals volunteering', es: '¿Quiere ayudar? Voluntariado en Citymeals' },
        url: 'https://www.citymeals.org/volunteer',
      },
    ],
  },
  {
    id: 'cpc-open-door',
    category: 'bilingual',
    icon: 'home-heart',
    name: { 'zh-Hant': '華策會 Open Door 長者中心', 'zh-Hans': '华策会 Open Door 长者中心', en: 'CPC Open Door Older Adult Center', es: 'Centro para personas mayores CPC Open Door' },
    provider: { 'zh-Hant': '華人策劃協會 CPC', 'zh-Hans': '华人策划协会 CPC', en: 'Chinese-American Planning Council', es: 'Chinese-American Planning Council' },
    summary: {
      'zh-Hant': '營養餐食、翻譯傳譯及福利申請支援',
      'zh-Hans': '营养餐食、翻译传译及福利申请支持',
      en: 'Nutrition and meals, interpretation, and benefits support',
      es: 'Nutrición y comidas, interpretación y ayuda con beneficios',
    },
    description: {
      'zh-Hant': '位於華埠的長者中心，提供營養及餐食計劃、翻譯及傳譯協助，以及福利申請支援。服務內容及時間請直接向中心確認。',
      'zh-Hans': '位于华埠的长者中心，提供营养及餐食计划、翻译及传译协助，以及福利申请支持。服务内容及时间请直接向中心确认。',
      en: 'An older adult center in Chinatown offering nutrition and meal programs, translation and interpretation help, and benefits support. Confirm current services and hours directly with the center.',
      es: 'Un centro para personas mayores en Chinatown con programas de nutrición y comidas, ayuda de traducción e interpretación y apoyo para solicitar beneficios. Confirme los servicios y horarios actuales directamente con el centro.',
    },
    eligibility: {
      'zh-Hant': ['60 歲或以上', '詳細資格以中心確認為準'],
      'zh-Hans': ['60 岁或以上', '详细资格以中心确认为准'],
      en: ['Age 60 or older', 'Center confirms detailed eligibility'],
      es: ['Tener 60 años o más', 'El centro confirma los requisitos específicos'],
    },
    howTo: {
      'zh-Hant': ['致電中心查詢', '或親臨 168 Grand Street', '帶同身份證明文件會較方便'],
      'zh-Hans': ['致电中心查询', '或亲临 168 Grand Street', '带同身份证明文件会较方便'],
      en: ['Call the center', 'Or visit 168 Grand Street in person', 'Bringing ID may help'],
      es: ['Llame al centro', 'O visite el centro en 168 Grand Street', 'Puede ser útil llevar una identificación'],
    },
    url: 'https://www.cpc-nyc.org/programs/family-support/open-door-older-adult-center',
    phone: '2124319026',
    phoneLabel: { 'zh-Hant': 'Open Door 中心電話', 'zh-Hans': 'Open Door 中心电话', en: 'Open Door Center', es: 'Centro Open Door' },
    address: '168 Grand Street, New York, NY 10013',
  },
  {
    id: 'snap',
    category: 'bilingual',
    icon: 'card-account-details-outline',
    name: { 'zh-Hant': 'SNAP 糧食券', 'zh-Hans': 'SNAP 粮食券', en: 'SNAP Food Benefits', es: 'Beneficios de alimentos SNAP' },
    provider: { 'zh-Hant': 'ACCESS NYC・人力資源管理局 HRA', 'zh-Hans': 'ACCESS NYC・人力资源管理局 HRA', en: 'ACCESS NYC / HRA', es: 'ACCESS NYC / HRA' },
    summary: {
      'zh-Hant': '每月購買食物的電子福利金',
      'zh-Hans': '每月购买食物的电子福利金',
      en: 'Monthly electronic benefits for buying food',
      es: 'Beneficios electrónicos mensuales para comprar alimentos',
    },
    description: {
      'zh-Hant': 'SNAP 提供電子福利卡，用於在商店購買食物。資格根據家庭收入及人數等條件，由人力資源管理局 (HRA) 決定，並不保證一定獲批。',
      'zh-Hans': 'SNAP 提供电子福利卡，用于在商店购买食物。资格根据家庭收入及人数等条件，由人力资源管理局 (HRA) 决定，并不保证一定获批。',
      en: 'SNAP provides an electronic benefits card to buy food at stores. Eligibility depends on household income, size, and other factors, and is decided by HRA. Approval is not guaranteed.',
      es: 'SNAP ofrece una tarjeta de beneficios electrónicos para comprar alimentos en tiendas. Los requisitos dependen de los ingresos, el número de personas del hogar y otros factores. HRA decide si cumple los requisitos; la aprobación no está garantizada.',
    },
    eligibility: {
      'zh-Hant': ['根據家庭收入及人數', '最終資格由 HRA 決定'],
      'zh-Hans': ['根据家庭收入及人数', '最终资格由 HRA 决定'],
      en: ['Based on household income and size', 'Final eligibility decided by HRA'],
      es: ['Depende de los ingresos y el número de personas del hogar', 'HRA toma la decisión final'],
    },
    howTo: {
      'zh-Hant': ['在 ACCESS NYC 查看資格及申請方法', '致電 HRA 資訊熱線查詢', '可請 CPC 等社區中心協助申請'],
      'zh-Hans': ['在 ACCESS NYC 查看资格及申请方法', '致电 HRA 信息热线查询', '可请 CPC 等社区中心协助申请'],
      en: ['Check eligibility and how to apply on ACCESS NYC', 'Call the HRA info line', 'Community centers such as CPC may help you apply'],
      es: ['Consulte los requisitos y cómo solicitar en ACCESS NYC', 'Llame a la línea de información de HRA', 'Los centros comunitarios como CPC pueden ayudarle con la solicitud'],
    },
    url: 'https://access.nyc.gov/programs/supplemental-nutrition-assistance-program-snap/',
    phone: '7185571399',
    phoneLabel: { 'zh-Hant': 'HRA 資訊熱線', 'zh-Hans': 'HRA 信息热线', en: 'HRA Info Line', es: 'Información de HRA' },
    extraLinks: [
      {
        label: { 'zh-Hant': '尋找附近食物銀行', 'zh-Hans': '寻找附近食物银行', en: 'Find a nearby food pantry', es: 'Buscar una despensa de alimentos cercana' },
        url: 'https://finder.nyc.gov/foodhelp/',
      },
    ],
  },
];

const strings = {
  greeting: { 'zh-Hant': '您好，鄰居', 'zh-Hans': '您好，邻居', en: 'Hello, neighbor', es: 'Hola, vecino' },
  tagline: {
    'zh-Hant': '買菜、送餐、食物援助，一步一步幫您找到。',
    'zh-Hans': '买菜、送餐、食物援助，一步一步帮您找到。',
    en: 'Groceries, meals and food help, one clear step at a time.',
    es: 'Compras, comidas y ayuda alimentaria, paso a paso.',
  },
  chooseService: { 'zh-Hant': '請選擇服務', 'zh-Hans': '请选择服务', en: 'Choose a service', es: 'Elija un servicio' },
  saved: { 'zh-Hant': '已收藏', 'zh-Hans': '已收藏', en: 'Saved', es: 'Guardados' },
  help: { 'zh-Hant': '幫助與設定', 'zh-Hans': '帮助与设置', en: 'Help & Settings', es: 'Ayuda y ajustes' },
  callAging: { 'zh-Hant': '不確定？致電 Aging Connect', 'zh-Hans': '不确定？致电 Aging Connect', en: 'Not sure? Call Aging Connect', es: '¿Tiene dudas? Llame a Aging Connect' },
  viewDetails: { 'zh-Hant': '查看詳情', 'zh-Hans': '查看详情', en: 'View details', es: 'Ver detalles' },
  about: { 'zh-Hant': '服務簡介', 'zh-Hans': '服务简介', en: 'About', es: 'Acerca del servicio' },
  eligibility: { 'zh-Hant': '誰可以申請', 'zh-Hans': '谁可以申请', en: 'Who can apply', es: 'Quién puede solicitar' },
  howTo: { 'zh-Hant': '如何開始', 'zh-Hans': '如何开始', en: 'How to start', es: 'Cómo empezar' },
  openSite: { 'zh-Hant': '打開官方網站', 'zh-Hans': '打开官方网站', en: 'Open official website', es: 'Abrir sitio web oficial' },
  call: { 'zh-Hant': '撥打', 'zh-Hans': '拨打', en: 'Call', es: 'Llamar' },
  map: { 'zh-Hant': '在地圖查看地址', 'zh-Hans': '在地图查看地址', en: 'Open address in maps', es: 'Ver dirección en el mapa' },
  save: { 'zh-Hant': '收藏', 'zh-Hans': '收藏', en: 'Save', es: 'Guardar' },
  unsave: { 'zh-Hant': '取消收藏', 'zh-Hans': '取消收藏', en: 'Remove from saved', es: 'Quitar de guardados' },
  related: { 'zh-Hant': '相關連結', 'zh-Hans': '相关链接', en: 'Related links', es: 'Enlaces relacionados' },
  englishSite: {
    'zh-Hant': '官方網站可能只有英文。',
    'zh-Hans': '官方网站可能只有英文。',
    en: 'Official websites may be in English only.',
    es: 'Los sitios web oficiales pueden estar solo en inglés.',
  },
  confirmNote: {
    'zh-Hant': '服務及資格以服務機構確認為準。',
    'zh-Hans': '服务及资格以服务机构确认为准。',
    en: 'Availability and eligibility are confirmed by the provider.',
    es: 'El proveedor confirma la disponibilidad y los requisitos.',
  },
  savedEmptyTitle: { 'zh-Hant': '還沒有收藏', 'zh-Hans': '还没有收藏', en: 'Nothing saved yet', es: 'Aún no hay guardados' },
  savedEmptyBody: {
    'zh-Hant': '在服務頁面按「收藏」，常用資源就會在這裡。',
    'zh-Hans': '在服务页面按“收藏”，常用资源就会在这里。',
    en: 'Tap Save on any service page to keep it here.',
    es: 'Toque Guardar en la página de un servicio para tenerlo aquí.',
  },
  backHome: { 'zh-Hant': '回到首頁', 'zh-Hans': '回到首页', en: 'Back to home', es: 'Volver al inicio' },
  language: { 'zh-Hant': '語言', 'zh-Hans': '语言', en: 'Language', es: 'Idioma' },
  textSize: { 'zh-Hant': '文字大小', 'zh-Hans': '文字大小', en: 'Text size', es: 'Tamaño del texto' },
  standard: { 'zh-Hant': '標準', 'zh-Hans': '标准', en: 'Standard', es: 'Normal' },
  larger: { 'zh-Hant': '加大', 'zh-Hans': '加大', en: 'Larger', es: 'Más grande' },
  needHelp: { 'zh-Hant': '需要人幫忙？', 'zh-Hans': '需要人帮忙？', en: 'Need a person to help?', es: '¿Necesita ayuda de una persona?' },
  agingBody: {
    'zh-Hant': 'Aging Connect 是紐約市老人局的長者服務熱線，可轉介交通、送餐等服務。',
    'zh-Hans': 'Aging Connect 是纽约市老人局的长者服务热线，可转介交通、送餐等服务。',
    en: 'Aging Connect is the NYC Aging helpline. It can refer you to transportation, meals and more.',
    es: 'Aging Connect es la línea de ayuda de NYC Aging. Puede orientarle sobre transporte, comidas y otros servicios.',
  },
  emergency: {
    'zh-Hant': '緊急情況請撥打 911。',
    'zh-Hans': '紧急情况请拨打 911。',
    en: 'In an emergency, call 911.',
    es: 'En una emergencia, llame al 911.',
  },
  disclaimerTitle: { 'zh-Hant': '關於藍鄰', 'zh-Hans': '关于蓝邻', en: 'About Blue Neighbor', es: 'Acerca de Blue Neighbor' },
  disclaimer: {
    'zh-Hant': '藍鄰是獨立的資源指南，與所列機構或政府部門並無關聯。服務是否提供及申請資格均由服務機構確認。外部網站可能只有英文。本程式不提供預約或申請功能。',
    'zh-Hans': '蓝邻是独立的资源指南，与所列机构或政府部门并无关联。服务是否提供及申请资格均由服务机构确认。外部网站可能只有英文。本程序不提供预约或申请功能。',
    en: 'Blue Neighbor is an independent resource guide, not affiliated with any listed organization or agency. Service availability and eligibility are confirmed by each provider. External sites may be in English. This app does not book or submit applications.',
    es: 'Blue Neighbor es una guía independiente de recursos y no está afiliada a ninguna de las organizaciones o agencias mencionadas. Cada proveedor confirma la disponibilidad y los requisitos. Los sitios externos pueden estar en inglés. Esta aplicación no realiza reservas ni envía solicitudes.',
  },
  linkError: { 'zh-Hant': '無法打開連結', 'zh-Hans': '无法打开链接', en: 'Could not open link', es: 'No se pudo abrir el enlace' },
  linkErrorBody: {
    'zh-Hant': '請稍後再試，或使用以下資料：',
    'zh-Hans': '请稍后再试，或使用以下资料：',
    en: 'Please try again later, or use this:',
    es: 'Inténtelo de nuevo más tarde o use esta información:',
  },
  ok: { 'zh-Hant': '好的', 'zh-Hans': '好的', en: 'OK', es: 'Aceptar' },
  brand: { 'zh-Hant': '藍鄰', 'zh-Hans': '蓝邻', en: 'Blue Neighbor', es: 'Blue Neighbor' },
  notFound: { 'zh-Hant': '找不到此服務', 'zh-Hans': '找不到此服务', en: 'Service not found', es: 'Servicio no encontrado' },
  services: { 'zh-Hant': '項服務', 'zh-Hans': '项服务', en: 'services', es: 'servicios' },
} satisfies Record<string, T3>;

export type StringKey = keyof typeof strings;
export function tr(key: StringKey, lang: Lang) {
  return strings[key][lang];
}
export const langLabels: Record<Lang, string> = { 'zh-Hant': '繁體中文', 'zh-Hans': '简体中文', en: 'English', es: 'Español' };
export const languages: Lang[] = ['zh-Hant', 'zh-Hans', 'en', 'es'];
