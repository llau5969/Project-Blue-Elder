export type Lang = 'zh-Hant' | 'zh-Hans' | 'en' | 'es' | 'fr' | 'it';
type T3 = Record<Lang, string>;
type L3 = Record<Lang, string[]>;

export const AGING_CONNECT = '2122446469';
export const HH_APPOINTMENTS = '18446924692';
export const HH_APPOINTMENTS_DISPLAY = '1-844-692-4692';
export const FOOD_FINDER_URL = 'https://finder.nyc.gov/foodhelp/';
export const HH_GET_CARE_URL = 'https://www.nychealthandhospitals.org/get-care/';
export const EXPRESSCARE_URL = 'https://www.expresscare.nyc/';

export function formatPhone(p: string) {
  return `(${p.slice(0, 3)}) ${p.slice(3, 6)}-${p.slice(6)}`;
}

export type TextSize = 'smaller' | 'standard' | 'large' | 'xlarge' | 'largest';
export const textSizes: { id: TextSize; scale: number; key: StringKey }[] = [
  { id: 'smaller', scale: 0.85, key: 'sizeSmaller' },
  { id: 'standard', scale: 1, key: 'sizeStandard' },
  { id: 'large', scale: 1.22, key: 'sizeLarge' },
  { id: 'xlarge', scale: 1.45, key: 'sizeXLarge' },
  { id: 'largest', scale: 1.7, key: 'sizeLargest' },
];
export function isTextSize(v: unknown): v is TextSize {
  return textSizes.some((s) => s.id === v);
}
export function scaleFor(s: TextSize) {
  return textSizes.find((x) => x.id === s)?.scale ?? 1;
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
    title: { 'zh-Hant': '買菜接送與交通', 'zh-Hans': '买菜接送与交通', en: 'Grocery Trips & Transportation', es: 'Compras y transporte', fr: 'Courses et transport', it: 'Spesa e trasporti' },
    sub: { 'zh-Hant': '紐約市老人局交通服務', 'zh-Hans': '纽约市老人局交通服务', en: 'NYC Aging transportation services', es: 'Servicios de transporte de NYC Aging', fr: 'Services de transport de NYC Aging', it: 'Servizi di trasporto di NYC Aging' },
  },
  {
    id: 'meals',
    icon: 'food-variant',
    title: { 'zh-Hant': '送餐到府', 'zh-Hans': '送餐到家', en: 'Home Meal Delivery', es: 'Comidas a domicilio', fr: 'Repas livrés à domicile', it: 'Pasti a domicilio' },
    sub: { 'zh-Hant': 'Citymeals 送餐及義工', 'zh-Hans': 'Citymeals 送餐及义工', en: 'Citymeals meals & volunteers', es: 'Comidas y voluntariado de Citymeals', fr: 'Repas et bénévolat Citymeals', it: 'Pasti e volontariato Citymeals' },
  },
  {
    id: 'bilingual',
    icon: 'translate',
    title: { 'zh-Hant': '雙語食物援助', 'zh-Hans': '双语食物援助', en: 'Bilingual Food Assistance', es: 'Ayuda alimentaria bilingüe', fr: 'Aide alimentaire bilingue', it: 'Aiuto alimentare bilingue' },
    sub: { 'zh-Hant': '華策會長者中心與 SNAP 糧食券', 'zh-Hans': '华策会长者中心与 SNAP 粮食券', en: 'CPC Open Door & SNAP benefits', es: 'CPC Open Door y beneficios SNAP', fr: 'CPC Open Door et prestations SNAP', it: 'CPC Open Door e sussidi SNAP' },
  },
];

