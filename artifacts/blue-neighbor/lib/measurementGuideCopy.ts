import type { Lang } from '@/lib/data';
import type { G6 } from '@/lib/healthGuideCopy';
import { BP_STEPS, MStep } from '@/lib/measurementGuideBp';
import { SUGAR_STEPS } from '@/lib/measurementGuideSugar';

export type { MStep, DiagramKind } from '@/lib/measurementGuideBp';
export type MTopic = 'pressure' | 'sugar';
export const M_STEPS: Record<MTopic, MStep[]> = { pressure: BP_STEPS, sugar: SUGAR_STEPS };

const idx: Record<Lang, number> = { 'zh-Hant': 0, 'zh-Hans': 1, en: 2, es: 3, fr: 4, it: 5 };
export const pick = (v: G6, lang: Lang) => v[idx[lang]];

export const MG_SOURCES = {
  pressure: [
    { k: 'srcAha', url: 'https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home' },
  ],
  sugar: [
    { k: 'srcFdaMeter', url: 'https://www.fda.gov/medical-devices/in-vitro-diagnostics/blood-glucose-monitoring-devices' },
    { k: 'srcMedline', url: 'https://medlineplus.gov/ency/patientinstructions/000324.htm' },
    { k: 'srcFdaSharps', url: 'https://www.fda.gov/medical-devices/safely-using-sharps-needles-and-syringes-home-work-and-travel/best-way-get-rid-used-needles-and-other-sharps' },
    { k: 'srcCdcInfection', url: 'https://www.cdc.gov/injection-safety/hcp/infection-control/index.html' },
  ],
} as const;

