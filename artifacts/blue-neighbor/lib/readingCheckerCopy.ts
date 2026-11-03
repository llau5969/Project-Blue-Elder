import type { Lang } from '@/lib/data';
import type { ReadingBand, ReadingDetail, ReadingError } from '@/lib/readingCheck';

/** Order: zh-Hant, zh-Hans, en, es, fr, it */
type G6 = readonly [string, string, string, string, string, string];
const idx: Record<Lang, number> = { 'zh-Hant': 0, 'zh-Hans': 1, en: 2, es: 3, fr: 4, it: 5 };

const ui = {
  title: ['檢查我的讀數', '检查我的读数', 'Check my reading', 'Revisar mi lectura', 'Vérifier ma mesure', 'Controlla la mia misura'],
  intro: [
    '輸入讀數，與一般成人參考範圍比較。這不是診斷，也不是您的個人目標。不會儲存或上傳。',
    '输入读数，与一般成人参考范围比较。这不是诊断，也不是您的个人目标。不会保存或上传。',
    'Enter a reading to compare it with general adult reference ranges. This is not a diagnosis or your personal target. Nothing is saved or sent.',
    'Escriba una lectura para compararla con rangos generales para adultos. No es un diagnóstico ni su meta personal. No se guarda ni se envía nada.',
    'Saisissez une mesure pour la comparer aux repères généraux pour adultes. Ce n’est ni un diagnostic ni votre objectif personnel. Rien n’est enregistré ni envoyé.',
    'Inserisca una misura per confrontarla con i riferimenti generali per adulti. Non è una diagnosi né il suo obiettivo personale. Nulla viene salvato o inviato.',
  ],
  sys: ['上面數字（收縮壓）', '上面数字（收缩压）', 'Top number (systolic)', 'Número de arriba (sistólica)', 'Chiffre du haut (systolique)', 'Numero in alto (sistolica)'],
  dia: ['下面數字（舒張壓）', '下面数字（舒张压）', 'Bottom number (diastolic)', 'Número de abajo (diastólica)', 'Chiffre du bas (diastolique)', 'Numero in basso (diastolica)'],
  wholeNum: ['整數，單位 mm Hg', '整数，单位 mm Hg', 'Whole number, mm Hg', 'Número entero, mm Hg', 'Nombre entier, mm Hg', 'Numero intero, mm Hg'],
  glucose: ['血糖讀數', '血糖读数', 'Blood sugar reading', 'Lectura de azúcar', 'Mesure de glycémie', 'Valore di glicemia'],
  glucoseHint: ['可用小數點或逗號', '可用小数点或逗号', 'A decimal point or comma is fine', 'Puede usar punto o coma decimal', 'Point ou virgule acceptés', 'Va bene il punto o la virgola'],
  unit: ['單位（必選）', '单位（必选）', 'Unit (required)', 'Unidad (obligatoria)', 'Unité (obligatoire)', 'Unità (obbligatoria)'],
  timing: ['何時量的？（必選）', '何时量的？（必选）', 'When was it measured? (required)', '¿Cuándo se midió? (obligatorio)', 'Quand a-t-elle été prise ? (obligatoire)', 'Quando è stata misurata? (obbligatorio)'],
  before: ['飯前', '饭前', 'Before a meal', 'Antes de comer', 'Avant un repas', 'Prima di un pasto'],
  after: ['開始吃飯後 2 小時', '开始吃饭后 2 小时', '2 hours after the START of a meal', '2 horas después del INICIO de una comida', '2 heures après le DÉBUT d’un repas', '2 ore dopo l’INIZIO di un pasto'],
  sugarRef: [
    '血糖參考值適用於許多患有糖尿病的成人。長者可能有不同目標，請問醫護人員。不要自行調整藥物。',
    '血糖参考值适用于许多患有糖尿病的成人。老年人可能有不同目标，请问医护人员。不要自行调整药物。',
    'Blood sugar reference is for many adults WITH diabetes. Older adults may have different goals — ask your clinician. Do not adjust medicines yourself.',
    'La referencia de azúcar es para muchos adultos CON diabetes. Las personas mayores pueden tener otras metas: pregunte a su médico. No ajuste sus medicamentos.',
    'Ce repère de glycémie concerne beaucoup d’adultes AYANT un diabète. Les personnes âgées peuvent avoir d’autres objectifs : demandez à votre soignant. N’ajustez pas vos médicaments.',
    'Il riferimento della glicemia vale per molti adulti CON diabete. Gli anziani possono avere obiettivi diversi: chieda al medico. Non modifichi i farmaci da solo.',
  ],
  bpRef: [
    '與美國心臟協會的一般成人分類比較，不是您的個人目標。',
    '与美国心脏协会的一般成人分类比较，不是您的个人目标。',
    'Compared with American Heart Association general adult categories, not your personal goal.',
    'Se compara con las categorías generales para adultos de la American Heart Association, no con su meta personal.',
    'Comparé aux catégories générales adultes de l’American Heart Association, pas à votre objectif personnel.',
    'Confrontato con le categorie generali per adulti dell’American Heart Association, non con il suo obiettivo personale.',
  ],
  sxTitle: ['現在有以下任何情況嗎？', '现在有以下任何情况吗？', 'Any of these right now?', '¿Tiene alguno de estos ahora?', 'L’un de ces signes en ce moment ?', 'Ha uno di questi adesso?'],
  sxList: [
    '胸痛|呼吸困難|昏倒或抽搐|突然無力或說話困難|嚴重混亂或無法吞嚥',
    '胸痛|呼吸困难|昏倒或抽搐|突然无力或说话困难|严重混乱或无法吞咽',
    'Chest pain|Trouble breathing|Fainting or seizure|New weakness or trouble speaking|Severe confusion or cannot swallow',
    'Dolor de pecho|Dificultad para respirar|Desmayo o convulsión|Debilidad nueva o dificultad para hablar|Confusión grave o no puede tragar',
    'Douleur à la poitrine|Difficulté à respirer|Évanouissement ou convulsion|Faiblesse nouvelle ou difficulté à parler|Confusion grave ou impossible d’avaler',
    'Dolore al petto|Difficoltà a respirare|Svenimento o convulsioni|Debolezza nuova o difficoltà a parlare|Confusione grave o non riesce a deglutire',
  ],
  sxDont: [
    '如有這些情況，不要等計算結果，請立即打 911。',
    '如有这些情况，不要等计算结果，请立即打 911。',
    'If you have any of these, do not wait for this checker. Call 911.',
    'Si tiene alguno, no espere a esta herramienta. Llame al 911.',
    'Si vous avez l’un de ces signes, n’attendez pas cet outil. Appelez le 911.',
    'Se ha uno di questi, non aspetti questo strumento. Chiami il 911.',
  ],
  sxCheck: ['是，我現在有其中一項', '是，我现在有其中一项', 'Yes, I have one of these now', 'Sí, tengo uno de estos ahora', 'Oui, j’ai l’un de ces signes', 'Sì, ne ho uno adesso'],
  submit: ['查看結果', '查看结果', 'Check result', 'Ver resultado', 'Voir le résultat', 'Vedi risultato'],
  clear: ['清除', '清除', 'Clear', 'Borrar', 'Effacer', 'Cancella'],
  youEntered: ['您輸入的', '您输入的', 'You entered', 'Usted escribió', 'Vous avez saisi', 'Ha inserito'],
  sxYes: ['已勾選警示症狀', '已勾选警示症状', 'Warning signs checked', 'Señales de alarma marcadas', 'Signes d’alerte cochés', 'Segnali di allarme selezionati'],
  praise: [
    '做得好，有量就好！此讀數在所選參考範圍內。您自己的目標可能不同。',
    '做得好，有量就好！此读数在所选参考范围内。您自己的目标可能不同。',
    'Good job checking! This reading is within the selected reference range. Your own target may differ.',
    '¡Bien hecho al revisar! Esta lectura está dentro del rango de referencia elegido. Su propia meta puede ser diferente.',
    'Bravo d’avoir vérifié ! Cette mesure est dans la plage de référence choisie. Votre objectif personnel peut être différent.',
    'Brava/o per aver controllato! Questa misura è nell’intervallo di riferimento scelto. Il suo obiettivo può essere diverso.',
  ],
  thanks: ['謝謝您檢查。', '谢谢您检查。', 'Thank you for checking.', 'Gracias por revisar.', 'Merci d’avoir vérifié.', 'Grazie per aver controllato.'],
  notDx: [
    '這只是參考比較，不是診斷，也不代表您一定健康。詳細資料見下方。',
    '这只是参考比较，不是诊断，也不代表您一定健康。详细资料见下方。',
    'This is only a reference comparison — not a diagnosis and not a promise of good health. Details are below.',
    'Es solo una comparación de referencia: no es un diagnóstico ni garantiza buena salud. Detalles abajo.',
    'Simple comparaison avec des repères : ni diagnostic ni garantie de bonne santé. Détails ci-dessous.',
    'È solo un confronto con i riferimenti: non è una diagnosi né una garanzia di salute. Dettagli sotto.',
  ],
  lowComp: [
    '另外，其中一個數字低於一般參考值（90/60），請一併告訴醫護人員。',
    '另外，其中一个数字低于一般参考值（90/60），请一并告诉医护人员。',
    'Also, one number is below the general low reference (90/60). Mention this to your clinician too.',
    'Además, un número está por debajo de la referencia baja (90/60). Dígaselo también a su médico.',
    'De plus, un chiffre est sous le repère bas (90/60). Signalez-le aussi à votre soignant.',
    'Inoltre, un numero è sotto il riferimento basso (90/60). Lo dica anche al medico.',
  ],
  belowRefTitle: ['低於所選飯前參考值', '低于所选饭前参考值', 'Below selected before-meal reference', 'Por debajo de la referencia antes de comer', 'Sous le repère avant repas choisi', 'Sotto il riferimento prima del pasto'],
  meterHiLo: [
    '如果血糖機顯示 HI 或 LO：請按您的糖尿病緊急計劃，並緊急聯絡醫護團隊。此工具不會讀取血糖機警示。',
    '如果血糖仪显示 HI 或 LO：请按您的糖尿病紧急计划，并紧急联系医护团队。此工具不会读取血糖仪警示。',
    'If your meter shows HI or LO: follow your diabetes emergency plan and contact your care team urgently. This checker does not read meter alerts.',
    'Si su medidor muestra HI o LO: siga su plan de emergencia para la diabetes y contacte a su equipo de salud con urgencia. Esta herramienta no lee alertas del medidor.',
    'Si votre lecteur affiche HI ou LO : suivez votre plan d’urgence diabète et contactez votre équipe soignante en urgence. Cet outil ne lit pas les alertes du lecteur.',
    'Se il glucometro mostra HI o LO: segua il piano di emergenza per il diabete e contatti subito il team di cura. Questo strumento non legge gli avvisi del glucometro.',
  ],
} satisfies Record<string, G6>;

