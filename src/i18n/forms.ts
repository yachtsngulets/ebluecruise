import type { AnyLang } from "@/i18n/config";

/**
 * Quote form texts. Option values stay English (they reach the office email as they are);
 * only the labels the visitor sees are translated.
 */
export type FormText = {
  thanks: (first: string) => string;
  thanksText: (broker: string) => string;
  almost: string;
  almostText: (broker: string, email: string) => string;
  sendWhatsapp: string;
  waIntro: (broker: string) => string;
  askingAbout: string;
  where: string;
  chooseDest: string;
  boatType: string;
  anyType: string;
  from: string;
  to: string;
  flexible: string;
  guests: string;
  guestsPh: string;
  budget: string;
  chooseRange: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  messagePh: string;
  sending: string;
  submit: string;
  small: string;
  replyNote?: string;
  destinations: Record<string, string>;
  boatTypes: Record<string, string>;
  budgets: Record<string, string>;
  errors: { name: string; email: string; phone: string; consent: string; dates: string };
};

export const DESTINATIONS = ["Turkey (Bodrum)", "Turkey (Marmaris)", "Turkey (Fethiye / Göcek)", "Greek Islands", "Croatia", "Not sure yet"];
export const BOAT_TYPES = ["Gulet", "Motorsailer", "Motor Yacht", "Trawler", "Catamaran", "Bareboat", "Cabin Charter", "Not sure yet"];
export const BUDGETS = ["Up to €10,000 / week", "€10,000 – €25,000 / week", "€25,000 – €50,000 / week", "€50,000+ / week", "Prefer not to say"];

const en: FormText = {
  thanks: (f) => `Thank you, ${f}!`,
  thanksText: (b) => `${b} will reply within 24 hours with hand-picked yacht options and prices. For a faster answer, message us on WhatsApp.`,
  almost: "Almost there: one tap to send",
  almostText: (b, e) => `Tap the button below to send your request on WhatsApp. Your details are already filled in, and ${b} usually replies within the hour. You can also write to ${e}.`,
  sendWhatsapp: "Send via WhatsApp",
  waIntro: (b) => `Hello ${b}, I would like a quote for a blue cruise.`,
  askingAbout: "You are asking about",
  where: "Where would you like to sail?",
  chooseDest: "Choose a destination",
  boatType: "Boat type",
  anyType: "Any boat type",
  from: "From",
  to: "To",
  flexible: "My dates are flexible",
  guests: "Number of guests",
  guestsPh: "e.g. 8",
  budget: "Budget (optional)",
  chooseRange: "Choose a range",
  name: "Your name *",
  email: "Email *",
  phone: "WhatsApp phone number *",
  message: "Anything else? (optional)",
  messagePh: "Occasion, children on board, food wishes, route ideas…",
  sending: "Sending…",
  submit: "Get My Free Quote",
  small: "Free and without obligation. We never share your details.",
  destinations: {},
  boatTypes: {},
  budgets: {},
  errors: {
    name: "Please tell us your name.",
    email: "Please enter a valid email address.",
    phone: "Please enter your WhatsApp phone number.",
    consent: "Please tick the privacy consent box to send your request.",
    dates: "The end date is before the start date.",
  },
};

