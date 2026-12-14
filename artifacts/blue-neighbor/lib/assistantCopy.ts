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
  intro: 'Ask me about food, health care, rides, benefits, or this app.',
  privacy: 'Privacy: Sent to AI only when you tap Send or Stop (max 20s). Saved items and reminders stay on your device.',
  notClinician: 'AI helper only — not a doctor or emergency service. Call 911 for emergencies.',
  tapToSpeak: 'Tap to speak',
  speakHint: 'Up to 20s. Tap Stop and send when done, or Cancel to discard.',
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
  intro: '問我食物、醫療、交通、福利或本應用用法。',
  privacy: '私隱：只在按「發送」或「停止」時傳給 AI（最多 20 秒）。收藏與提醒留在您的裝置。',
  notClinician: '這是 AI 小幫手，不是醫生，也不是緊急服務。緊急請撥 911。',
  tapToSpeak: '按一下說話', speakHint: '最多 20 秒，說完按「停止並發送」，或按「取消」。', stopSend: '停止並發送', cancel: '取消',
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
  intro: '问我食物、医疗、交通、福利或本应用用法。',
  privacy: '隐私：只在按“发送”或“停止”时传给 AI（最多 20 秒）。收藏与提醒留在您的设备。',
  notClinician: '这是 AI 小帮手，不是医生，也不是紧急服务。紧急请拨 911。',
  tapToSpeak: '点一下说话', speakHint: '最多 20 秒，说完按“停止并发送”，或按“取消”。', stopSend: '停止并发送', cancel: '取消',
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
  intro: 'Pregúnteme sobre comida, salud, transporte, beneficios o esta app.',
  privacy: 'Privacidad: Se envía a la IA solo al pulsar Enviar o Detener (máx. 20 s). Sus guardados y recordatorios quedan en su dispositivo.',
  notClinician: 'Solo un ayudante de IA — no es un médico ni un servicio de emergencia. Llame al 911 en emergencias.',
  tapToSpeak: 'Toque para hablar', speakHint: 'Hasta 20 s. Pulse Detener y enviar al terminar, o Cancelar.', stopSend: 'Detener y enviar', cancel: 'Cancelar',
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
  intro: 'Demandez-moi où trouver nourriture, soins, transport, aides ou aide sur cette app.',
  privacy: 'Confidentialité : envoyé à l’IA seulement en appuyant sur Envoyer ou Arrêter (max 20 s). Favoris et rappels restent sur votre appareil.',
  notClinician: 'Assistant IA uniquement — pas un médecin ni un service d’urgence. Appelez le 911 en urgence.',
  tapToSpeak: 'Touchez pour parler', speakHint: 'Jusqu’à 20 s. Appuyez sur Arrêter et envoyer ou Annuler.', stopSend: 'Arrêter et envoyer', cancel: 'Annuler',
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
  intro: 'Chiedimi di cibo, cure, trasporti, sussidi o uso di questa app.',
  privacy: 'Privacy: inviato all’IA solo quando premi Invia o Ferma (max 20 s). Salvati e promemoria restano sul dispositivo.',
  notClinician: 'Solo assistente IA — non è un medico né un servizio di emergenza. Chiama il 911 in emergenza.',
  tapToSpeak: 'Tocca per parlare', speakHint: 'Fino a 20 s. Premi Ferma e invia o Annulla.', stopSend: 'Ferma e invia', cancel: 'Annulla',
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