const errors: Record<ReadingError, G6> = {
  required: ['請輸入讀數。', '请输入读数。', 'Please enter a reading.', 'Escriba una lectura.', 'Saisissez une mesure.', 'Inserisca una misura.'],
  number: ['請輸入有效的正數。', '请输入有效的正数。', 'Please enter a valid positive number.', 'Escriba un número positivo válido.', 'Saisissez un nombre positif valide.', 'Inserisca un numero positivo valido.'],
  order: ['上面數字必須大於下面數字。', '上面数字必须大于下面数字。', 'The top number must be higher than the bottom number.', 'El número de arriba debe ser mayor que el de abajo.', 'Le chiffre du haut doit être plus grand que celui du bas.', 'Il numero in alto deve essere maggiore di quello in basso.'],
  unit: ['請選擇單位：mg/dL 或 mmol/L。', '请选择单位：mg/dL 或 mmol/L。', 'Please choose a unit: mg/dL or mmol/L.', 'Elija una unidad: mg/dL o mmol/L.', 'Choisissez une unité : mg/dL ou mmol/L.', 'Scelga un’unità: mg/dL o mmol/L.'],
  timing: ['請選擇飯前或飯後 2 小時。', '请选择饭前或饭后 2 小时。', 'Please choose before a meal or 2 hours after.', 'Elija antes de comer o 2 horas después.', 'Choisissez avant le repas ou 2 heures après.', 'Scelga prima del pasto o 2 ore dopo.'],
};