export const resources: Resource[] = [
  {
    id: 'nyc-aging-transport',
    category: 'transport',
    icon: 'bus',
    name: { 'zh-Hant': '長者交通服務', 'zh-Hans': '长者交通服务', en: 'Transportation for Older Adults', es: 'Transporte para personas mayores', fr: 'Transport pour les personnes âgées', it: 'Trasporto per persone anziane' },
    provider: { 'zh-Hant': '紐約市老人局 NYC Aging', 'zh-Hans': '纽约市老人局 NYC Aging', en: 'NYC Department for the Aging', es: 'Departamento para las Personas Mayores de NYC', fr: 'Département des personnes âgées de NYC (NYC Aging)', it: 'Dipartimento per gli anziani di NYC (NYC Aging)' },
    summary: {
      'zh-Hant': '前往看醫生、長者中心及超市集體購物',
      'zh-Hans': '前往看医生、长者中心及超市集体购物',
      en: 'Rides to appointments, centers and group supermarket trips',
      es: 'Viajes a citas, centros y compras en grupo en el supermercado',
      fr: 'Trajets vers les rendez-vous, les centres et courses en groupe au supermarché',
      it: 'Viaggi per appuntamenti, centri e spesa di gruppo al supermercato',
    },
    description: {
      'zh-Hant': '紐約市老人局透過社區服務機構提供交通服務，包括前往醫療預約、長者中心，以及超市集體購物行程。本程式不能直接預約車程，請致電 Aging Connect 或聯絡當地服務機構安排。',
      'zh-Hans': '纽约市老人局通过社区服务机构提供交通服务，包括前往医疗预约、长者中心，以及超市集体购物行程。本程序不能直接预约车程，请致电 Aging Connect 或联络当地服务机构安排。',
      en: 'NYC Aging funds transportation through local provider agencies, including trips to medical appointments, older adult centers, and group supermarket shopping trips. This app cannot book rides. Call Aging Connect or a local provider to arrange service.',
      es: 'NYC Aging financia transporte a través de organizaciones locales, incluidos viajes a citas médicas, centros para personas mayores y compras en grupo en supermercados. Esta aplicación no permite reservar viajes. Llame a Aging Connect o a un proveedor local para coordinar el servicio.',
      fr: "NYC Aging finance le transport par l'intermédiaire d'organismes locaux, notamment des trajets vers les rendez-vous médicaux, les centres pour personnes âgées et des courses en groupe au supermarché. Cette application ne permet pas de réserver un trajet. Appelez Aging Connect ou un organisme local pour organiser le service.",
      it: "NYC Aging finanzia il trasporto tramite enti locali, inclusi viaggi per appuntamenti medici, centri per anziani e spesa di gruppo al supermercato. Questa app non può prenotare viaggi. Chiami Aging Connect o un ente locale per organizzare il servizio.",
    },
    eligibility: {
      'zh-Hant': ['60 歲或以上', '沒有交通工具，或無法使用公共交通', '超市集體購物行程最少需五人'],
      'zh-Hans': ['60 岁或以上', '没有交通工具，或无法使用公共交通', '超市集体购物行程最少需五人'],
      en: ['Age 60 or older', 'No access to transportation, or unable to use public transit', 'Group supermarket trips need at least five people'],
      es: ['Tener 60 años o más', 'No tener acceso a transporte o no poder usar el transporte público', 'Los viajes en grupo al supermercado requieren al menos cinco personas'],
      fr: ['Avoir 60 ans ou plus', "Ne pas avoir accès à un moyen de transport ou ne pas pouvoir utiliser les transports en commun", 'Les courses en groupe au supermarché nécessitent au moins cinq personnes'],
      it: ['Avere 60 anni o più', 'Non avere accesso a mezzi di trasporto o non poter usare i mezzi pubblici', 'La spesa di gruppo al supermercato richiede almeno cinque persone'],
    },
    howTo: {
      'zh-Hant': ['致電 Aging Connect 查詢附近的服務機構', '說明您需要的行程，例如每週買菜', '由服務機構確認資格及安排時間'],
      'zh-Hans': ['致电 Aging Connect 查询附近的服务机构', '说明您需要的行程，例如每周买菜', '由服务机构确认资格及安排时间'],
      en: ['Call Aging Connect to find a nearby provider', 'Describe the trips you need, such as weekly groceries', 'The provider confirms eligibility and schedules service'],
      es: ['Llame a Aging Connect para encontrar un proveedor cercano', 'Explique qué viajes necesita, por ejemplo, para comprar alimentos cada semana', 'El proveedor confirma los requisitos y programa el servicio'],
      fr: ['Appelez Aging Connect pour trouver un organisme proche', 'Décrivez les trajets dont vous avez besoin, par exemple les courses hebdomadaires', "L'organisme confirme votre admissibilité et planifie le service"],
      it: ['Chiami Aging Connect per trovare un ente vicino', 'Descriva i viaggi di cui ha bisogno, per esempio la spesa settimanale', "L'ente conferma i requisiti e programma il servizio"],
    },
    url: 'https://www.nyc.gov/site/dfta/services/transportation.page',
    phone: AGING_CONNECT,
    phoneLabel: { 'zh-Hant': 'Aging Connect 熱線', 'zh-Hans': 'Aging Connect 热线', en: 'Aging Connect', es: 'Aging Connect', fr: "Ligne d'aide Aging Connect", it: 'Linea di assistenza Aging Connect' },
  },
  {
    id: 'citymeals',
    category: 'meals',
    icon: 'food-variant',
    name: { 'zh-Hant': 'Citymeals 送餐服務', 'zh-Hans': 'Citymeals 送餐服务', en: 'Citymeals Meal Delivery', es: 'Entrega de comidas de Citymeals', fr: 'Livraison de repas Citymeals', it: 'Consegna pasti Citymeals' },
    provider: { 'zh-Hant': 'Citymeals on Wheels', 'zh-Hans': 'Citymeals on Wheels', en: 'Citymeals on Wheels', es: 'Citymeals on Wheels', fr: 'Citymeals on Wheels', it: 'Citymeals on Wheels' },
    summary: {
      'zh-Hant': '為無法自行煮食的長者送上已煮好的餐食',
      'zh-Hans': '为无法自行煮食的长者送上已煮好的餐食',
      en: 'Prepared meals delivered to older adults who cannot cook',
      es: 'Comidas preparadas para personas mayores que no pueden cocinar',
      fr: 'Repas préparés livrés aux personnes âgées qui ne peuvent pas cuisiner',
      it: 'Pasti pronti consegnati alle persone anziane che non possono cucinare',
    },
    description: {
      'zh-Hant': 'Citymeals 主要提供已煮好的餐食送到家中，並不是即時的雜貨外送服務。申請頁面會協助您聯絡當地的個案管理機構，由該機構評估及安排。',
      'zh-Hans': 'Citymeals 主要提供已煮好的餐食送到家中，并不是即时的杂货外送服务。申请页面会协助您联络当地的个案管理机构，由该机构评估及安排。',
      en: 'Citymeals primarily delivers prepared meals to the home. It is not an on-demand grocery delivery service. The Get Meals page connects you with a local case management agency, which assesses and arranges service.',
      es: 'Citymeals entrega principalmente comidas preparadas a domicilio. No es un servicio de entrega de compras a pedido. La página Get Meals le ayuda a contactar una agencia local de gestión de casos, que evalúa y coordina el servicio.',
      fr: "Citymeals livre principalement des repas préparés à domicile. Ce n'est pas un service de livraison d'épicerie à la demande. La page Get Meals vous met en contact avec une agence locale de gestion de cas, qui évalue votre situation et organise le service.",
      it: "Citymeals consegna principalmente pasti pronti a domicilio. Non è un servizio di consegna della spesa su richiesta. La pagina Get Meals la mette in contatto con un'agenzia locale di gestione dei casi, che valuta e organizza il servizio.",
    },
    eligibility: {
      'zh-Hant': ['60 歲或以上', '無法自行準備餐食，也沒有人代為準備', '日常生活需要協助', '在服務支援下可以安全地在家居住'],
      'zh-Hans': ['60 岁或以上', '无法自行准备餐食，也没有人代为准备', '日常生活需要协助', '在服务支持下可以安全地在家居住'],
      en: ['Age 60 or older', 'Unable to prepare meals, with no one to do so', 'Needs assistance with daily living', 'Able to live safely at home with services'],
      es: ['Tener 60 años o más', 'No poder preparar comidas ni tener a alguien que las prepare', 'Necesitar ayuda con la vida diaria', 'Poder vivir de forma segura en casa con servicios de apoyo'],
      fr: ['Avoir 60 ans ou plus', 'Ne pas pouvoir préparer ses repas, sans personne pour le faire', "Avoir besoin d'aide pour la vie quotidienne", 'Pouvoir vivre en sécurité à domicile avec des services'],
      it: ['Avere 60 anni o più', 'Non poter preparare i pasti, senza nessuno che lo faccia', 'Avere bisogno di aiuto nella vita quotidiana', 'Poter vivere in sicurezza a casa con i servizi'],
    },
    howTo: {
      'zh-Hant': ['打開 Citymeals 申請頁面', '聯絡頁面上列出的當地個案管理機構', '如需一般協助，可致電 Aging Connect'],
      'zh-Hans': ['打开 Citymeals 申请页面', '联络页面上列出的当地个案管理机构', '如需一般协助，可致电 Aging Connect'],
      en: ['Open the Citymeals Get Meals page', 'Contact the local case management agency it lists', 'For general help, call Aging Connect'],
      es: ['Abra la página Get Meals de Citymeals', 'Contacte a la agencia local de gestión de casos que aparece allí', 'Para ayuda general, llame a Aging Connect'],
      fr: ['Ouvrez la page Get Meals de Citymeals', "Contactez l'agence locale de gestion de cas indiquée", 'Pour une aide générale, appelez Aging Connect'],
      it: ['Apra la pagina Get Meals di Citymeals', "Contatti l'agenzia locale di gestione dei casi indicata", 'Per un aiuto generale, chiami Aging Connect'],
    },
    url: 'https://www.citymeals.org/get-meals',
    phone: AGING_CONNECT,
    phoneLabel: { 'zh-Hant': 'Aging Connect 一般協助', 'zh-Hans': 'Aging Connect 一般协助', en: 'Aging Connect (general help)', es: 'Aging Connect (ayuda general)', fr: 'Aging Connect (aide générale)', it: 'Aging Connect (aiuto generale)' },
    extraLinks: [
      {
        label: { 'zh-Hant': '想幫忙？Citymeals 義工機會', 'zh-Hans': '想帮忙？Citymeals 义工机会', en: 'Want to help? Citymeals volunteering', es: '¿Quiere ayudar? Voluntariado en Citymeals', fr: 'Envie d’aider ? Bénévolat chez Citymeals', it: 'Vuole aiutare? Volontariato con Citymeals' },
        url: 'https://www.citymeals.org/volunteer',
      },
    ],
  },
  {
    id: 'cpc-open-door',
    category: 'bilingual',
    icon: 'home-heart',
    name: { 'zh-Hant': '華策會 Open Door 長者中心', 'zh-Hans': '华策会 Open Door 长者中心', en: 'CPC Open Door Older Adult Center', es: 'Centro para personas mayores CPC Open Door', fr: 'Centre pour personnes âgées CPC Open Door', it: 'Centro per anziani CPC Open Door' },
    provider: { 'zh-Hant': '華人策劃協會 CPC', 'zh-Hans': '华人策划协会 CPC', en: 'Chinese-American Planning Council', es: 'Chinese-American Planning Council', fr: 'Chinese-American Planning Council', it: 'Chinese-American Planning Council' },
    summary: {
      'zh-Hant': '營養餐食、翻譯傳譯及福利申請支援',
      'zh-Hans': '营养餐食、翻译传译及福利申请支持',
      en: 'Nutrition and meals, interpretation, and benefits support',
      es: 'Nutrición y comidas, interpretación y ayuda con beneficios',
      fr: 'Nutrition et repas, interprétation et aide aux prestations',
      it: 'Nutrizione e pasti, interpretariato e supporto per i sussidi',
    },
    description: {
      'zh-Hant': '位於華埠的長者中心，提供營養及餐食計劃、翻譯及傳譯協助，以及福利申請支援。服務內容及時間請直接向中心確認。',
      'zh-Hans': '位于华埠的长者中心，提供营养及餐食计划、翻译及传译协助，以及福利申请支持。服务内容及时间请直接向中心确认。',
      en: 'An older adult center in Chinatown offering nutrition and meal programs, translation and interpretation help, and benefits support. Confirm current services and hours directly with the center.',
      es: 'Un centro para personas mayores en Chinatown con programas de nutrición y comidas, ayuda de traducción e interpretación y apoyo para solicitar beneficios. Confirme los servicios y horarios actuales directamente con el centro.',
      fr: "Un centre pour personnes âgées à Chinatown proposant des programmes de nutrition et de repas, une aide à la traduction et à l'interprétation, et un soutien pour les prestations. Vérifiez les services et horaires actuels directement auprès du centre.",
      it: 'Un centro per anziani a Chinatown che offre programmi di nutrizione e pasti, aiuto con traduzione e interpretariato e supporto per i sussidi. Verifichi i servizi e gli orari attuali direttamente con il centro.',
    },
    eligibility: {
      'zh-Hant': ['60 歲或以上', '詳細資格以中心確認為準'],
      'zh-Hans': ['60 岁或以上', '详细资格以中心确认为准'],
      en: ['Age 60 or older', 'Center confirms detailed eligibility'],
      es: ['Tener 60 años o más', 'El centro confirma los requisitos específicos'],
      fr: ['Avoir 60 ans ou plus', "Le centre confirme les conditions d'admissibilité détaillées"],
      it: ['Avere 60 anni o più', 'Il centro conferma i requisiti dettagliati'],
    },
    howTo: {
      'zh-Hant': ['致電中心查詢', '或親臨 168 Grand Street', '帶同身份證明文件會較方便'],
      'zh-Hans': ['致电中心查询', '或亲临 168 Grand Street', '带同身份证明文件会较方便'],
      en: ['Call the center', 'Or visit 168 Grand Street in person', 'Bringing ID may help'],
      es: ['Llame al centro', 'O visite el centro en 168 Grand Street', 'Puede ser útil llevar una identificación'],
      fr: ['Appelez le centre', 'Ou rendez-vous au 168 Grand Street', "Apporter une pièce d'identité peut être utile"],
      it: ['Chiami il centro', 'Oppure vada di persona al 168 Grand Street', 'Può essere utile portare un documento di identità'],
    },
    url: 'https://www.cpc-nyc.org/programs/family-support/open-door-older-adult-center',
    phone: '2124319026',
    phoneLabel: { 'zh-Hant': 'Open Door 中心電話', 'zh-Hans': 'Open Door 中心电话', en: 'Open Door Center', es: 'Centro Open Door', fr: 'Centre Open Door', it: 'Centro Open Door' },
    address: '168 Grand Street, New York, NY 10013',
  },
  {
    id: 'snap',
    category: 'bilingual',
    icon: 'card-account-details-outline',
    name: { 'zh-Hant': 'SNAP 糧食券', 'zh-Hans': 'SNAP 粮食券', en: 'SNAP Food Benefits', es: 'Beneficios de alimentos SNAP', fr: 'Aide alimentaire SNAP', it: 'Sussidi alimentari SNAP' },
    provider: { 'zh-Hant': 'ACCESS NYC・人力資源管理局 HRA', 'zh-Hans': 'ACCESS NYC・人力资源管理局 HRA', en: 'ACCESS NYC / HRA', es: 'ACCESS NYC / HRA', fr: 'ACCESS NYC / HRA', it: 'ACCESS NYC / HRA' },
    summary: {
      'zh-Hant': '每月購買食物的電子福利金',
      'zh-Hans': '每月购买食物的电子福利金',
      en: 'Monthly electronic benefits for buying food',
      es: 'Beneficios electrónicos mensuales para comprar alimentos',
      fr: 'Aide électronique mensuelle pour acheter de la nourriture',
      it: 'Sussidio elettronico mensile per acquistare cibo',
    },
    description: {
      'zh-Hant': 'SNAP 提供電子福利卡，用於在商店購買食物。資格根據家庭收入及人數等條件，由人力資源管理局 (HRA) 決定，並不保證一定獲批。',
      'zh-Hans': 'SNAP 提供电子福利卡，用于在商店购买食物。资格根据家庭收入及人数等条件，由人力资源管理局 (HRA) 决定，并不保证一定获批。',
      en: 'SNAP provides an electronic benefits card to buy food at stores. Eligibility depends on household income, size, and other factors, and is decided by HRA. Approval is not guaranteed.',
      es: 'SNAP ofrece una tarjeta de beneficios electrónicos para comprar alimentos en tiendas. Los requisitos dependen de los ingresos, el número de personas del hogar y otros factores. HRA decide si cumple los requisitos; la aprobación no está garantizada.',
      fr: "SNAP fournit une carte de prestations électronique pour acheter de la nourriture en magasin. L'admissibilité dépend des revenus, de la taille du foyer et d'autres critères, et est décidée par la HRA. L'approbation n'est pas garantie.",
      it: "SNAP fornisce una carta elettronica per acquistare cibo nei negozi. I requisiti dipendono dal reddito, dalla composizione del nucleo familiare e da altri fattori, e sono decisi dalla HRA. L'approvazione non è garantita.",
    },
    eligibility: {
      'zh-Hant': ['根據家庭收入及人數', '最終資格由 HRA 決定'],
      'zh-Hans': ['根据家庭收入及人数', '最终资格由 HRA 决定'],
      en: ['Based on household income and size', 'Final eligibility decided by HRA'],
      es: ['Depende de los ingresos y el número de personas del hogar', 'HRA toma la decisión final'],
      fr: ['Selon les revenus et la taille du foyer', 'La HRA décide de l’admissibilité finale'],
      it: ['In base al reddito e alla composizione del nucleo familiare', 'La HRA decide i requisiti finali'],
    },
    howTo: {
      'zh-Hant': ['在 ACCESS NYC 查看資格及申請方法', '致電 HRA 資訊熱線查詢', '可請 CPC 等社區中心協助申請'],
      'zh-Hans': ['在 ACCESS NYC 查看资格及申请方法', '致电 HRA 信息热线查询', '可请 CPC 等社区中心协助申请'],
      en: ['Check eligibility and how to apply on ACCESS NYC', 'Call the HRA info line', 'Community centers such as CPC may help you apply'],
      es: ['Consulte los requisitos y cómo solicitar en ACCESS NYC', 'Llame a la línea de información de HRA', 'Los centros comunitarios como CPC pueden ayudarle con la solicitud'],
      fr: ['Vérifiez votre admissibilité et la démarche sur ACCESS NYC', "Appelez la ligne d'information de la HRA", 'Des centres communautaires comme CPC peuvent vous aider à faire la demande'],
      it: ['Verifichi i requisiti e come fare domanda su ACCESS NYC', 'Chiami la linea informativa della HRA', 'Centri comunitari come CPC possono aiutarla a fare domanda'],
    },
    url: 'https://access.nyc.gov/programs/supplemental-nutrition-assistance-program-snap/',
    phone: '7185571399',
    phoneLabel: { 'zh-Hant': 'HRA 資訊熱線', 'zh-Hans': 'HRA 信息热线', en: 'HRA Info Line', es: 'Información de HRA', fr: "Ligne d'information HRA", it: 'Linea informativa HRA' },
    extraLinks: [
      {
        label: { 'zh-Hant': '尋找附近食物銀行', 'zh-Hans': '寻找附近食物银行', en: 'Find a nearby food pantry', es: 'Buscar una despensa de alimentos cercana', fr: 'Trouver une banque alimentaire proche', it: 'Trovare un banco alimentare vicino' },
        url: FOOD_FINDER_URL,
      },
    ],
  },
];

