import type { AnyLang } from "@/i18n/config";

/**
 * Interface strings for components shared by the English site and the language pilot.
 * The English values are exactly the texts the components showed before the pilot.
 */
export type Ui = {
  home: string;
  getQuote: string;
  whatsapp: string;
  // Yacht card
  cardGallery: string;
  cardFrom: string;
  perWeek: string;
  week: string;
  priceOnRequest: string;
  cabins: (n: string) => string;
  guests: (n: number) => string;
  cardCta: string;
  cardAlt: (name: string, type: string, port: string) => string;
  // Price box
  charterPrice: string;
  ratesDepend: (name: string) => string;
  getThePrice: string;
  month: string;
  season: string;
  per: (unit: string) => string;
  nights7: string;
  onRequest: string;
  priceNote: string;
  checkAvailability: string;
  included: string;
  extra: string;
  crew: string;
  cruisingFuel: string;
  portFeesTurkey: string;
  fuelAboveThat: string;
  portMarinaFees: string;
  foodDrinks: string;
  paidFromApa: string;
  apaPercent: (p: number) => string;
  apaOf: string;
  apaOnTop: string;
  // Money
  fxNote: (cur: string, date: string) => string;
  currency: string;
  contractEuro: string;
  // Gallery
  openGallery: string;
  openPhoto: (n: number) => string;
  photoN: (n: number) => string;
  photos: (n: number) => string;
  viewAll: (n: number) => string;
  galleryTitle: string;
  galleryNote: (n: number) => string;
  closeGallery: string;
  prevPhoto: string;
  nextPhoto: string;
  // Trust bar
  trust: { title: string; text: string }[];
  // Phone + consent
  countryCode: string;
  phonePlaceholder: string;
  consentLegend: string;
  consentText: string;
  privacyPolicy: string;
  iAgree: string;
  // Months for price tables (keys are the English labels stored in prices.json)
  months: Record<string, string>;
};

const en: Ui = {
  home: "Home",
  getQuote: "Get A Quote",
  whatsapp: "WhatsApp",
  cardGallery: "Gallery",
  cardFrom: "from",
  perWeek: "/ week",
  week: "week",
  priceOnRequest: "Price on request",
  cabins: (n) => `${n} cabins`,
  guests: (n) => `${n} guests`,
  cardCta: "View Yacht & Check Availability",
  cardAlt: (name, type, port) => `${name} ${type.toLowerCase()} in ${port}`,
  charterPrice: "Charter price",
  ratesDepend: (name) => `Rates for ${name} depend on the week. Send your dates and we reply with the exact price within 24 hours.`,
  getThePrice: "Get the price",
  month: "Month",
  season: "Season",
  per: (u) => `Per ${u}`,
  nights7: "7 nights",
  onRequest: "On request",
  priceNote: "Price for the whole yacht with crew, in euros.",
  checkAvailability: "Check availability",
  included: "Included:",
  extra: "Extra:",
  crew: "crew",
  cruisingFuel: "cruising fuel",
  portFeesTurkey: "port fees in Turkey (Göcek marina entry is often extra)",
  fuelAboveThat: "fuel above that",
  portMarinaFees: "port and marina fees",
  foodDrinks: "food and drinks",
  paidFromApa: ", paid from an ",
  apaPercent: (p) => ` of +${p}% of the charter fee`,
  apaOf: " of ",
  apaOnTop: " on top of the charter fee",
  fxNote: (cur, date) => `Prices marked ≈ are shown in ${cur} at the ECB rate of ${date} and are approximate. Contracts and payments are in euros.`,
  currency: "Currency",
  contractEuro: "contract price in euros",
  openGallery: "Open photo gallery",
  openPhoto: (n) => `Open photo ${n}`,
  photoN: (n) => `photo ${n}`,
  photos: (n) => `${n} photos`,
  viewAll: (n) => `View all ${n} photos`,
  galleryTitle: "Photo gallery",
  galleryNote: (n) => `${n} photos. Click any photo to see it full screen.`,
  closeGallery: "Close gallery",
  prevPhoto: "Previous photo",
  nextPhoto: "Next photo",
  trust: [
    { title: "Since 2011", text: "15 seasons of blue cruises" },
    { title: "Inspected yachts", text: "Every boat personally checked" },
    { title: "Reply in 24 hours", text: "Hand-picked options, fast" },
    { title: "Direct prices", text: "Real rates, extras listed" },
  ],
  countryCode: "Country code",
  phonePlaceholder: "Number without country code",
  consentLegend: "Privacy consent *",
  consentText:
    "By submitting this form, I agree to the processing of my personal data for the purpose of receiving information about yacht charter services. I confirm that I have read and accept the Privacy Policy and understand that my data will be handled in accordance with GDPR regulations. I acknowledge that submitting this form does not constitute a booking contract and all charters are subject to availability.",
  privacyPolicy: "Privacy Policy",
  iAgree: "I agree",
  months: {},
};

