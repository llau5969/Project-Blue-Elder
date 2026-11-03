import type { Lang } from '@/lib/data';

const keys = [
  'title', 'homeLabel', 'homeSub', 'intro', 'privacy', 'notClinician', 'tapToSpeak', 'speakHint', 'stopSend', 'cancel',
  'typeQuestion', 'typePlaceholder', 'send', 'ready', 'listening', 'busy', 'responded', 'error', 'youSaid', 'answer',
  'listen', 'stopListen', 'loadingAudio', 'retry', 'micDenied', 'micUnsupported', 'netError', 'tooLong', 'opening',
  'outside', 'outsideNote', 'openScreen', 'emergencyTitle', 'emergencyBody', 'emergencyBtn', 'seconds', 'chars', 'audioError', 'empty',
] as const;
export type AKey = (typeof keys)[number];

type Table = Record<AKey, string>;

const en: Table = {
  title: 'Blue Neighbor helper',
  homeLabel: 'Ask Blue Neighbor',
  homeSub: 'Speak or type a question',
  intro: 'Hi, I am your Blue Neighbor helper. Ask me where to find food, health care, rides, benefits, or help with this app. You can start with "Hi Blue Neighbor", but you do not have to.',
  privacy: 'Privacy: your voice or typed message is sent to an AI service only when you press Send or Stop and send (or a recording reaches 20 seconds). Your history, saved items and medicine reminders are never sent. The microphone is used only while you record.',
  notClinician: 'I am an AI helper, not a doctor or an emergency service. I share official directories, not a live search, and cannot confirm open hours or eligibility.',
  tapToSpeak: 'Tap to speak',
  speakHint: 'Up to 20 seconds. Press Stop and send when done. At 20 seconds it stops and sends automatically. Press Cancel to discard.',
  stopSend: 'Stop and send',
  cancel: 'Cancel',
  typeQuestion: 'Type a question',
  typePlaceholder: 'For example: where can I get free food?',
  send: 'Send',
  ready: 'Ready',
  listening: 'Listening',
  busy: 'Thinking',
  responded: 'Answer ready',
  error: 'Something went wrong',
  youSaid: 'You asked',
  answer: 'Answer',
  listen: 'Listen to answer',
  stopListen: 'Stop audio',
  loadingAudio: 'Preparing audio',
  retry: 'Try again',
  micDenied: 'Microphone permission was not given. You can type your question instead.',
  micUnsupported: 'Recording is not available here. Please type your question instead.',
  netError: 'Could not reach the helper. Nothing was answered. Please check your connection and try again.',
  tooLong: 'That recording is too large. Please try a shorter question.',
  opening: 'Opening',
  outside: 'Opens outside the app',
  outsideNote: 'Official information. Availability and eligibility can change; please confirm with them.',
  openScreen: 'Open',
  emergencyTitle: 'Emergency?',
  emergencyBody: 'If someone is in danger, call 911 yourself now. This helper will never call for you.',
  emergencyBtn: 'Emergency help',
  seconds: 'seconds',
  chars: 'characters',
  audioError: 'Could not play the answer audio. You can still read it.',
  empty: 'Your answer will appear here.',
};