const strings = {
  greeting: { 'zh-Hant': '您好，鄰居', 'zh-Hans': '您好，邻居', en: 'Hello, neighbor', es: 'Hola, vecino', fr: 'Bonjour, voisin', it: 'Buongiorno, vicino' },
  tagline: {
    'zh-Hant': '買菜、送餐、食物援助，一步一步幫您找到。',
    'zh-Hans': '买菜、送餐、食物援助，一步一步帮您找到。',
    en: 'Groceries, meals and food help, one clear step at a time.',
    es: 'Compras, comidas y ayuda alimentaria, paso a paso.',
    fr: 'Courses, repas et aide alimentaire, une étape claire à la fois.',
    it: 'Spesa, pasti e aiuto alimentare, un passo chiaro alla volta.',
  },
  chooseService: { 'zh-Hant': '請選擇服務', 'zh-Hans': '请选择服务', en: 'Choose a service', es: 'Elija un servicio', fr: 'Choisissez un service', it: 'Scelga un servizio' },
  quickHelp: { 'zh-Hant': '常用幫助', 'zh-Hans': '常用帮助', en: 'Quick help', es: 'Ayuda rápida', fr: 'Aide rapide', it: 'Aiuto rapido' },
  saved: { 'zh-Hant': '已收藏', 'zh-Hans': '已收藏', en: 'Saved', es: 'Guardados', fr: 'Enregistrés', it: 'Salvati' },
  help: { 'zh-Hant': '幫助與設定', 'zh-Hans': '帮助与设置', en: 'Help & Settings', es: 'Ayuda y ajustes', fr: 'Aide et réglages', it: 'Aiuto e impostazioni' },
  callAging: { 'zh-Hant': '不確定？致電 Aging Connect', 'zh-Hans': '不确定？致电 Aging Connect', en: 'Not sure? Call Aging Connect', es: '¿Tiene dudas? Llame a Aging Connect', fr: 'Un doute ? Appelez Aging Connect', it: 'Ha dubbi? Chiami Aging Connect' },
  viewDetails: { 'zh-Hant': '查看詳情', 'zh-Hans': '查看详情', en: 'View details', es: 'Ver detalles', fr: 'Voir les détails', it: 'Vedi dettagli' },
  about: { 'zh-Hant': '服務簡介', 'zh-Hans': '服务简介', en: 'About', es: 'Acerca del servicio', fr: 'À propos du service', it: 'Informazioni sul servizio' },
  eligibility: { 'zh-Hant': '誰可以申請', 'zh-Hans': '谁可以申请', en: 'Who can apply', es: 'Quién puede solicitar', fr: 'Qui peut en bénéficier', it: 'Chi può fare domanda' },
  howTo: { 'zh-Hant': '如何開始', 'zh-Hans': '如何开始', en: 'How to start', es: 'Cómo empezar', fr: 'Comment commencer', it: 'Come iniziare' },
  openSite: { 'zh-Hant': '打開官方網站', 'zh-Hans': '打开官方网站', en: 'Open official website', es: 'Abrir sitio web oficial', fr: 'Ouvrir le site officiel', it: 'Apri il sito ufficiale' },
  call: { 'zh-Hant': '撥打', 'zh-Hans': '拨打', en: 'Call', es: 'Llamar', fr: 'Appeler', it: 'Chiama' },
  map: { 'zh-Hant': '在地圖查看地址', 'zh-Hans': '在地图查看地址', en: 'Open address in maps', es: 'Ver dirección en el mapa', fr: "Voir l'adresse sur la carte", it: "Apri l'indirizzo nella mappa" },
  save: { 'zh-Hant': '收藏', 'zh-Hans': '收藏', en: 'Save', es: 'Guardar', fr: 'Enregistrer', it: 'Salva' },
  unsave: { 'zh-Hant': '取消收藏', 'zh-Hans': '取消收藏', en: 'Remove from saved', es: 'Quitar de guardados', fr: 'Retirer des enregistrés', it: 'Rimuovi dai salvati' },
  related: { 'zh-Hant': '相關連結', 'zh-Hans': '相关链接', en: 'Related links', es: 'Enlaces relacionados', fr: 'Liens utiles', it: 'Link correlati' },
  englishSite: {
    'zh-Hant': '官方網站可能只有英文。',
    'zh-Hans': '官方网站可能只有英文。',
    en: 'Official websites may be in English only.',
    es: 'Los sitios web oficiales pueden estar solo en inglés.',
    fr: 'Les sites officiels peuvent être uniquement en anglais.',
    it: 'I siti ufficiali potrebbero essere solo in inglese.',
  },
  confirmNote: {
    'zh-Hant': '服務及資格以服務機構確認為準。',
    'zh-Hans': '服务及资格以服务机构确认为准。',
    en: 'Availability and eligibility are confirmed by the provider.',
    es: 'El proveedor confirma la disponibilidad y los requisitos.',
    fr: "La disponibilité et l'admissibilité sont confirmées par l'organisme.",
    it: "La disponibilità e i requisiti sono confermati dall'ente.",
  },
  savedEmptyTitle: { 'zh-Hant': '還沒有收藏', 'zh-Hans': '还没有收藏', en: 'Nothing saved yet', es: 'Aún no hay guardados', fr: 'Rien d’enregistré pour le moment', it: 'Ancora nessun salvataggio' },
  savedEmptyBody: {
    'zh-Hant': '在服務頁面按「收藏」，常用資源就會在這裡。',
    'zh-Hans': '在服务页面按“收藏”，常用资源就会在这里。',
    en: 'Tap Save on any service page to keep it here.',
    es: 'Toque Guardar en la página de un servicio para tenerlo aquí.',
    fr: 'Touchez Enregistrer sur la page d’un service pour le retrouver ici.',
    it: 'Tocchi Salva nella pagina di un servizio per ritrovarlo qui.',
  },
  backHome: { 'zh-Hant': '回到首頁', 'zh-Hans': '回到首页', en: 'Back to home', es: 'Volver al inicio', fr: "Retour à l'accueil", it: 'Torna alla home' },
  language: { 'zh-Hant': '語言', 'zh-Hans': '语言', en: 'Language', es: 'Idioma', fr: 'Langue', it: 'Lingua' },
  textSize: { 'zh-Hant': '文字大小', 'zh-Hans': '文字大小', en: 'Text size', es: 'Tamaño del texto', fr: 'Taille du texte', it: 'Dimensione del testo' },
  sizeSmaller: { 'zh-Hant': '較小', 'zh-Hans': '较小', en: 'Smaller', es: 'Más pequeño', fr: 'Plus petit', it: 'Più piccolo' },
  sizeStandard: { 'zh-Hant': '標準', 'zh-Hans': '标准', en: 'Standard', es: 'Normal', fr: 'Standard', it: 'Standard' },
  sizeLarge: { 'zh-Hant': '大', 'zh-Hans': '大', en: 'Large', es: 'Grande', fr: 'Grand', it: 'Grande' },
  sizeXLarge: { 'zh-Hant': '特大', 'zh-Hans': '特大', en: 'Extra large', es: 'Muy grande', fr: 'Très grand', it: 'Molto grande' },
  sizeLargest: { 'zh-Hant': '最大', 'zh-Hans': '最大', en: 'Largest', es: 'El más grande', fr: 'Le plus grand', it: 'Il più grande' },
  sizeSampleTitle: { 'zh-Hant': '預覽', 'zh-Hans': '预览', en: 'Preview', es: 'Vista previa', fr: 'Aperçu', it: 'Anteprima' },
  sizeSample: {
    'zh-Hant': '這是目前的文字大小。選擇您看得最舒服的大小。',
    'zh-Hans': '这是目前的文字大小。选择您看得最舒服的大小。',
    en: 'This is your current text size. Pick the one that is most comfortable to read.',
    es: 'Este es el tamaño de texto actual. Elija el que le resulte más cómodo de leer.',
    fr: 'Voici la taille du texte actuelle. Choisissez celle qui est la plus confortable à lire.',
    it: 'Questa è la dimensione attuale del testo. Scelga quella più comoda da leggere.',
  },
  needHelp: { 'zh-Hant': '需要人幫忙？', 'zh-Hans': '需要人帮忙？', en: 'Need a person to help?', es: '¿Necesita ayuda de una persona?', fr: "Besoin de l'aide d'une personne ?", it: "Ha bisogno dell'aiuto di una persona?" },
  agingBody: {
    'zh-Hant': 'Aging Connect 是紐約市老人局的長者服務熱線，可轉介交通、送餐等服務。',
    'zh-Hans': 'Aging Connect 是纽约市老人局的长者服务热线，可转介交通、送餐等服务。',
    en: 'Aging Connect is the NYC Aging helpline. It can refer you to transportation, meals and more.',
    es: 'Aging Connect es la línea de ayuda de NYC Aging. Puede orientarle sobre transporte, comidas y otros servicios.',
    fr: "Aging Connect est la ligne d'aide de NYC Aging. Elle peut vous orienter vers le transport, les repas et d'autres services.",
    it: 'Aging Connect è la linea di assistenza di NYC Aging. Può indirizzarla a trasporti, pasti e altri servizi.',
  },
  emergency: {
    'zh-Hant': '緊急情況請撥打 911。',
    'zh-Hans': '紧急情况请拨打 911。',
    en: 'In an emergency, call 911.',
    es: 'En una emergencia, llame al 911.',
    fr: "En cas d'urgence, appelez le 911.",
    it: 'In caso di emergenza, chiami il 911.',
  },
  disclaimerTitle: { 'zh-Hant': '關於藍鄰', 'zh-Hans': '关于蓝邻', en: 'About Blue Neighbor', es: 'Acerca de Blue Neighbor', fr: 'À propos de Blue Neighbor', it: 'Informazioni su Blue Neighbor' },
  disclaimer: {
    'zh-Hant': '藍鄰是獨立的資源指南，與所列機構或政府部門並無關聯。服務是否提供及申請資格均由服務機構確認。外部網站可能只有英文。本程式不提供預約或申請功能。',
    'zh-Hans': '蓝邻是独立的资源指南，与所列机构或政府部门并无关联。服务是否提供及申请资格均由服务机构确认。外部网站可能只有英文。本程序不提供预约或申请功能。',
    en: 'Blue Neighbor is an independent resource guide, not affiliated with any listed organization or agency. Service availability and eligibility are confirmed by each provider. External sites may be in English. This app does not book or submit applications.',
    es: 'Blue Neighbor es una guía independiente de recursos y no está afiliada a ninguna de las organizaciones o agencias mencionadas. Cada proveedor confirma la disponibilidad y los requisitos. Los sitios externos pueden estar en inglés. Esta aplicación no realiza reservas ni envía solicitudes.',
    fr: "Blue Neighbor est un guide de ressources indépendant, sans lien avec les organismes ou administrations mentionnés. Chaque organisme confirme la disponibilité et l'admissibilité. Les sites externes peuvent être en anglais. Cette application ne prend pas de rendez-vous et n'envoie pas de demandes.",
    it: "Blue Neighbor è una guida indipendente alle risorse, non affiliata ad alcuna organizzazione o ente elencato. Ogni ente conferma disponibilità e requisiti. I siti esterni potrebbero essere in inglese. Questa app non prenota appuntamenti e non invia domande.",
  },
  linkError: { 'zh-Hant': '無法打開連結', 'zh-Hans': '无法打开链接', en: 'Could not open link', es: 'No se pudo abrir el enlace', fr: "Impossible d'ouvrir le lien", it: 'Impossibile aprire il link' },
  linkErrorBody: {
    'zh-Hant': '請稍後再試，或使用以下資料：',
    'zh-Hans': '请稍后再试，或使用以下资料：',
    en: 'Please try again later, or use this:',
    es: 'Inténtelo de nuevo más tarde o use esta información:',
    fr: 'Réessayez plus tard ou utilisez ceci :',
    it: 'Riprovi più tardi oppure usi questa informazione:',
  },
  ok: { 'zh-Hant': '好的', 'zh-Hans': '好的', en: 'OK', es: 'Aceptar', fr: 'OK', it: 'OK' },
  brand: { 'zh-Hant': '藍鄰', 'zh-Hans': '蓝邻', en: 'Blue Neighbor', es: 'Blue Neighbor', fr: 'Blue Neighbor', it: 'Blue Neighbor' },
  notFound: { 'zh-Hant': '找不到此服務', 'zh-Hans': '找不到此服务', en: 'Service not found', es: 'Servicio no encontrado', fr: 'Service introuvable', it: 'Servizio non trovato' },
  services: { 'zh-Hant': '項服務', 'zh-Hans': '项服务', en: 'services', es: 'servicios', fr: 'services', it: 'servizi' },

  // Food pantry
  foodPantry: { 'zh-Hant': '尋找附近食物銀行', 'zh-Hans': '寻找附近食物银行', en: 'Find nearby food pantry', es: 'Buscar despensa de alimentos cercana', fr: 'Trouver une banque alimentaire proche', it: 'Trovare un banco alimentare vicino' },
  foodPantrySub: {
    'zh-Hant': '在紐約市官方網站輸入您的地址搜尋',
    'zh-Hans': '在纽约市官方网站输入您的地址搜索',
    en: 'Search by your address on the official NYC site',
    es: 'Busque con su dirección en el sitio oficial de NYC',
    fr: 'Recherchez avec votre adresse sur le site officiel de NYC',
    it: 'Cerchi con il suo indirizzo sul sito ufficiale di NYC',
  },

  // Healthcare
  healthcare: { 'zh-Hant': '看醫生／醫療服務', 'zh-Hans': '看医生／医疗服务', en: 'See a doctor or provider', es: 'Ver a un médico o proveedor', fr: 'Consulter un médecin ou un soignant', it: 'Vedere un medico o un operatore sanitario' },
  healthcareSub: {
    'zh-Hant': '預約門診或非緊急視像看診',
    'zh-Hans': '预约门诊或非紧急视频看诊',
    en: 'Book appointments or a non-emergency video visit',
    es: 'Pedir cita o una visita por video que no sea de emergencia',
    fr: 'Prendre rendez-vous ou une consultation vidéo non urgente',
    it: 'Prenotare visite o una visita video non urgente',
  },
  hcIntro: {
    'zh-Hant': '紐約市健康與醫院 (NYC Health + Hospitals) 是紐約市的公立醫療系統。本程式不提供醫護人員，只幫您找到官方聯絡方式。',
    'zh-Hans': '纽约市健康与医院 (NYC Health + Hospitals) 是纽约市的公立医疗系统。本程序不提供医护人员，只帮您找到官方联系方式。',
    en: 'NYC Health + Hospitals is the city’s public health system. This app does not provide clinicians; it only helps you reach official contacts.',
    es: 'NYC Health + Hospitals es el sistema público de salud de la ciudad. Esta aplicación no ofrece personal médico; solo le ayuda a encontrar los contactos oficiales.',
    fr: "NYC Health + Hospitals est le système de santé public de la ville. Cette application ne fournit pas de soignants ; elle vous aide seulement à joindre les contacts officiels.",
    it: "NYC Health + Hospitals è il sistema sanitario pubblico della città. Questa app non fornisce personale sanitario; la aiuta solo a raggiungere i contatti ufficiali.",
  },
  hcApptTitle: { 'zh-Hant': '預約看醫生', 'zh-Hans': '预约看医生', en: 'Make an appointment', es: 'Pedir una cita', fr: 'Prendre rendez-vous', it: 'Prenotare una visita' },
  hcApptLabel: {
    'zh-Hant': '撥打預約專線',
    'zh-Hans': '拨打预约专线',
    en: 'Call the appointment line',
    es: 'Llamar a la línea de citas',
    fr: 'Appeler la ligne de rendez-vous',
    it: 'Chiamare la linea per gli appuntamenti',
  },
  hcApptBody: {
    'zh-Hant': 'NYC Health + Hospitals 預約電話 1-844-NYC-4NYC，用於安排一般門診預約。這不是護士諮詢熱線。',
    'zh-Hans': 'NYC Health + Hospitals 预约电话 1-844-NYC-4NYC，用于安排一般门诊预约。这不是护士咨询热线。',
    en: 'The NYC Health + Hospitals appointment number, 1-844-NYC-4NYC, is for scheduling primary and general care appointments. It is not a nurse advice line.',
    es: 'El número de citas de NYC Health + Hospitals, 1-844-NYC-4NYC, sirve para programar citas de atención primaria y general. No es una línea de consejos de enfermería.',
    fr: "Le numéro de rendez-vous de NYC Health + Hospitals, 1-844-NYC-4NYC, sert à planifier des rendez-vous de soins primaires et généraux. Ce n'est pas une ligne de conseil infirmier.",
    it: "Il numero per gli appuntamenti di NYC Health + Hospitals, 1-844-NYC-4NYC, serve a prenotare visite di medicina generale. Non è una linea di consulenza infermieristica.",
  },
  hcSite: { 'zh-Hant': '官方「取得醫療」網頁', 'zh-Hans': '官方“获取医疗”网页', en: 'Official Get Care page', es: 'Página oficial Get Care', fr: 'Page officielle Get Care', it: 'Pagina ufficiale Get Care' },
  hcVideoTitle: { 'zh-Hant': '與醫護人員視像看診（非緊急）', 'zh-Hans': '与医护人员视频看诊（非紧急）', en: 'Talk with a provider (non-emergency)', es: 'Hablar con un proveedor (no emergencias)', fr: 'Parler à un soignant (non urgent)', it: 'Parlare con un operatore sanitario (non urgente)' },
  hcVideoLabel: { 'zh-Hant': '打開 Virtual ExpressCare', 'zh-Hans': '打开 Virtual ExpressCare', en: 'Open Virtual ExpressCare', es: 'Abrir Virtual ExpressCare', fr: 'Ouvrir Virtual ExpressCare', it: 'Apri Virtual ExpressCare' },
  hcVideoSub: { 'zh-Hant': '官方網站・視像看診', 'zh-Hans': '官方网站・视频看诊', en: 'Official site, video visits', es: 'Sitio oficial, visitas por video', fr: 'Site officiel, consultations vidéo', it: 'Sito ufficiale, visite video' },
  hcVideoBody: {
    'zh-Hant': 'Virtual ExpressCare 由 NYC Health + Hospitals 提供，可透過視像與醫護人員討論非緊急的健康問題。',
    'zh-Hans': 'Virtual ExpressCare 由 NYC Health + Hospitals 提供，可通过视频与医护人员讨论非紧急的健康问题。',
    en: 'Virtual ExpressCare from NYC Health + Hospitals offers video visits with a provider for non-emergency health concerns.',
    es: 'Virtual ExpressCare de NYC Health + Hospitals ofrece visitas por video con un proveedor para problemas de salud que no son de emergencia.',
    fr: 'Virtual ExpressCare de NYC Health + Hospitals propose des consultations vidéo avec un soignant pour des problèmes de santé non urgents.',
    it: 'Virtual ExpressCare di NYC Health + Hospitals offre visite video con un operatore sanitario per problemi di salute non urgenti.',
  },
  hcVideoNotes: {
    'zh-Hant': '看診時您必須身處紐約州。|可能需要費用或保險分擔額。|登記由外部網站處理；本程式不能保證即時看診。',
    'zh-Hans': '看诊时您必须身处纽约州。|可能需要费用或保险分担额。|登记由外部网站处理；本程序不能保证即时看诊。',
    en: 'You must be physically in New York State during the visit.|Visits may have fees or insurance costs.|Registration is handled by the external site; this app cannot guarantee immediate access.',
    es: 'Debe estar físicamente en el estado de Nueva York durante la visita.|Las visitas pueden tener costos o gastos de seguro.|El registro lo gestiona el sitio externo; esta aplicación no puede garantizar acceso inmediato.',
    fr: "Vous devez vous trouver physiquement dans l'État de New York pendant la consultation.|Les consultations peuvent entraîner des frais ou des coûts d'assurance.|L'inscription se fait sur le site externe ; cette application ne peut pas garantir un accès immédiat.",
    it: "Durante la visita deve trovarsi fisicamente nello Stato di New York.|Le visite possono avere costi o spese assicurative.|La registrazione avviene sul sito esterno; questa app non può garantire un accesso immediato.",
  },
  hcEmergency: {
    'zh-Hant': '如有胸痛、呼吸困難、跌倒受傷等緊急情況，請立即撥打 911。',
    'zh-Hans': '如有胸痛、呼吸困难、跌倒受伤等紧急情况，请立即拨打 911。',
    en: 'For chest pain, trouble breathing, an injury from a fall, or any clear emergency, call 911 now.',
    es: 'Si tiene dolor en el pecho, dificultad para respirar, una lesión por caída u otra emergencia evidente, llame al 911 ahora.',
    fr: "En cas de douleur thoracique, de difficulté à respirer, de blessure après une chute ou de toute urgence évidente, appelez le 911 immédiatement.",
    it: 'In caso di dolore al petto, difficoltà a respirare, ferita da caduta o qualsiasi emergenza evidente, chiami subito il 911.',
  },

  // Emergency
  sos: { 'zh-Hant': '911／跌倒求助', 'zh-Hans': '911／跌倒求助', en: '911 / Fall help', es: '911 / Ayuda por caída', fr: '911 / Aide en cas de chute', it: '911 / Aiuto per caduta' },
  sosSub: {
    'zh-Hant': '按下後會先確認，才撥打電話',
    'zh-Hans': '按下后会先确认，才拨打电话',
    en: 'You will confirm before any call is made',
    es: 'Confirmará antes de hacer cualquier llamada',
    fr: 'Vous confirmerez avant tout appel',
    it: 'Confermerà prima di effettuare qualsiasi chiamata',
  },
  sosTitle: { 'zh-Hant': '要撥打 911 嗎？', 'zh-Hans': '要拨打 911 吗？', en: 'Call 911?', es: '¿Llamar al 911?', fr: 'Appeler le 911 ?', it: 'Chiamare il 911?' },
  sosBody: {
    'zh-Hant': '如果您跌倒受傷、無法起身，或有其他緊急情況，請撥打 911。保持冷靜，告訴接線員您的地址。',
    'zh-Hans': '如果您跌倒受伤、无法起身，或有其他紧急情况，请拨打 911。保持冷静，告诉接线员您的地址。',
    en: 'If you fell and are hurt, cannot get up, or have another emergency, call 911. Stay calm and tell the operator your address.',
    es: 'Si se cayó y está herido, no puede levantarse o tiene otra emergencia, llame al 911. Mantenga la calma y diga su dirección a la operadora.',
    fr: "Si vous êtes tombé et blessé, si vous ne pouvez pas vous relever ou en cas d'autre urgence, appelez le 911. Restez calme et donnez votre adresse à l'opérateur.",
    it: "Se è caduto e si è fatto male, non riesce ad alzarsi o ha un'altra emergenza, chiami il 911. Mantenga la calma e dica il suo indirizzo all'operatore.",
  },
  sosManual: {
    'zh-Hant': '本程式只協助您手動撥打電話：沒有自動跌倒偵測，不會通知救護或家人，也不會分享您的位置。您必須自己完成通話。',
    'zh-Hans': '本程序只协助您手动拨打电话：没有自动跌倒检测，不会通知救护或家人，也不会分享您的位置。您必须自己完成通话。',
    en: 'This app only helps you place the call yourself. There is no automatic fall detection, no dispatch or caregiver notification, and no location sharing. You must make the phone call.',
    es: 'Esta aplicación solo le ayuda a hacer la llamada usted mismo. No hay detección automática de caídas, no se avisa a servicios de emergencia ni a cuidadores y no se comparte su ubicación. Usted debe hacer la llamada.',
    fr: "Cette application vous aide seulement à passer l'appel vous-même. Il n'y a pas de détection automatique des chutes, aucune alerte aux secours ou aux proches, et aucun partage de position. Vous devez passer l'appel.",
    it: "Questa app la aiuta solo a fare la chiamata da sé. Non c'è rilevamento automatico delle cadute, nessun avviso ai soccorsi o ai familiari e nessuna condivisione della posizione. Deve fare lei la telefonata.",
  },
  sosWeb: {
    'zh-Hant': '如果電話沒有自動打開，請用您的電話直接撥打 9-1-1。',
    'zh-Hans': '如果电话没有自动打开，请用您的电话直接拨打 9-1-1。',
    en: 'If your phone app does not open, dial 9-1-1 directly on your phone.',
    es: 'Si la aplicación de teléfono no se abre, marque 9-1-1 directamente en su teléfono.',
    fr: "Si l'application téléphone ne s'ouvre pas, composez directement le 9-1-1 sur votre téléphone.",
    it: "Se l'app del telefono non si apre, componga direttamente il 9-1-1 sul suo telefono.",
  },
  call911: { 'zh-Hant': '撥打 911', 'zh-Hans': '拨打 911', en: 'Call 911', es: 'Llamar al 911', fr: 'Appeler le 911', it: 'Chiama il 911' },
  cancel: { 'zh-Hant': '取消', 'zh-Hans': '取消', en: 'Cancel', es: 'Cancelar', fr: 'Annuler', it: 'Annulla' },
} satisfies Record<string, T3>;

export type StringKey = keyof typeof strings;
export function tr(key: StringKey, lang: Lang) {
  return strings[key][lang];
}
export const langLabels: Record<Lang, string> = {
  'zh-Hant': '繁體中文',
  'zh-Hans': '简体中文',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
};
export const languages: Lang[] = ['zh-Hant', 'zh-Hans', 'en', 'es', 'fr', 'it'];
export function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && (languages as string[]).includes(v);
}