const de: FormText = {
  thanks: (f) => `Vielen Dank, ${f}!`,
  thanksText: (b) => `${b} meldet sich innerhalb von 24 Stunden mit handverlesenen Yachten und Preisen. Noch schneller geht es per WhatsApp.`,
  almost: "Fast geschafft: ein Klick zum Senden",
  almostText: (b, e) => `Tippen Sie unten, um Ihre Anfrage per WhatsApp zu senden. Ihre Angaben sind schon eingetragen, und ${b} antwortet meist innerhalb einer Stunde. Sie können auch an ${e} schreiben.`,
  sendWhatsapp: "Per WhatsApp senden",
  waIntro: (b) => `Hallo ${b}, ich hätte gern ein Angebot für eine Blaue Reise.`,
  askingAbout: "Ihre Anfrage betrifft",
  where: "Wo möchten Sie segeln?",
  chooseDest: "Reiseziel wählen",
  boatType: "Bootstyp",
  anyType: "Egal welcher Bootstyp",
  from: "Von",
  to: "Bis",
  flexible: "Meine Reisedaten sind flexibel",
  guests: "Anzahl der Gäste",
  guestsPh: "z. B. 8",
  budget: "Budget (optional)",
  chooseRange: "Bereich wählen",
  name: "Ihr Name *",
  email: "E-Mail *",
  phone: "WhatsApp-Telefonnummer *",
  message: "Noch etwas? (optional)",
  messagePh: "Anlass, Kinder an Bord, Essenswünsche, Routenideen …",
  sending: "Wird gesendet …",
  submit: "Kostenloses Angebot anfordern",
  small: "Kostenlos und unverbindlich. Wir geben Ihre Daten niemals weiter.",
  replyNote: "Sie können gern auf Deutsch schreiben. Unser Team antwortet auf Deutsch oder Englisch.",
  destinations: { "Turkey (Bodrum)": "Türkei (Bodrum)", "Turkey (Marmaris)": "Türkei (Marmaris)", "Turkey (Fethiye / Göcek)": "Türkei (Fethiye / Göcek)", "Greek Islands": "Griechische Inseln", Croatia: "Kroatien", "Not sure yet": "Noch offen" },
  boatTypes: { Gulet: "Gulet", Motorsailer: "Motorsegler", "Motor Yacht": "Motoryacht", Trawler: "Trawler-Yacht", Catamaran: "Katamaran", Bareboat: "Bareboat (ohne Crew)", "Cabin Charter": "Kabinencharter", "Not sure yet": "Noch offen" },
  budgets: { "Up to €10,000 / week": "Bis 10.000 € / Woche", "€10,000 – €25,000 / week": "10.000 – 25.000 € / Woche", "€25,000 – €50,000 / week": "25.000 – 50.000 € / Woche", "€50,000+ / week": "Über 50.000 € / Woche", "Prefer not to say": "Keine Angabe" },
  errors: {
    name: "Bitte nennen Sie uns Ihren Namen.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    phone: "Bitte geben Sie Ihre WhatsApp-Telefonnummer ein.",
    consent: "Bitte setzen Sie das Häkchen bei der Datenschutz-Einwilligung.",
    dates: "Das Enddatum liegt vor dem Startdatum.",
  },
};

const it: FormText = {
  thanks: (f) => `Grazie, ${f}!`,
  thanksText: (b) => `${b} ti risponderà entro 24 ore con barche scelte per te e i relativi prezzi. Per una risposta più rapida scrivici su WhatsApp.`,
  almost: "Ci siamo quasi: un tocco per inviare",
  almostText: (b, e) => `Tocca il pulsante qui sotto per inviare la richiesta su WhatsApp. I tuoi dati sono già inseriti e di solito ${b} risponde entro un'ora. Puoi anche scrivere a ${e}.`,
  sendWhatsapp: "Invia con WhatsApp",
  waIntro: (b) => `Buongiorno ${b}, vorrei un preventivo per una crociera in caicco.`,
  askingAbout: "La tua richiesta riguarda",
  where: "Dove vorresti navigare?",
  chooseDest: "Scegli una destinazione",
  boatType: "Tipo di barca",
  anyType: "Qualsiasi tipo di barca",
  from: "Dal",
  to: "Al",
  flexible: "Le mie date sono flessibili",
  guests: "Numero di ospiti",
  guestsPh: "es. 8",
  budget: "Budget (facoltativo)",
  chooseRange: "Scegli una fascia",
  name: "Nome e cognome *",
  email: "Email *",
  phone: "Numero di telefono WhatsApp *",
  message: "Altro da aggiungere? (facoltativo)",
  messagePh: "Occasione, bambini a bordo, preferenze alimentari, idee di itinerario…",
  sending: "Invio in corso…",
  submit: "Ricevi il preventivo gratuito",
  small: "Gratuito e senza impegno. Non cediamo mai i tuoi dati.",
  replyNote: "Puoi scriverci in italiano. Il nostro team risponde in italiano o in inglese.",
  destinations: { "Turkey (Bodrum)": "Turchia (Bodrum)", "Turkey (Marmaris)": "Turchia (Marmaris)", "Turkey (Fethiye / Göcek)": "Turchia (Fethiye / Göcek)", "Greek Islands": "Isole greche", Croatia: "Croazia", "Not sure yet": "Non ho ancora deciso" },
  boatTypes: { Gulet: "Caicco", Motorsailer: "Motorsailer", "Motor Yacht": "Yacht a motore", Trawler: "Trawler", Catamaran: "Catamarano", Bareboat: "Bareboat (senza equipaggio)", "Cabin Charter": "Crociera in cabina", "Not sure yet": "Non ho ancora deciso" },
  budgets: { "Up to €10,000 / week": "Fino a 10.000 € / settimana", "€10,000 – €25,000 / week": "10.000 – 25.000 € / settimana", "€25,000 – €50,000 / week": "25.000 – 50.000 € / settimana", "€50,000+ / week": "Oltre 50.000 € / settimana", "Prefer not to say": "Preferisco non dirlo" },
  errors: {
    name: "Indica il tuo nome.",
    email: "Inserisci un indirizzo email valido.",
    phone: "Inserisci il tuo numero di telefono WhatsApp.",
    consent: "Spunta la casella del consenso privacy per inviare la richiesta.",
    dates: "La data di fine è precedente a quella di inizio.",
  },
};