const zhHant: Table = {
  title: '藍鄰小幫手', homeLabel: '問問藍鄰', homeSub: '說話或打字提問',
  intro: '你好，我是藍鄰小幫手。可以問我哪裡有食物、醫療、交通、福利，或如何使用本應用。可以先說「你好藍鄰」，但不是必須的。',
  privacy: '私隱：只有當你按「發送」或「停止並發送」（或錄音到 20 秒）時，你的語音或文字才會傳送到 AI 服務。不會上傳你的紀錄、收藏或用藥提醒。只在錄音時使用麥克風。',
  notClinician: '我是 AI 小幫手，不是醫生，也不是緊急服務。我提供官方名錄，不是即時搜尋，無法確認開放時間或資格。',
  tapToSpeak: '按一下說話', speakHint: '最多 20 秒，說完請按「停止並發送」。到 20 秒會自動停止並發送。按「取消」可刪除錄音。', stopSend: '停止並發送', cancel: '取消',
  typeQuestion: '打字提問', typePlaceholder: '例如：哪裡有免費食物？', send: '發送',
  ready: '準備好了', listening: '正在聽', busy: '正在思考', responded: '已有回答', error: '出了點問題',
  youSaid: '你的問題', answer: '回答', listen: '聽回答', stopListen: '停止播放', loadingAudio: '正在準備語音', retry: '再試一次',
  micDenied: '沒有麥克風權限。你可以改用打字提問。', micUnsupported: '這裡無法錄音，請改用打字提問。',
  netError: '無法連接小幫手，沒有得到回答。請檢查網絡後再試。', tooLong: '錄音太大，請說短一點。',
  opening: '正在打開', outside: '在應用外打開', outsideNote: '官方資訊。服務及資格可能改變，請向對方確認。', openScreen: '打開',
  emergencyTitle: '緊急情況？', emergencyBody: '如有人有危險，請立即自己撥打 911。小幫手不會替你撥打。', emergencyBtn: '緊急求助',
  seconds: '秒', chars: '字', audioError: '無法播放語音，你仍可閱讀回答。', empty: '回答會顯示在這裡。',
};

const zhHans: Table = {
  title: '蓝邻小帮手', homeLabel: '问问蓝邻', homeSub: '说话或打字提问',
  intro: '你好，我是蓝邻小帮手。可以问我哪里有食物、医疗、交通、福利，或如何使用本应用。可以先说“你好蓝邻”，但不是必须的。',
  privacy: '隐私：只有当你按“发送”或“停止并发送”（或录音到 20 秒）时，你的语音或文字才会发送到 AI 服务。不会上传你的记录、收藏或用药提醒。只在录音时使用麦克风。',
  notClinician: '我是 AI 小帮手，不是医生，也不是紧急服务。我提供官方名录，不是实时搜索，无法确认开放时间或资格。',
  tapToSpeak: '点一下说话', speakHint: '最多 20 秒，说完请按“停止并发送”。到 20 秒会自动停止并发送。按“取消”可删除录音。', stopSend: '停止并发送', cancel: '取消',
  typeQuestion: '打字提问', typePlaceholder: '例如：哪里有免费食物？', send: '发送',
  ready: '准备好了', listening: '正在听', busy: '正在思考', responded: '已有回答', error: '出了点问题',
  youSaid: '你的问题', answer: '回答', listen: '听回答', stopListen: '停止播放', loadingAudio: '正在准备语音', retry: '再试一次',
  micDenied: '没有麦克风权限。你可以改用打字提问。', micUnsupported: '这里无法录音，请改用打字提问。',
  netError: '无法连接小帮手，没有得到回答。请检查网络后再试。', tooLong: '录音太大，请说短一点。',
  opening: '正在打开', outside: '在应用外打开', outsideNote: '官方信息。服务及资格可能变化，请向对方确认。', openScreen: '打开',
  emergencyTitle: '紧急情况？', emergencyBody: '如有人有危险，请立即自己拨打 911。小帮手不会替你拨打。', emergencyBtn: '紧急求助',
  seconds: '秒', chars: '字', audioError: '无法播放语音，你仍可阅读回答。', empty: '回答会显示在这里。',
};

