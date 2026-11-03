import type { Lang } from '@/lib/data';
import { bpCopy } from '@/lib/healthGuideCopyBp';
import { sugarCopy } from '@/lib/healthGuideCopySugar';

/** Order: zh-Hant, zh-Hans, en, es, fr, it */
export type G6 = readonly [string, string, string, string, string, string];
const idx: Record<Lang, number> = { 'zh-Hant': 0, 'zh-Hans': 1, en: 2, es: 3, fr: 4, it: 5 };

/** Shared numeric values — every language reads from here so thresholds cannot drift. */
export const HV = {
  normTop: '120', normBot: '80', elevTop: '120–129', s1Top: '130–139', s1Bot: '80–89', s2Top: '140', s2Bot: '90',
  sevTop: '180', sevBot: '120', lowBp: '90/60', bpExample: '118/76',
  preMg: '80–130', preMm: '4.4–7.2', postMg: '180', postMm: '10.0',
  lowMg: '70', lowMm: '3.9', sevMg: '54', sevMm: '3.0', hiMg: '300', hiMm: '16.7',
  carbs: '15', wait: '15', rest: '5',
} as const;

export const HG_SOURCES = {
  bpCategories: 'https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings',
  bp911: 'https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/when-to-call-911-for-high-blood-pressure',
  bpLow: 'https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/low-blood-pressure-when-blood-pressure-is-too-low',
  sgTreatment: 'https://www.cdc.gov/diabetes/treatment/index.html',
  sgLow: 'https://www.cdc.gov/diabetes/about/low-blood-sugar-hypoglycemia.html',
  sgLowTreat: 'https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html',
  sgDka: 'https://www.cdc.gov/diabetes/about/diabetic-ketoacidosis.html',
} as const;

const common = {
  title: ['血壓與血糖參考', '血压与血糖参考', 'Blood pressure & blood sugar guide', 'Guía de presión arterial y azúcar en sangre', 'Guide tension artérielle et glycémie', 'Guida a pressione e glicemia'],
  disclaimerTitle: ['請先閱讀', '请先阅读', 'Please read first', 'Lea esto primero', 'À lire d’abord', 'Leggere prima'],
  disclaimer: [
    '這是成人的一般參考，不是診斷，也不是個人治療。長者可能因健康狀況和藥物而有不同目標。請向您的醫護人員詢問您自己的目標。不要自行更改藥物。',
    '这是成人的一般参考，不是诊断，也不是个人治疗。老年人可能因健康状况和药物而有不同目标。请向您的医护人员询问您自己的目标。不要自行更改药物。',
    'General reference for adults. This is not a diagnosis or personal treatment. Older adults may have different targets based on their health and medicines. Ask your clinician for your own targets. Do not change your medicine on your own.',
    'Referencia general para adultos. No es un diagnóstico ni un tratamiento personal. Las personas mayores pueden tener metas diferentes según su salud y sus medicamentos. Pida a su médico sus propias metas. No cambie sus medicamentos por su cuenta.',
    'Référence générale pour les adultes. Ce n’est ni un diagnostic ni un traitement personnel. Les personnes âgées peuvent avoir des objectifs différents selon leur santé et leurs médicaments. Demandez vos propres objectifs à votre soignant. Ne changez pas vos médicaments vous-même.',
    'Riferimento generale per adulti. Non è una diagnosi né una cura personale. Gli anziani possono avere obiettivi diversi in base alla salute e ai farmaci. Chieda al suo medico i suoi obiettivi. Non cambi i farmaci da solo.',
  ],
  pickLabel: ['選擇主題', '选择主题', 'Choose a topic', 'Elija un tema', 'Choisir un sujet', 'Scegli un argomento'],
  pickBp: ['血壓', '血压', 'Blood pressure', 'Presión arterial', 'Tension artérielle', 'Pressione'],
  pickSugar: ['血糖', '血糖', 'Blood sugar', 'Azúcar en sangre', 'Glycémie', 'Glicemia'],
  top: ['上面數字（收縮壓）', '上面数字（收缩压）', 'Top number (systolic)', 'Número de arriba (sistólica)', 'Chiffre du haut (systolique)', 'Numero in alto (sistolica)'],
  bottom: ['下面數字（舒張壓）', '下面数字（舒张压）', 'Bottom number (diastolic)', 'Número de abajo (diastólica)', 'Chiffre du bas (diastolique)', 'Numero in basso (diastolica)'],
  and: ['並且', '并且', 'AND', 'Y', 'ET', 'E'],
  or: ['或者', '或者', 'OR', 'O', 'OU', 'O'],
  call911: ['緊急求助 911', '紧急求助 911', 'Emergency: call 911', 'Emergencia: llame al 911', 'Urgence : appelez le 911', 'Emergenza: chiami il 911'],
  call911Sub: ['會先請您確認', '会先请您确认', 'You will be asked to confirm', 'Se le pedirá confirmar', 'Une confirmation vous sera demandée', 'Le verrà chiesto di confermare'],
  sourcesTitle: ['官方資料來源', '官方资料来源', 'Official sources', 'Fuentes oficiales', 'Sources officielles', 'Fonti ufficiali'],
  sourcesNote: ['資料來源於 2026 年 11 月 3 日查閱。此頁未經臨床審核。連結網站為英文。', '资料来源于 2026 年 11 月 3 日查阅。此页未经临床审核。链接网站为英文。', 'Sources checked November 3, 2026. This page is not a clinical review. Linked sites are in English.', 'Fuentes consultadas el 3 de noviembre de 2026. Esta página no es una revisión clínica. Los sitios están en inglés.', 'Sources consultées le 3 novembre 2026. Cette page n’est pas une revue clinique. Les sites sont en anglais.', 'Fonti consultate il 3 novembre 2026. Questa pagina non è una revisione clinica. I siti sono in inglese.'],
  englishSite: ['英文網站', '英文网站', 'English website', 'Sitio en inglés', 'Site en anglais', 'Sito in inglese'],
  linkTitle: ['血壓與血糖參考', '血压与血糖参考', 'Blood pressure & sugar guide', 'Guía de presión y azúcar', 'Guide tension et glycémie', 'Guida pressione e glicemia'],
  linkSub: ['範圍和警示徵兆', '范围和警示征兆', 'Ranges and warning signs', 'Rangos y señales de alarma', 'Valeurs et signes d’alerte', 'Valori e segnali di allarme'],
  linkBp: ['了解血壓數字', '了解血压数字', 'Understand blood pressure numbers', 'Entender los números de presión', 'Comprendre les chiffres de tension', 'Capire i numeri della pressione'],
  linkSugar: ['了解血糖數字', '了解血糖数字', 'Understand blood sugar numbers', 'Entender los números de azúcar', 'Comprendre les chiffres de glycémie', 'Capire i numeri della glicemia'],
} satisfies Record<string, G6>;

const all = { ...common, ...bpCopy, ...sugarCopy };
export type HGKey = keyof typeof all;

/** Translate and fill {placeholders} from HV. */
export function hg(k: HGKey, lang: Lang): string {
  const s = (all[k] as G6)[idx[lang]] ?? (all[k] as G6)[2];
  return s.replace(/\{(\w+)\}/g, (m, v: string) => (v in HV ? HV[v as keyof typeof HV] : m));
}
export const hgList = (k: HGKey, lang: Lang) => hg(k, lang).split('|');
