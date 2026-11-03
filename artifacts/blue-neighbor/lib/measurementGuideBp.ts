import type { G6 } from '@/lib/healthGuideCopy';

export type DiagramKind =
  | 'bpDevice' | 'bpPrep' | 'bpPosture' | 'bpCuff' | 'bpStart' | 'bpRepeat' | 'bpLog'
  | 'sgSupplies' | 'sgWash' | 'sgStrip' | 'sgLance' | 'sgDrop' | 'sgRead' | 'sgSharps';

export interface MStep {
  id: string;
  diagram: DiagramKind;
  title: G6;
  lines: G6[];
  tip?: G6;
  urgent?: boolean;
  alt: G6;
}

export const BP_STEPS: MStep[] = [
  {
    id: 'bp-device', diagram: 'bpDevice',
    title: ['準備正確的血壓計', '准备正确的血压计', 'Get the right monitor and cuff', 'Prepare el monitor y el brazalete correctos', 'Préparez le bon tensiomètre et le bon brassard', 'Prepara il misuratore e il bracciale giusti'],
    lines: [
      ['使用經驗證的自動「上臂式」血壓計，不要用手腕式。', '使用经验证的自动“上臂式”血压计，不要用手腕式。', 'Use a validated automatic monitor with an UPPER-ARM cuff, not a wrist cuff.', 'Use un monitor automático validado con brazalete para la PARTE SUPERIOR del brazo, no de muñeca.', 'Utilisez un tensiomètre automatique validé avec brassard au HAUT DU BRAS, pas au poignet.', 'Usa un misuratore automatico validato con bracciale per la PARTE ALTA del braccio, non da polso.'],
      ['袖帶大小要合適，套在裸露的手臂上。', '袖带大小要合适，套在裸露的手臂上。', 'The cuff must be the right size for your bare arm.', 'El brazalete debe ser de la talla correcta para su brazo descubierto.', 'Le brassard doit être à la bonne taille pour votre bras nu.', 'Il bracciale deve essere della misura giusta per il braccio nudo.'],
      ['請醫生或藥劑師檢查您的機器並示範用法，並按說明書操作。', '请医生或药剂师检查您的机器并示范用法，并按说明书操作。', 'Ask your clinician or pharmacist to check your device and show you how. Follow its manual.', 'Pida a su médico o farmacéutico que revise el aparato y le enseñe. Siga el manual.', 'Demandez à votre soignant ou pharmacien de vérifier l’appareil et de vous montrer. Suivez le mode d’emploi.', 'Chiedi al medico o al farmacista di controllare l’apparecchio e mostrarti come si usa. Segui il manuale.'],
    ],
    tip: ['把血壓計帶到下次門診，請醫護人員核對。', '把血压计带到下次门诊，请医护人员核对。', 'Bring the monitor to your next visit so the care team can check it.', 'Lleve el monitor a su próxima cita para que lo revisen.', 'Apportez le tensiomètre à votre prochain rendez-vous pour le faire vérifier.', 'Porta il misuratore alla prossima visita per farlo controllare.'],
    alt: ['示意圖：上臂式血壓計主機以軟管連接袖帶；袖帶套在上臂旁打勾，手腕式袖帶被打叉。', '示意图：上臂式血压计主机以软管连接袖带；袖带套在上臂旁打勾，手腕式袖带被打叉。', 'Diagram: an upper-arm monitor connected by a tube to a cuff on the upper arm, marked with a check; a wrist cuff is crossed out.', 'Diagrama: monitor de brazo conectado por un tubo a un brazalete en la parte superior del brazo, con una marca de visto; un brazalete de muñeca está tachado.', 'Schéma : tensiomètre relié par un tube à un brassard sur le haut du bras, coché ; un brassard de poignet est barré.', 'Schema: misuratore collegato con un tubo a un bracciale sulla parte alta del braccio, con segno di spunta; un bracciale da polso è barrato.'],
  },
  {
    id: 'bp-prep', diagram: 'bpPrep',
    title: ['量之前30分鐘', '量之前30分钟', 'In the 30 minutes before', 'En los 30 minutos antes', 'Dans les 30 minutes avant', 'Nei 30 minuti prima'],
    lines: [
      ['30分鐘內不要吸煙、喝咖啡或含咖啡因飲料、不要運動。', '30分钟内不要吸烟、喝咖啡或含咖啡因饮料、不要运动。', 'No smoking, caffeine or exercise for 30 minutes before.', 'No fume, no tome cafeína ni haga ejercicio 30 minutos antes.', 'Ni tabac, ni caféine, ni exercice 30 minutes avant.', 'Niente fumo, caffeina o esercizio nei 30 minuti prima.'],
      ['先去洗手間排空膀胱。', '先去洗手间排空膀胱。', 'Empty your bladder first.', 'Vacíe la vejiga antes.', 'Allez d’abord aux toilettes.', 'Svuota prima la vescica.'],
      ['不要為了量血壓而停藥或空腹，除非醫生這樣指示。', '不要为了量血压而停药或空腹，除非医生这样指示。', 'Do not skip medicines or fast for the test unless your clinician told you to.', 'No deje sus medicinas ni ayune para la prueba salvo indicación médica.', 'Ne sautez pas vos médicaments et ne jeûnez pas sauf avis de votre soignant.', 'Non saltare i farmaci e non digiunare se il medico non lo ha indicato.'],
    ],
    alt: ['示意圖：時鐘標示30分鐘；香煙、咖啡杯和跑步鞋都被打叉；洗手間門打勾。', '示意图：时钟标示30分钟；香烟、咖啡杯和跑步鞋都被打叉；洗手间门打勾。', 'Diagram: a clock showing a half-hour wait; a cigarette, a coffee cup and a running shoe are crossed out; a toilet door is checked.', 'Diagrama: un reloj marca media hora; un cigarrillo, una taza de café y una zapatilla están tachados; la puerta del baño tiene una marca de visto.', 'Schéma : une horloge indique une demi-heure ; cigarette, tasse de café et chaussure de course barrées ; porte des toilettes cochée.', 'Schema: un orologio indica mezz’ora; sigaretta, tazza di caffè e scarpa da corsa barrate; porta del bagno con spunta.'],
  },
  {
    id: 'bp-posture', diagram: 'bpPosture',
    title: ['坐好，安靜休息5分鐘', '坐好，安静休息5分钟', 'Sit correctly and rest 5 minutes', 'Siéntese bien y descanse 5 minutos', 'Asseyez-vous bien et reposez-vous 5 minutes', 'Siediti bene e riposa 5 minuti'],
    lines: [
      ['背部靠在椅背上，雙腳平放地面，不要翹腳。', '背部靠在椅背上，双脚平放地面，不要跷脚。', 'Back supported by the chair. Feet flat on the floor, legs uncrossed.', 'Espalda apoyada en la silla. Pies planos en el suelo, sin cruzar las piernas.', 'Dos appuyé au dossier. Pieds à plat au sol, jambes non croisées.', 'Schiena appoggiata alla sedia. Piedi piatti a terra, gambe non accavallate.'],
      ['手臂放在桌上，上臂與心臟同高。', '手臂放在桌上，上臂与心脏同高。', 'Rest your forearm on a table so your upper arm is at heart level.', 'Apoye el antebrazo en una mesa para que la parte superior del brazo quede a la altura del corazón.', 'Posez l’avant-bras sur une table, le haut du bras à hauteur du cœur.', 'Appoggia l’avambraccio sul tavolo, con la parte alta del braccio all’altezza del cuore.'],
      ['安靜坐至少5分鐘，不說話、不看手機。', '安静坐至少5分钟，不说话、不看手机。', 'Sit quietly for at least 5 minutes. No talking, no phone.', 'Quédese en silencio al menos 5 minutos. Sin hablar ni usar el teléfono.', 'Restez calme au moins 5 minutes. Sans parler ni utiliser le téléphone.', 'Resta in silenzio almeno 5 minuti. Senza parlare né usare il telefono.'],
    ],
    alt: ['示意圖：側面坐姿。背部靠在椅背，雙腳平放地面不交叉，前臂放在桌上；虛線標出袖帶與心臟在同一高度。', '示意图：侧面坐姿。背部靠在椅背，双脚平放地面不交叉，前臂放在桌上；虚线标出袖带与心脏在同一高度。', 'Diagram: side view of a seated person. Back against the chair back, feet flat and uncrossed, forearm resting on a table; a dashed line shows the cuff level with the heart.', 'Diagrama: persona sentada de perfil. Espalda contra el respaldo, pies planos sin cruzar, antebrazo sobre la mesa; una línea discontinua muestra el brazalete a la altura del corazón.', 'Schéma : personne assise de profil. Dos contre le dossier, pieds à plat non croisés, avant-bras sur la table ; une ligne pointillée montre le brassard à hauteur du cœur.', 'Schema: persona seduta di profilo. Schiena contro lo schienale, piedi piatti non accavallati, avambraccio sul tavolo; una linea tratteggiata mostra il bracciale all’altezza del cuore.'],
  },
  {
    id: 'bp-cuff', diagram: 'bpCuff',
    title: ['袖帶套在裸露的上臂', '袖带套在裸露的上臂', 'Put the cuff on your bare upper arm', 'Coloque el brazalete en el brazo descubierto', 'Placez le brassard sur le haut du bras nu', 'Metti il bracciale sulla parte alta del braccio nudo'],
    lines: [
      ['直接套在皮膚上，不要套在衣服外，也不要捲起勒緊手臂的袖子。', '直接套在皮肤上，不要套在衣服外，也不要卷起勒紧手臂的袖子。', 'Put it on skin. Not over clothing, and not under a rolled sleeve that squeezes your arm.', 'Directamente sobre la piel. No sobre la ropa ni bajo una manga enrollada que apriete.', 'Directement sur la peau. Pas sur un vêtement, ni sous une manche roulée qui serre.', 'Direttamente sulla pelle. Non sopra i vestiti né sotto una manica arrotolata che stringe.'],
      ['袖帶下緣在手肘彎曲處稍上方，袖帶中間與心臟同高。', '袖带下缘在手肘弯曲处稍上方，袖带中间与心脏同高。', 'The bottom edge sits just above the bend of the elbow. The middle of the cuff is at heart level.', 'El borde inferior queda justo encima del pliegue del codo. El centro del brazalete, a la altura del corazón.', 'Le bord inférieur juste au-dessus du pli du coude. Le milieu du brassard à hauteur du cœur.', 'Il bordo inferiore appena sopra la piega del gomito. Il centro del bracciale all’altezza del cuore.'],
      ['按照機器上的位置標記擺放。', '按照机器上的位置标记摆放。', 'Line it up using the placement mark in your device manual.', 'Alinéelo con la marca indicada en el manual del aparato.', 'Alignez-le selon le repère indiqué dans le mode d’emploi.', 'Allinealo secondo il segno indicato nel manuale.'],
    ],
    alt: ['放大示意圖：裸露上臂上的袖帶，下緣在手肘彎曲處上方，箭頭指出兩者之間的小空隙；軟管通向機器。', '放大示意图：裸露上臂上的袖带，下缘在手肘弯曲处上方，箭头指出两者之间的小空隙；软管通向机器。', 'Close-up diagram: a cuff wrapped on the bare upper arm, its lower edge just above the elbow bend, with an arrow marking the small gap; the tube leads to the monitor.', 'Diagrama ampliado: brazalete en la parte superior del brazo descubierto, con el borde inferior justo encima del pliegue del codo y una flecha que marca el pequeño espacio; el tubo va al monitor.', 'Schéma agrandi : brassard sur le haut du bras nu, bord inférieur juste au-dessus du pli du coude, une flèche marque le petit espace ; le tube va vers l’appareil.', 'Schema ingrandito: bracciale sulla parte alta del braccio nudo, bordo inferiore appena sopra la piega del gomito, una freccia indica il piccolo spazio; il tubo va al misuratore.'],
  },
  {
    id: 'bp-start', diagram: 'bpStart',
    title: ['按開始，保持不動', '按开始，保持不动', 'Press start and stay still', 'Pulse inicio y quédese quieto', 'Appuyez sur départ et restez immobile', 'Premi avvio e resta fermo'],
    lines: [
      ['按血壓計上的開始鍵。', '按血压计上的开始键。', 'Press the start button on the monitor.', 'Pulse el botón de inicio del monitor.', 'Appuyez sur le bouton de départ du tensiomètre.', 'Premi il tasto di avvio del misuratore.'],
      ['不說話、不移動，正常呼吸，直到機器完成。', '不说话、不移动，正常呼吸，直到机器完成。', 'Do not talk or move. Breathe normally until it finishes.', 'No hable ni se mueva. Respire normalmente hasta que termine.', 'Ne parlez pas, ne bougez pas. Respirez normalement jusqu’à la fin.', 'Non parlare né muoverti. Respira normalmente finché finisce.'],
    ],
    tip: ['本應用程式不是血壓計，手機無法量血壓。', '本应用程序不是血压计，手机无法量血压。', 'This app is not a monitor. Your phone cannot measure blood pressure.', 'Esta app no es un monitor. Su teléfono no puede medir la presión.', 'Cette appli n’est pas un tensiomètre. Le téléphone ne mesure pas la tension.', 'Questa app non è un misuratore. Il telefono non misura la pressione.'],
    alt: ['示意圖：手指按下血壓計上的圓形開始鍵；旁邊說話的嘴和手機被打叉。', '示意图：手指按下血压计上的圆形开始键；旁边说话的嘴和手机被打叉。', 'Diagram: a finger pressing the round start button on the monitor; a talking mouth and a phone are crossed out.', 'Diagrama: un dedo pulsa el botón redondo de inicio; una boca hablando y un teléfono están tachados.', 'Schéma : un doigt appuie sur le bouton rond de départ ; une bouche qui parle et un téléphone sont barrés.', 'Schema: un dito preme il tasto rotondo di avvio; una bocca che parla e un telefono sono barrati.'],
  },
  {
    id: 'bp-repeat', diagram: 'bpRepeat',
    title: ['等1分鐘，再量一次', '等1分钟，再量一次', 'Wait 1 minute, measure again', 'Espere 1 minuto y mida otra vez', 'Attendez 1 minute, mesurez à nouveau', 'Aspetta 1 minuto e misura di nuovo'],
    lines: [
      ['等1分鐘後，用同樣的坐姿和手臂再量一次。', '等1分钟后，用同样的坐姿和手臂再量一次。', 'After 1 minute, take a second reading with the same arm and the same position.', 'Tras 1 minuto, tome una segunda lectura con el mismo brazo y la misma posición.', 'Après 1 minute, refaites une mesure avec le même bras et la même position.', 'Dopo 1 minuto, fai una seconda misurazione con lo stesso braccio e la stessa posizione.'],
    ],
    tip: ['如有胸痛、呼吸困難、新出現的無力或說話困難等嚴重症狀，立即打911，不要等再量一次。', '如有胸痛、呼吸困难、新出现的无力或说话困难等严重症状，立即打911，不要等再量一次。', 'Chest pain, trouble breathing, new weakness, trouble speaking or other severe symptoms: call 911 now. Do not wait to measure again.', 'Dolor de pecho, dificultad para respirar, debilidad nueva, dificultad para hablar u otros síntomas graves: llame al 911 ya. No espere a medir otra vez.', 'Douleur thoracique, difficulté à respirer, nouvelle faiblesse, difficulté à parler ou autre symptôme grave : appelez le 911 maintenant. N’attendez pas de remesurer.', 'Dolore al petto, difficoltà a respirare, nuova debolezza, difficoltà a parlare o altri sintomi gravi: chiama subito il 911. Non aspettare di rimisurare.'],
    urgent: true,
    alt: ['示意圖：兩個相同的袖帶圖案，中間的時鐘和箭頭表示等候1分鐘後重複。', '示意图：两个相同的袖带图案，中间的时钟和箭头表示等候1分钟后重复。', 'Diagram: two identical cuff symbols with a clock and arrow between them, meaning repeat after a one-minute wait.', 'Diagrama: dos brazaletes iguales con un reloj y una flecha entre ellos: repetir tras un minuto.', 'Schéma : deux brassards identiques avec une horloge et une flèche entre eux : répéter après une minute.', 'Schema: due bracciali uguali con un orologio e una freccia in mezzo: ripetere dopo un minuto.'],
  },
  {
    id: 'bp-log', diagram: 'bpLog',
    title: ['記下兩個數字和時間', '记下两个数字和时间', 'Write down both numbers and the time', 'Anote los dos números y la hora', 'Notez les deux chiffres et l’heure', 'Annota entrambi i numeri e l’ora'],
    lines: [
      ['把上面和下面兩個數字連同時間寫在紙本記錄或存在血壓計記憶中。', '把上面和下面两个数字连同时间写在纸本记录或存在血压计记忆中。', 'Write the top and bottom numbers with the time in a paper log, or keep them in the monitor’s memory.', 'Escriba el número de arriba y el de abajo con la hora en un cuaderno, o guárdelos en la memoria del monitor.', 'Notez le chiffre du haut et celui du bas avec l’heure sur papier, ou gardez-les dans la mémoire de l’appareil.', 'Scrivi il numero in alto e quello in basso con l’ora su un quaderno, o tienili nella memoria del misuratore.'],
      ['帶給醫護團隊看。不要自行調整藥物。', '带给医护团队看。不要自行调整药物。', 'Share them with your care team. Do not change your medicines on your own.', 'Compártalos con su equipo médico. No cambie sus medicinas por su cuenta.', 'Montrez-les à votre équipe soignante. Ne modifiez pas vos médicaments vous-même.', 'Mostrali al tuo team di cura. Non cambiare i farmaci da solo.'],
    ],
    tip: ['本應用程式不會自動儲存讀數。可用下方按鈕手動輸入數字對照參考範圍。', '本应用程序不会自动储存读数。可用下方按钮手动输入数字对照参考范围。', 'This app does not save readings. Use the button below to type your numbers in by hand and compare.', 'Esta app no guarda lecturas. Use el botón de abajo para escribir sus números a mano y compararlos.', 'Cette appli n’enregistre pas les mesures. Utilisez le bouton ci-dessous pour saisir vos chiffres et comparer.', 'Questa app non salva le misurazioni. Usa il pulsante qui sotto per inserire i numeri a mano e confrontarli.'],
    alt: ['示意圖：打開的記錄本，每行有上下兩格和一個時鐘符號，箭頭指向醫護人員。', '示意图：打开的记录本，每行有上下两格和一个时钟符号，箭头指向医护人员。', 'Diagram: an open logbook where each row has two stacked boxes and a clock symbol; an arrow points to a care-team figure.', 'Diagrama: un cuaderno abierto; cada fila tiene dos casillas apiladas y un reloj; una flecha apunta a una figura del equipo médico.', 'Schéma : un carnet ouvert, chaque ligne avec deux cases superposées et une horloge ; une flèche vers un soignant.', 'Schema: un quaderno aperto, ogni riga con due caselle sovrapposte e un orologio; una freccia verso un operatore sanitario.'],
  },
];