const de: Ui = {
  home: "Startseite",
  getQuote: "Angebot anfordern",
  whatsapp: "WhatsApp",
  cardGallery: "Galerie",
  cardFrom: "ab",
  perWeek: "/ Woche",
  week: "Woche",
  priceOnRequest: "Preis auf Anfrage",
  cabins: (n) => `${n} Kabinen`,
  guests: (n) => `${n} Gäste`,
  cardCta: "Yacht ansehen & Verfügbarkeit prüfen",
  cardAlt: (name, type, port) => `${type} ${name} in ${port}`,
  charterPrice: "Charterpreis",
  ratesDepend: (name) => `Der Preis für ${name} hängt von der Woche ab. Nennen Sie uns Ihre Daten, wir antworten innerhalb von 24 Stunden mit dem genauen Preis.`,
  getThePrice: "Preis anfragen",
  month: "Monat",
  season: "Saison",
  per: (u) => `Pro ${u}`,
  nights7: "7 Nächte",
  onRequest: "Auf Anfrage",
  priceNote: "Preis für die ganze Yacht mit Crew, in Euro. Der endgültige Preis hängt von Ihren Daten ab und steht in Ihrem Angebot.",
  checkAvailability: "Verfügbarkeit prüfen",
  included: "Inklusive:",
  extra: "Zusätzlich:",
  crew: "Crew",
  cruisingFuel: "Treibstoff für das Fahrtprogramm",
  portFeesTurkey: "Hafengebühren in der Türkei (Marina-Einfahrt in Göcek oft extra)",
  fuelAboveThat: "Treibstoff darüber hinaus",
  portMarinaFees: "Hafen- und Marinagebühren",
  foodDrinks: "Verpflegung und Getränke",
  paidFromApa: ", bezahlt aus einer ",
  apaPercent: (p) => ` von +${p} % des Charterpreises`,
  apaOf: " von ",
  apaOnTop: " zusätzlich zum Charterpreis",
  fxNote: (cur, date) => `Mit ≈ markierte Preise sind zum EZB-Kurs vom ${date} in ${cur} umgerechnet und nur ungefähr. Vertrag und Zahlung erfolgen in Euro.`,
  currency: "Währung",
  contractEuro: "Vertragspreis in Euro",
  openGallery: "Fotogalerie öffnen",
  openPhoto: (n) => `Foto ${n} öffnen`,
  photoN: (n) => `Foto ${n}`,
  photos: (n) => `${n} Fotos`,
  viewAll: (n) => `Alle ${n} Fotos ansehen`,
  galleryTitle: "Fotogalerie",
  galleryNote: (n) => `${n} Fotos. Klicken Sie auf ein Foto für die Vollbildansicht.`,
  closeGallery: "Galerie schließen",
  prevPhoto: "Vorheriges Foto",
  nextPhoto: "Nächstes Foto",
  trust: [
    { title: "Seit 2011", text: "15 Jahre Blaue Reisen" },
    { title: "Geprüfte Yachten", text: "Jedes Boot persönlich besichtigt" },
    { title: "Antwort in 24 Std.", text: "Handverlesene Angebote" },
    { title: "Direkte Preise", text: "Echte Preise, Extras genannt" },
  ],
  countryCode: "Ländervorwahl",
  phonePlaceholder: "Nummer ohne Ländervorwahl",
  consentLegend: "Einwilligung Datenschutz *",
  consentText:
    "Mit dem Absenden dieses Formulars willige ich ein, dass meine personenbezogenen Daten verarbeitet werden, um Informationen zu Yachtcharter-Leistungen zu erhalten. Ich bestätige, dass ich die Datenschutzerklärung gelesen habe und akzeptiere, und dass meine Daten gemäß DSGVO behandelt werden. Mir ist bekannt, dass diese Anfrage keinen Buchungsvertrag begründet und alle Charter von der Verfügbarkeit abhängen.",
  privacyPolicy: "Datenschutzerklärung",
  iAgree: "Ich stimme zu",
  months: { January: "Januar", February: "Februar", March: "März", April: "April", May: "Mai", June: "Juni", July: "Juli", August: "August", September: "September", October: "Oktober", November: "November", December: "Dezember" },
};