const C = {
  title: ['正確量度步驟', '正确测量步骤', 'How to measure', 'Cómo medir', 'Comment mesurer', 'Come misurare'],
  entryTitle: ['先學會正確量法', '先学会正确量法', 'Learn to measure correctly first', 'Aprenda primero a medir bien', 'Apprenez d’abord à bien mesurer', 'Impara prima a misurare bene'],
  entryBp: ['一步一步看圖學量血壓', '一步一步看图学量血压', 'Step-by-step pictures for blood pressure', 'Pasos con dibujos para la presión arterial', 'Étapes illustrées pour la tension', 'Passi illustrati per la pressione'],
  entrySugar: ['一步一步看圖學測血糖（指尖採血）', '一步一步看图学测血糖（指尖采血）', 'Step-by-step pictures for finger-stick blood sugar', 'Pasos con dibujos para la glucosa con pinchazo en el dedo', 'Étapes illustrées pour la glycémie au doigt', 'Passi illustrati per la glicemia dal dito'],
  bannerTitle: ['這是教學，不是醫療器材訓練', '这是教学，不是医疗器材培训', 'Education only, not device training', 'Solo educación, no capacitación del aparato', 'Information seulement, pas une formation à l’appareil', 'Solo informazione, non addestramento sul dispositivo'],
  banner: ['請醫生或藥劑師示範正確方法，並按您機器的說明書操作。不要自行更改藥物。', '请医生或药剂师示范正确方法，并按您机器的说明书操作。不要自行更改药物。', 'Ask your clinician or pharmacist to show you, and follow your device manual. Do not change medicines on your own.', 'Pida a su médico o farmacéutico que le enseñe y siga el manual de su aparato. No cambie sus medicinas por su cuenta.', 'Demandez à votre soignant ou pharmacien de vous montrer, et suivez le mode d’emploi. Ne modifiez pas vos médicaments vous-même.', 'Chiedi al medico o al farmacista di mostrarti come fare e segui il manuale. Non cambiare i farmaci da solo.'],
  bannerUrgent: ['胸痛、呼吸困難、新出現的無力或說話困難、昏倒、抽搐或嚴重神志不清：立即打911，不要等看完指南。', '胸痛、呼吸困难、新出现的无力或说话困难、昏倒、抽搐或严重神志不清：立即打911，不要等看完指南。', 'Chest pain, trouble breathing, new weakness or trouble speaking, fainting, seizure or severe confusion: call 911 now. Do not wait for this guide.', 'Dolor de pecho, dificultad para respirar, debilidad nueva o dificultad para hablar, desmayo, convulsión o confusión grave: llame al 911 ya. No espere a esta guía.', 'Douleur thoracique, difficulté à respirer, nouvelle faiblesse ou difficulté à parler, évanouissement, convulsion ou confusion grave : appelez le 911 maintenant. N’attendez pas ce guide.', 'Dolore al petto, difficoltà a respirare, nuova debolezza o difficoltà a parlare, svenimento, convulsioni o grave confusione: chiama subito il 911. Non aspettare questa guida.'],
  call911: ['緊急求助 911', '紧急求助 911', 'Emergency 911', 'Emergencia 911', 'Urgence 911', 'Emergenza 911'],
  call911Sub: ['先確認，不會自動撥打', '先确认，不会自动拨打', 'You confirm first; it never dials by itself', 'Usted confirma; nunca marca solo', 'Vous confirmez ; aucun appel automatique', 'Confermi tu; non chiama da solo'],
  pickLabel: ['選擇要學的項目', '选择要学的项目', 'Choose what to learn', 'Elija qué aprender', 'Choisissez quoi apprendre', 'Scegli cosa imparare'],
  pickBp: ['量血壓', '量血压', 'Blood pressure', 'Presión arterial', 'Tension artérielle', 'Pressione'],
  pickSugar: ['測血糖', '测血糖', 'Blood sugar', 'Azúcar en sangre', 'Glycémie', 'Glicemia'],
  tip: ['提示', '提示', 'Tip', 'Consejo', 'Conseil', 'Consiglio'],
  important: ['重要', '重要', 'Important', 'Importante', 'Important', 'Importante'],
  prev: ['上一步', '上一步', 'Back', 'Atrás', 'Précédent', 'Indietro'],
  next: ['下一步', '下一步', 'Next', 'Siguiente', 'Suivant', 'Avanti'],
  restart: ['從頭再看', '从头再看', 'Start over', 'Empezar de nuevo', 'Recommencer', 'Ricomincia'],
  doneTitle: ['看完所有步驟了', '看完所有步骤了', 'You have read every step', 'Ha leído todos los pasos', 'Vous avez lu toutes les étapes', 'Hai letto tutti i passi'],
  doneBody: ['用您自己的機器量好後，可以手動輸入數字，對照參考範圍。本應用程式不會儲存數字。', '用您自己的机器量好后，可以手动输入数字，对照参考范围。本应用程序不会储存数字。', 'After you measure with your own device, you can type the numbers in by hand to compare with reference ranges. The app does not save them.', 'Después de medir con su propio aparato, puede escribir los números a mano para compararlos. La app no los guarda.', 'Après avoir mesuré avec votre appareil, vous pouvez saisir les chiffres pour les comparer. L’appli ne les enregistre pas.', 'Dopo aver misurato con il tuo apparecchio, puoi inserire i numeri a mano per confrontarli. L’app non li salva.'],
  compareBp: ['手動輸入血壓數字對照', '手动输入血压数字对照', 'Type in my blood pressure to compare', 'Escribir mi presión para comparar', 'Saisir ma tension pour comparer', 'Inserisci la pressione per confrontare'],
  compareSugar: ['手動輸入血糖數字對照', '手动输入血糖数字对照', 'Type in my blood sugar to compare', 'Escribir mi glucosa para comparar', 'Saisir ma glycémie pour comparer', 'Inserisci la glicemia per confrontare'],
  compareSub: ['開啟參考頁的對照工具', '打开参考页的对照工具', 'Opens the checker on the guide page', 'Abre el comprobador de la guía', 'Ouvre l’outil de comparaison du guide', 'Apre lo strumento di confronto della guida'],
  diagramLabel: ['示意圖', '示意图', 'Diagram', 'Diagrama', 'Schéma', 'Schema'],
  sourcesTitle: ['資料來源', '资料来源', 'Sources', 'Fuentes', 'Sources', 'Fonti'],
  englishSite: ['英文網站', '英文网站', 'Website in English', 'Sitio en inglés', 'Site en anglais', 'Sito in inglese'],
  sourcesNote: ['資料於2026年11月3日查閱，內容為一般教育資訊，未經持牌醫護人員審核。', '资料于2026年11月3日查阅，内容为一般教育资讯，未经持牌医护人员审核。', 'Sources checked November 3, 2026. General education, not reviewed by a licensed clinician.', 'Fuentes consultadas el 3 de noviembre de 2026. Educación general, no revisada por un profesional con licencia.', 'Sources consultées le 3 novembre 2026. Information générale, non relue par un professionnel agréé.', 'Fonti consultate il 3 novembre 2026. Informazione generale, non revisionata da un professionista abilitato.'],
  srcAha: ['美國心臟協會：在家量血壓', '美国心脏协会：在家量血压', 'American Heart Association: monitoring at home', 'Asociación Americana del Corazón: medir en casa', 'American Heart Association : mesure à domicile', 'American Heart Association: misurare a casa'],
  srcFdaMeter: ['美國FDA：血糖監測器材', '美国FDA：血糖监测器材', 'FDA: blood glucose monitoring devices', 'FDA: aparatos para medir la glucosa', 'FDA : lecteurs de glycémie', 'FDA: dispositivi per la glicemia'],
  srcMedline: ['MedlinePlus：在家測血糖', 'MedlinePlus：在家测血糖', 'MedlinePlus: testing blood sugar at home', 'MedlinePlus: medir la glucosa en casa', 'MedlinePlus : mesurer la glycémie chez soi', 'MedlinePlus: misurare la glicemia a casa'],
  srcFdaSharps: ['美國FDA：如何丟棄針頭和利器', '美国FDA：如何丢弃针头和利器', 'FDA: getting rid of used sharps', 'FDA: cómo desechar objetos punzantes', 'FDA : éliminer les objets pointus usagés', 'FDA: smaltire i taglienti usati'],
  srcCdcInfection: ['美國CDC：注射與採血安全', '美国CDC：注射与采血安全', 'CDC: injection and fingerstick safety', 'CDC: seguridad en inyecciones y punciones', 'CDC : sécurité des injections et piqûres', 'CDC: sicurezza di iniezioni e punture'],
} as const satisfies Record<string, G6>;

export type MGKey = keyof typeof C;
export const mg = (k: MGKey, lang: Lang) => pick(C[k], lang);

export function stepOf(n: number, total: number, lang: Lang) {
  switch (lang) {
    case 'zh-Hant': case 'zh-Hans': return `第 ${n} 步，共 ${total} 步`;
    case 'es': return `Paso ${n} de ${total}`;
    case 'fr': return `Étape ${n} sur ${total}`;
    case 'it': return `Passo ${n} di ${total}`;
    default: return `Step ${n} of ${total}`;
  }
}