const es: Table = {
  title: 'Ayudante Blue Neighbor', homeLabel: 'Pregunte a Blue Neighbor', homeSub: 'Hable o escriba una pregunta',
  intro: 'Hola, soy su ayudante Blue Neighbor. Pregúnteme dónde hay comida, atención médica, transporte, beneficios o ayuda con esta app. Puede empezar con "Hola Blue Neighbor", pero no es necesario.',
  privacy: 'Privacidad: su voz o mensaje se envía a un servicio de IA solo cuando pulsa Enviar o Detener y enviar (o la grabación llega a 20 segundos). Nunca se envían su historial, guardados ni recordatorios de medicinas. El micrófono solo se usa mientras graba.',
  notClinician: 'Soy un ayudante de IA, no un médico ni un servicio de emergencia. Comparto directorios oficiales, no una búsqueda en vivo, y no puedo confirmar horarios ni elegibilidad.',
  tapToSpeak: 'Toque para hablar', speakHint: 'Hasta 20 segundos. Pulse Detener y enviar al terminar. A los 20 segundos se detiene y se envía automáticamente. Pulse Cancelar para descartar.', stopSend: 'Detener y enviar', cancel: 'Cancelar',
  typeQuestion: 'Escriba una pregunta', typePlaceholder: 'Por ejemplo: ¿dónde consigo comida gratis?', send: 'Enviar',
  ready: 'Listo', listening: 'Escuchando', busy: 'Pensando', responded: 'Respuesta lista', error: 'Algo salió mal',
  youSaid: 'Su pregunta', answer: 'Respuesta', listen: 'Escuchar respuesta', stopListen: 'Detener audio', loadingAudio: 'Preparando audio', retry: 'Intentar de nuevo',
  micDenied: 'No se dio permiso al micrófono. Puede escribir su pregunta.', micUnsupported: 'Aquí no se puede grabar. Escriba su pregunta, por favor.',
  netError: 'No se pudo conectar con el ayudante. No hubo respuesta. Revise su conexión e intente de nuevo.', tooLong: 'La grabación es demasiado grande. Intente una pregunta más corta.',
  opening: 'Abriendo', outside: 'Se abre fuera de la app', outsideNote: 'Información oficial. La disponibilidad y la elegibilidad pueden cambiar; confírmelas con ellos.', openScreen: 'Abrir',
  emergencyTitle: '¿Emergencia?', emergencyBody: 'Si alguien está en peligro, llame usted al 911 ahora. Este ayudante nunca llamará por usted.', emergencyBtn: 'Ayuda de emergencia',
  seconds: 'segundos', chars: 'caracteres', audioError: 'No se pudo reproducir el audio. Puede leer la respuesta.', empty: 'Su respuesta aparecerá aquí.',
};

const fr: Table = {
  title: 'Assistant Blue Neighbor', homeLabel: 'Demander à Blue Neighbor', homeSub: 'Parlez ou écrivez une question',
  intro: 'Bonjour, je suis votre assistant Blue Neighbor. Demandez-moi où trouver de la nourriture, des soins, du transport, des aides, ou de l’aide avec cette app. Vous pouvez commencer par « Bonjour Blue Neighbor », mais ce n’est pas obligatoire.',
  privacy: 'Confidentialité : votre voix ou votre message est envoyé à un service d’IA seulement quand vous appuyez sur Envoyer ou Arrêter et envoyer (ou quand l’enregistrement atteint 20 secondes). Votre historique, vos favoris et vos rappels de médicaments ne sont jamais envoyés. Le micro sert seulement pendant l’enregistrement.',
  notClinician: 'Je suis un assistant IA, pas un médecin ni un service d’urgence. Je partage des annuaires officiels, pas une recherche en direct, et je ne peux pas confirmer horaires ou éligibilité.',
  tapToSpeak: 'Touchez pour parler', speakHint: 'Jusqu’à 20 secondes. Appuyez sur Arrêter et envoyer à la fin. À 20 secondes, l’enregistrement s’arrête et s’envoie automatiquement. Appuyez sur Annuler pour l’effacer.', stopSend: 'Arrêter et envoyer', cancel: 'Annuler',
  typeQuestion: 'Écrire une question', typePlaceholder: 'Par exemple : où trouver de la nourriture gratuite ?', send: 'Envoyer',
  ready: 'Prêt', listening: 'J’écoute', busy: 'Je réfléchis', responded: 'Réponse prête', error: 'Un problème est survenu',
  youSaid: 'Votre question', answer: 'Réponse', listen: 'Écouter la réponse', stopListen: 'Arrêter l’audio', loadingAudio: 'Préparation de l’audio', retry: 'Réessayer',
  micDenied: 'Le micro n’est pas autorisé. Vous pouvez écrire votre question.', micUnsupported: 'L’enregistrement n’est pas possible ici. Écrivez votre question.',
  netError: 'Impossible de joindre l’assistant. Aucune réponse. Vérifiez votre connexion et réessayez.', tooLong: 'Enregistrement trop volumineux. Essayez une question plus courte.',
  opening: 'Ouverture', outside: 'S’ouvre hors de l’app', outsideNote: 'Information officielle. Disponibilité et éligibilité peuvent changer ; vérifiez auprès d’eux.', openScreen: 'Ouvrir',
  emergencyTitle: 'Urgence ?', emergencyBody: 'Si quelqu’un est en danger, appelez vous-même le 911 maintenant. Cet assistant n’appellera jamais pour vous.', emergencyBtn: 'Aide d’urgence',
  seconds: 'secondes', chars: 'caractères', audioError: 'Impossible de lire l’audio. Vous pouvez lire la réponse.', empty: 'Votre réponse apparaîtra ici.',
};