const es: FormText = {
  thanks: (f) => `¡Gracias, ${f}!`,
  thanksText: (b) => `${b} te responderá en 24 horas con barcos elegidos para ti y sus precios. Si quieres una respuesta más rápida, escríbenos por WhatsApp.`,
  almost: "Casi listo: un toque para enviar",
  almostText: (b, e) => `Pulsa el botón de abajo para enviar tu solicitud por WhatsApp. Tus datos ya están escritos y ${b} suele responder en menos de una hora. También puedes escribir a ${e}.`,
  sendWhatsapp: "Enviar por WhatsApp",
  waIntro: (b) => `Hola ${b}, quisiera un presupuesto para un crucero en goleta.`,
  askingAbout: "Tu consulta es sobre",
  where: "¿Dónde te gustaría navegar?",
  chooseDest: "Elige un destino",
  boatType: "Tipo de barco",
  anyType: "Cualquier tipo de barco",
  from: "Desde",
  to: "Hasta",
  flexible: "Mis fechas son flexibles",
  guests: "Número de personas",
  guestsPh: "p. ej. 8",
  budget: "Presupuesto (opcional)",
  chooseRange: "Elige una franja",
  name: "Tu nombre *",
  email: "Email *",
  phone: "Teléfono de WhatsApp *",
  message: "¿Algo más? (opcional)",
  messagePh: "Ocasión especial, niños a bordo, preferencias de comida, ideas de ruta…",
  sending: "Enviando…",
  submit: "Quiero mi presupuesto gratis",
  small: "Gratis y sin compromiso. Nunca compartimos tus datos.",
  replyNote: "Puedes escribirnos en español. Nuestro equipo responde en español o en inglés.",
  destinations: { "Turkey (Bodrum)": "Turquía (Bodrum)", "Turkey (Marmaris)": "Turquía (Marmaris)", "Turkey (Fethiye / Göcek)": "Turquía (Fethiye / Göcek)", "Greek Islands": "Islas griegas", Croatia: "Croacia", "Not sure yet": "Aún no lo sé" },
  boatTypes: { Gulet: "Goleta (gulet)", Motorsailer: "Motovelero", "Motor Yacht": "Yate a motor", Trawler: "Trawler", Catamaran: "Catamarán", Bareboat: "Sin tripulación (bareboat)", "Cabin Charter": "Crucero por camarotes", "Not sure yet": "Aún no lo sé" },
  budgets: { "Up to €10,000 / week": "Hasta 10.000 € / semana", "€10,000 – €25,000 / week": "10.000 – 25.000 € / semana", "€25,000 – €50,000 / week": "25.000 – 50.000 € / semana", "€50,000+ / week": "Más de 50.000 € / semana", "Prefer not to say": "Prefiero no decirlo" },
  errors: {
    name: "Indícanos tu nombre.",
    email: "Escribe una dirección de email válida.",
    phone: "Escribe tu número de teléfono de WhatsApp.",
    consent: "Marca la casilla de consentimiento de privacidad para enviar tu solicitud.",
    dates: "La fecha de fin es anterior a la de inicio.",
  },
};

export const FORMS: Record<AnyLang, FormText> = { en, de, it, es };