const it: Ui = {
  home: "Home",
  getQuote: "Richiedi preventivo",
  whatsapp: "WhatsApp",
  cardGallery: "Galleria",
  cardFrom: "da",
  perWeek: "/ settimana",
  week: "settimana",
  priceOnRequest: "Prezzo su richiesta",
  cabins: (n) => `${n} cabine`,
  guests: (n) => `${n} ospiti`,
  cardCta: "Vedi la barca e la disponibilità",
  cardAlt: (name, type, port) => `${type} ${name} a ${port}`,
  charterPrice: "Prezzo del noleggio",
  ratesDepend: (name) => `Il prezzo di ${name} dipende dalla settimana. Indicaci le date e ti rispondiamo entro 24 ore con il prezzo esatto.`,
  getThePrice: "Chiedi il prezzo",
  month: "Mese",
  season: "Stagione",
  per: (u) => `A ${u}`,
  nights7: "7 notti",
  onRequest: "Su richiesta",
  priceNote: "Prezzo per l'intera barca con equipaggio, in euro. Il prezzo finale dipende dalle date e lo confermiamo nella nostra offerta.",
  checkAvailability: "Verifica disponibilità",
  included: "Incluso:",
  extra: "Extra:",
  crew: "equipaggio",
  cruisingFuel: "carburante per la crociera",
  portFeesTurkey: "tasse portuali in Turchia (ingresso in marina a Göcek spesso extra)",
  fuelAboveThat: "carburante oltre tale importo",
  portMarinaFees: "tasse portuali e di marina",
  foodDrinks: "cibo e bevande",
  paidFromApa: ", pagati da un ",
  apaPercent: (p) => ` pari al +${p}% del noleggio`,
  apaOf: " di ",
  apaOnTop: " in aggiunta al noleggio",
  fxNote: (cur, date) => `I prezzi con ≈ sono convertiti in ${cur} al cambio BCE del ${date} e sono indicativi. Contratto e pagamenti sono in euro.`,
  currency: "Valuta",
  contractEuro: "prezzo contrattuale in euro",
  openGallery: "Apri la galleria fotografica",
  openPhoto: (n) => `Apri la foto ${n}`,
  photoN: (n) => `foto ${n}`,
  photos: (n) => `${n} foto`,
  viewAll: (n) => `Vedi tutte le ${n} foto`,
  galleryTitle: "Galleria fotografica",
  galleryNote: (n) => `${n} foto. Clicca su una foto per vederla a schermo intero.`,
  closeGallery: "Chiudi galleria",
  prevPhoto: "Foto precedente",
  nextPhoto: "Foto successiva",
  trust: [
    { title: "Dal 2011", text: "15 stagioni di crociere blu" },
    { title: "Barche ispezionate", text: "Ogni barca visitata di persona" },
    { title: "Risposta in 24 ore", text: "Proposte scelte a mano" },
    { title: "Prezzi diretti", text: "Tariffe reali, extra indicati" },
  ],
  countryCode: "Prefisso internazionale",
  phonePlaceholder: "Numero senza prefisso internazionale",
  consentLegend: "Consenso privacy *",
  consentText:
    "Inviando questo modulo acconsento al trattamento dei miei dati personali allo scopo di ricevere informazioni sui servizi di noleggio yacht. Confermo di aver letto e accettato l'Informativa sulla privacy e di sapere che i miei dati saranno trattati nel rispetto del GDPR. Sono consapevole che l'invio del modulo non costituisce un contratto di prenotazione e che ogni noleggio è soggetto a disponibilità.",
  privacyPolicy: "Informativa sulla privacy",
  iAgree: "Acconsento",
  months: { January: "Gennaio", February: "Febbraio", March: "Marzo", April: "Aprile", May: "Maggio", June: "Giugno", July: "Luglio", August: "Agosto", September: "Settembre", October: "Ottobre", November: "Novembre", December: "Dicembre" },
};