const it: Table = {
  title: 'Assistente Blue Neighbor', homeLabel: 'Chiedi a Blue Neighbor', homeSub: 'Parla o scrivi una domanda',
  intro: 'Ciao, sono il tuo assistente Blue Neighbor. Chiedimi dove trovare cibo, cure, trasporti, sussidi o aiuto con questa app. Puoi iniziare con "Ciao Blue Neighbor", ma non è necessario.',
  privacy: 'Privacy: la tua voce o il messaggio viene inviato a un servizio di IA solo quando premi Invia o Ferma e invia (o la registrazione arriva a 20 secondi). Cronologia, salvati e promemoria dei farmaci non vengono mai inviati. Il microfono si usa solo durante la registrazione.',
  notClinician: 'Sono un assistente IA, non un medico né un servizio di emergenza. Condivido elenchi ufficiali, non una ricerca in tempo reale, e non posso confermare orari o requisiti.',
  tapToSpeak: 'Tocca per parlare', speakHint: 'Fino a 20 secondi. Premi Ferma e invia quando hai finito. A 20 secondi si ferma e invia automaticamente. Premi Annulla per eliminare.', stopSend: 'Ferma e invia', cancel: 'Annulla',
  typeQuestion: 'Scrivi una domanda', typePlaceholder: 'Per esempio: dove trovo cibo gratis?', send: 'Invia',
  ready: 'Pronto', listening: 'In ascolto', busy: 'Sto pensando', responded: 'Risposta pronta', error: 'Qualcosa è andato storto',
  youSaid: 'La tua domanda', answer: 'Risposta', listen: 'Ascolta la risposta', stopListen: 'Ferma audio', loadingAudio: 'Preparo l’audio', retry: 'Riprova',
  micDenied: 'Permesso del microfono non concesso. Puoi scrivere la domanda.', micUnsupported: 'Qui non si può registrare. Scrivi la domanda, per favore.',
  netError: 'Impossibile raggiungere l’assistente. Nessuna risposta. Controlla la connessione e riprova.', tooLong: 'Registrazione troppo grande. Prova una domanda più breve.',
  opening: 'Apertura', outside: 'Si apre fuori dall’app', outsideNote: 'Informazione ufficiale. Disponibilità e requisiti possono cambiare; verifica con loro.', openScreen: 'Apri',
  emergencyTitle: 'Emergenza?', emergencyBody: 'Se qualcuno è in pericolo, chiama tu il 911 adesso. Questo assistente non chiamerà mai per te.', emergencyBtn: 'Aiuto di emergenza',
  seconds: 'secondi', chars: 'caratteri', audioError: 'Impossibile riprodurre l’audio. Puoi leggere la risposta.', empty: 'La risposta apparirà qui.',
};

const table: Record<Lang, Table> = { 'zh-Hant': zhHant, 'zh-Hans': zhHans, en, es, fr, it };

export function at(k: AKey, lang: Lang): string {
  return table[lang]?.[k] ?? en[k];
}