const bands: Record<ReadingBand, G6> = {
  'in-range': ['在參考範圍內', '在参考范围内', 'Within reference range', 'Dentro del rango de referencia', 'Dans la plage de référence', 'Nell’intervallo di riferimento'],
  low: ['低於參考範圍', '低于参考范围', 'Below reference range', 'Por debajo del rango', 'Sous la plage de référence', 'Sotto l’intervallo di riferimento'],
  elevated: ['略高於參考範圍', '略高于参考范围', 'Slightly above reference', 'Un poco por encima', 'Légèrement au-dessus', 'Leggermente sopra il riferimento'],
  high: ['高於參考範圍', '高于参考范围', 'Above reference range', 'Por encima del rango', 'Au-dessus de la plage', 'Sopra l’intervallo di riferimento'],
  'very-high': ['非常高', '非常高', 'Very high', 'Muy alto', 'Très élevé', 'Molto alto'],
  'urgent-low': ['非常低：需要立即處理', '非常低：需要立即处理', 'Very low: act now', 'Muy bajo: actúe ahora', 'Très bas : agissez maintenant', 'Molto basso: agisca ora'],
  emergency: ['立即求助', '立即求助', 'Get help now', 'Pida ayuda ahora', 'Demandez de l’aide maintenant', 'Chieda aiuto ora'],
};