const es: Ui = {
  home: "Inicio",
  getQuote: "Pedir presupuesto",
  whatsapp: "WhatsApp",
  cardGallery: "Galería",
  cardFrom: "desde",
  perWeek: "/ semana",
  week: "semana",
  priceOnRequest: "Precio a consultar",
  cabins: (n) => `${n} camarotes`,
  guests: (n) => `${n} huéspedes`,
  cardCta: "Ver el barco y su disponibilidad",
  cardAlt: (name, type, port) => `${type} ${name} en ${port}`,
  charterPrice: "Precio del alquiler",
  ratesDepend: (name) => `El precio de ${name} depende de la semana. Envíanos tus fechas y te respondemos en 24 horas con el precio exacto.`,
  getThePrice: "Consultar precio",
  month: "Mes",
  season: "Temporada",
  per: (u) => `Por ${u}`,
  nights7: "7 noches",
  onRequest: "A consultar",
  priceNote: "Precio por el barco completo con tripulación, en euros. El precio final depende de tus fechas y te lo confirmamos en la oferta.",
  checkAvailability: "Ver disponibilidad",
  included: "Incluido:",
  extra: "Aparte:",
  crew: "tripulación",
  cruisingFuel: "combustible de navegación",
  portFeesTurkey: "tasas portuarias en Turquía (entrada en la marina de Göcek a menudo extra)",
  fuelAboveThat: "combustible por encima de esa cantidad",
  portMarinaFees: "tasas de puerto y marina",
  foodDrinks: "comida y bebida",
  paidFromApa: ", pagados de un ",
  apaPercent: (p) => ` del +${p} % del precio del alquiler`,
  apaOf: " de ",
  apaOnTop: " además del precio del alquiler",
  fxNote: (cur, date) => `Los precios con ≈ están convertidos a ${cur} al cambio del BCE del ${date} y son aproximados. Contrato y pagos en euros.`,
  currency: "Moneda",
  contractEuro: "precio de contrato en euros",
  openGallery: "Abrir la galería de fotos",
  openPhoto: (n) => `Abrir la foto ${n}`,
  photoN: (n) => `foto ${n}`,
  photos: (n) => `${n} fotos`,
  viewAll: (n) => `Ver las ${n} fotos`,
  galleryTitle: "Galería de fotos",
  galleryNote: (n) => `${n} fotos. Haz clic en una foto para verla a pantalla completa.`,
  closeGallery: "Cerrar galería",
  prevPhoto: "Foto anterior",
  nextPhoto: "Foto siguiente",
  trust: [
    { title: "Desde 2011", text: "15 temporadas de cruceros azules" },
    { title: "Barcos revisados", text: "Visitamos cada barco en persona" },
    { title: "Respuesta en 24 h", text: "Propuestas a tu medida" },
    { title: "Precios directos", text: "Tarifas reales, extras indicados" },
  ],
  countryCode: "Prefijo del país",
  phonePlaceholder: "Número sin prefijo del país",
  consentLegend: "Consentimiento de privacidad *",
  consentText:
    "Al enviar este formulario acepto el tratamiento de mis datos personales con el fin de recibir información sobre servicios de alquiler de yates. Confirmo que he leído y acepto la Política de privacidad y que mis datos se tratarán conforme al RGPD. Entiendo que el envío de este formulario no constituye un contrato de reserva y que todo alquiler está sujeto a disponibilidad.",
  privacyPolicy: "Política de privacidad",
  iAgree: "Acepto",
  months: { January: "Enero", February: "Febrero", March: "Marzo", April: "Abril", May: "Mayo", June: "Junio", July: "Julio", August: "Agosto", September: "Septiembre", October: "Octubre", November: "Noviembre", December: "Diciembre" },
};

export const UI: Record<AnyLang, Ui> = { en, de, it, es };
export const ui = (lang: AnyLang = "en") => UI[lang];

/** Month or season label from prices.json in the page language ("May", "July–August" …). */
export const monthLabel = (label: string, lang: AnyLang) => {
  const m = UI[lang].months;
  return label.replace(/[A-Z][a-z]+/g, (w) => m[w] ?? w);
};

/** Whole euros in the page language: €14,700 (en), 14.700 € (de, it, es). */
export function euroIn(n: number, lang: AnyLang = "en") {
  if (lang === "en") return `€${n.toLocaleString("en-US")}`;
  // es-ES leaves four-digit numbers ungrouped (4700); group them like the other languages for a consistent table.
  return `${n.toLocaleString("de-DE")} €`;
}