const details: Record<ReadingDetail, G6> = {
  'bp-normal': [
    '屬於一般成人「正常」分類。分類不是您的個人目標。',
    '属于一般成人“正常”分类。分类不是您的个人目标。',
    'This falls in the general adult “normal” category. Categories are not your individual target.',
    'Está en la categoría general “normal” para adultos. Las categorías no son su meta individual.',
    'Catégorie générale adulte « normale ». Les catégories ne sont pas votre objectif individuel.',
    'Rientra nella categoria generale “normale” per adulti. Le categorie non sono il suo obiettivo individuale.',
  ],
  'bp-low': [
    '低於 90/60 參考值。請聯絡醫護人員，特別是感到頭暈、快昏倒或很疲倦時。症狀嚴重請打 911。',
    '低于 90/60 参考值。请联系医护人员，特别是感到头晕、快昏倒或很疲倦时。症状严重请打 911。',
    'Below the 90/60 reference. Contact your clinician, especially if you feel dizzy, faint, or very tired. For severe symptoms, call 911.',
    'Por debajo de 90/60. Contacte a su médico, sobre todo si se siente mareado, a punto de desmayarse o muy cansado. Si los síntomas son graves, llame al 911.',
    'Sous le repère 90/60. Contactez votre soignant, surtout si vous avez des vertiges, un malaise ou une grande fatigue. Symptômes graves : appelez le 911.',
    'Sotto il riferimento 90/60. Contatti il medico, soprattutto se ha capogiri, si sente svenire o è molto stanca/o. Per sintomi gravi chiami il 911.',
  ],
  'bp-elevated': [
    '屬於「偏高」分類。請聯絡醫護人員安排跟進。',
    '属于“偏高”分类。请联系医护人员安排跟进。',
    'This is in the “elevated” category. Contact your clinician for follow-up.',
    'Está en la categoría “elevada”. Contacte a su médico para seguimiento.',
    'Catégorie « élevée ». Contactez votre soignant pour un suivi.',
    'Categoria “elevata”. Contatti il medico per un controllo.',
  ],
  'bp-stage1': [
    '屬於「高血壓第 1 期」分類。請聯絡醫護人員安排跟進。',
    '属于“高血压第 1 期”分类。请联系医护人员安排跟进。',
    'This is in the “high blood pressure stage 1” category. Contact your clinician for follow-up.',
    'Está en la categoría “presión alta etapa 1”. Contacte a su médico para seguimiento.',
    'Catégorie « hypertension stade 1 ». Contactez votre soignant pour un suivi.',
    'Categoria “ipertensione stadio 1”. Contatti il medico per un controllo.',
  ],
  'bp-stage2': [
    '屬於「高血壓第 2 期」分類。請聯絡醫護人員安排跟進。',
    '属于“高血压第 2 期”分类。请联系医护人员安排跟进。',
    'This is in the “high blood pressure stage 2” category. Contact your clinician for follow-up.',
    'Está en la categoría “presión alta etapa 2”. Contacte a su médico para seguimiento.',
    'Catégorie « hypertension stade 2 ». Contactez votre soignant pour un suivi.',
    'Categoria “ipertensione stadio 2”. Contatti il medico per un controllo.',
  ],
  'bp-very-high': [
    '上面高於 180 或下面高於 120。等 1 分鐘再量一次。如果仍然很高，請盡快聯絡醫護人員。如有胸痛、呼吸困難等症狀，立即打 911。',
    '上面高于 180 或下面高于 120。等 1 分钟再量一次。如果仍然很高，请尽快联系医护人员。如有胸痛、呼吸困难等症状，立即打 911。',
    'Top above 180 or bottom above 120. Wait 1 minute and measure again. If it is still very high, contact your provider as soon as possible. With symptoms like chest pain or trouble breathing, call 911 now.',
    'Arriba más de 180 o abajo más de 120. Espere 1 minuto y mida otra vez. Si sigue muy alta, contacte a su proveedor lo antes posible. Con síntomas como dolor de pecho o dificultad para respirar, llame al 911 ya.',
    'Haut au-dessus de 180 ou bas au-dessus de 120. Attendez 1 minute et mesurez à nouveau. Si c’est toujours très élevé, contactez votre soignant au plus vite. Avec douleur thoracique ou difficulté à respirer, appelez le 911.',
    'In alto sopra 180 o in basso sopra 120. Aspetti 1 minuto e misuri di nuovo. Se è ancora molto alta, contatti il medico al più presto. Con dolore al petto o difficoltà a respirare, chiami subito il 911.',
  ],
  'glucose-in-range': [
    '在所選時間的參考範圍內。請繼續按醫護人員的計劃。',
    '在所选时间的参考范围内。请继续按医护人员的计划。',
    'Within the reference for the timing you chose. Keep following your care plan.',
    'Dentro de la referencia para el momento elegido. Siga su plan de cuidado.',
    'Dans le repère pour le moment choisi. Continuez votre plan de soins.',
    'Nel riferimento per il momento scelto. Continui a seguire il suo piano di cura.',
  ],
  'glucose-below-reference': [
    '低於所選的飯前參考值（80 mg/dL / 4.4 mmol/L），但未低於低血糖界線（70 mg/dL / 3.9 mmol/L）。個人目標可能不同。請按醫護人員的計劃；如經常出現，請與醫護人員討論。',
    '低于所选的饭前参考值（80 mg/dL / 4.4 mmol/L），但未低于低血糖界线（70 mg/dL / 3.9 mmol/L）。个人目标可能不同。请按医护人员的计划；如经常出现，请与医护人员讨论。',
    'Below the selected before-meal reference (80 mg/dL / 4.4 mmol/L), but not below the low blood sugar cutoff (70 mg/dL / 3.9 mmol/L). Personal targets may differ. Follow your clinician’s plan, and talk with them if this happens often.',
    'Por debajo de la referencia antes de comer (80 mg/dL / 4.4 mmol/L), pero no por debajo del límite de azúcar baja (70 mg/dL / 3.9 mmol/L). Las metas personales pueden variar. Siga el plan de su médico y hable con él si ocurre a menudo.',
    'Sous le repère avant repas (80 mg/dL / 4,4 mmol/L), mais pas sous le seuil d’hypoglycémie (70 mg/dL / 3,9 mmol/L). Les objectifs personnels peuvent varier. Suivez le plan de votre soignant et parlez-lui-en si cela se répète.',
    'Sotto il riferimento prima del pasto (80 mg/dL / 4,4 mmol/L), ma non sotto la soglia di glicemia bassa (70 mg/dL / 3,9 mmol/L). Gli obiettivi personali possono variare. Segua il piano del medico e ne parli se succede spesso.',
  ],
  'glucose-low': [
    '低於 70 mg/dL（3.9 mmol/L）。如果清醒並能吞嚥：按您的處方計劃，或吃 15 克快速糖分。等 15 分鐘再量，仍低就重複。之後吃一餐均衡飲食。無法吞嚥、昏迷或抽搐：打 911，不要給食物或飲料。',
    '低于 70 mg/dL（3.9 mmol/L）。如果清醒并能吞咽：按您的处方计划，或吃 15 克快速糖分。等 15 分钟再量，仍低就重复。之后吃一餐均衡饮食。无法吞咽、昏迷或抽搐：打 911，不要给食物或饮料。',
    'Below 70 mg/dL (3.9 mmol/L). If awake and able to swallow: follow your prescribed plan or take 15 grams of fast-acting carbs. Wait 15 minutes and recheck; repeat if still low. Then eat a balanced meal. Cannot swallow, unconscious, or seizure: call 911 and give no food or drink.',
    'Menos de 70 mg/dL (3.9 mmol/L). Si está despierto y puede tragar: siga su plan recetado o tome 15 gramos de carbohidratos rápidos. Espere 15 minutos y vuelva a medir; repita si sigue bajo. Luego coma una comida equilibrada. Si no puede tragar, está inconsciente o tiene una convulsión: llame al 911 y no dé comida ni bebida.',
    'Sous 70 mg/dL (3,9 mmol/L). Si la personne est éveillée et peut avaler : suivez le plan prescrit ou prenez 15 grammes de sucres rapides. Attendez 15 minutes et remesurez ; recommencez si c’est encore bas. Ensuite, un repas équilibré. Impossible d’avaler, inconscience ou convulsion : appelez le 911, rien à manger ni à boire.',
    'Sotto 70 mg/dL (3,9 mmol/L). Se è sveglia/o e riesce a deglutire: segua il piano prescritto o prenda 15 grammi di zuccheri rapidi. Aspetti 15 minuti e ricontrolli; ripeta se è ancora bassa. Poi un pasto equilibrato. Se non riesce a deglutire, è incosciente o ha convulsioni: chiami il 911, niente cibo né bevande.',
  ],
  'glucose-severe-low': [
    '低於 54 mg/dL（3.0 mmol/L），需要立即協助。受過訓練的人可按處方使用升糖素。如症狀嚴重、需要幫助或沒有改善，請打 911。無法吞嚥時不要給食物或飲料。',
    '低于 54 mg/dL（3.0 mmol/L），需要立即协助。受过训练的人可按处方使用升糖素。如症状严重、需要帮助或没有改善，请打 911。无法吞咽时不要给食物或饮料。',
    'Below 54 mg/dL (3.0 mmol/L). This needs immediate help. A trained helper can give prescribed glucagon. Call 911 if symptoms are severe, help is needed, or there is no improvement. Give no food or drink if the person cannot swallow.',
    'Menos de 54 mg/dL (3.0 mmol/L). Necesita ayuda inmediata. Una persona capacitada puede dar el glucagón recetado. Llame al 911 si los síntomas son graves, necesita ayuda o no mejora. No dé comida ni bebida si no puede tragar.',
    'Sous 54 mg/dL (3,0 mmol/L). Aide immédiate nécessaire. Une personne formée peut donner le glucagon prescrit. Appelez le 911 si les symptômes sont graves, si de l’aide est nécessaire ou sans amélioration. Rien à manger ni à boire si la personne ne peut pas avaler.',
    'Sotto 54 mg/dL (3,0 mmol/L). Serve aiuto immediato. Una persona addestrata può dare il glucagone prescritto. Chiami il 911 se i sintomi sono gravi, serve aiuto o non migliora. Niente cibo né bevande se non riesce a deglutire.',
  ],
  'glucose-high': [
    '高於所選參考範圍。如果經常高於您的目標，請聯絡醫護團隊。不要自行調整胰島素。',
    '高于所选参考范围。如果经常高于您的目标，请联系医护团队。不要自行调整胰岛素。',
    'Above the selected reference. If readings are often above your target, contact your care team. Do not adjust insulin on your own.',
    'Por encima de la referencia elegida. Si sus lecturas suelen estar por encima de su meta, contacte a su equipo de salud. No ajuste la insulina por su cuenta.',
    'Au-dessus du repère choisi. Si vos mesures dépassent souvent votre objectif, contactez votre équipe soignante. N’ajustez pas l’insuline vous-même.',
    'Sopra il riferimento scelto. Se le misure sono spesso sopra il suo obiettivo, contatti il team di cura. Non modifichi l’insulina da solo.',
  ],
  'glucose-very-high': [
    '非常高（300 mg/dL / 16.7 mmol/L 或以上）。請盡快再量一次。如果仍然在 300 mg/dL（16.7 mmol/L）或以上，請去急診或打 911。有水果味口氣、嘔吐無法喝水、呼吸困難或嚴重混亂，無論數字都打 911。',
    '非常高（300 mg/dL / 16.7 mmol/L 或以上）。请尽快再量一次。如果仍然在 300 mg/dL（16.7 mmol/L）或以上，请去急诊或打 911。有水果味口气、呕吐无法喝水、呼吸困难或严重混乱，无论数字都打 911。',
    'Very high (300 mg/dL / 16.7 mmol/L or more). Recheck promptly. If it STAYS at 300 mg/dL (16.7 mmol/L) or more, go to the emergency room or call 911. Fruity breath, vomiting and cannot keep fluids down, trouble breathing, or severe confusion: call 911 regardless of the number.',
    'Muy alto (300 mg/dL / 16.7 mmol/L o más). Vuelva a medir pronto. Si SIGUE en 300 mg/dL (16.7 mmol/L) o más, vaya a urgencias o llame al 911. Aliento afrutado, vómitos sin poder retener líquidos, dificultad para respirar o confusión grave: llame al 911 sin importar el número.',
    'Très élevé (300 mg/dL / 16,7 mmol/L ou plus). Remesurez rapidement. Si cela RESTE à 300 mg/dL (16,7 mmol/L) ou plus, allez aux urgences ou appelez le 911. Haleine fruitée, vomissements sans garder les liquides, difficulté à respirer ou confusion grave : appelez le 911 quel que soit le chiffre.',
    'Molto alta (300 mg/dL / 16,7 mmol/L o più). Ricontrolli subito. Se RESTA a 300 mg/dL (16,7 mmol/L) o più, vada al pronto soccorso o chiami il 911. Alito fruttato, vomito senza trattenere liquidi, difficoltà a respirare o confusione grave: chiami il 911 qualunque sia il numero.',
  ],
  'warning-symptoms': [
    '您勾選了警示症狀。無論數字是多少，請立即打 911。不要等待。',
    '您勾选了警示症状。无论数字是多少，请立即打 911。不要等待。',
    'You checked a warning sign. Call 911 now, whatever the number. Do not wait.',
    'Marcó una señal de alarma. Llame al 911 ahora, sin importar el número. No espere.',
    'Vous avez coché un signe d’alerte. Appelez le 911 maintenant, quel que soit le chiffre. N’attendez pas.',
    'Ha selezionato un segnale di allarme. Chiami subito il 911, qualunque sia il numero. Non aspetti.',
  ],
};

export type RCKey = keyof typeof ui;
const pick = (v: G6, lang: Lang) => v[idx[lang]] ?? v[2];
export const rc = (k: RCKey, lang: Lang) => pick(ui[k], lang);
export const rcList = (k: RCKey, lang: Lang) => rc(k, lang).split('|');
export const rcError = (e: ReadingError, lang: Lang) => pick(errors[e], lang);
export const rcBand = (b: ReadingBand, lang: Lang) => pick(bands[b], lang);
export const rcDetail = (d: ReadingDetail, lang: Lang) => pick(details[d], lang);
