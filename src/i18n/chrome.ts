import type { Lang } from "@/i18n/config";

/** Header, footer and other page-frame texts of the German, Italian and Spanish pages. */
export type Chrome = {
  nav: { home: string; turkey: string; gulet: string; ports: string; low: string; whatis: string };
  menu: string;
  language: string;
  footerAbout: string;
  footerPages: string;
  footerPorts: string;
  footerBoats: string;
  englishSite: string;
  englishSiteText: string;
  licence: string;
  rights: string;
  owner: string;
  waText: string;
  waLabel: string;
  brokerQuote: string;
  brokerLine: string;
  brokerReply: string;
  brokerLangs: string;
  brokerAsk: (name: string) => string;
  brokerSince: string;
  brokerTitle: string;
};

export const CHROME: Record<Lang, Chrome> = {
  de: {
    nav: { home: "Startseite", turkey: "Blaue Reise Türkei", gulet: "Gulet mieten", ports: "Häfen", low: "Nebensaison", whatis: "Was ist eine Blaue Reise?" },
    menu: "Menü öffnen",
    language: "Sprache",
    footerAbout: "Ihr Yachtcharter-Vermittler und Ortskenner an der türkischen Küste seit 2011. Blaue Reisen mit privater Gulet und Crew ab Bodrum, Marmaris, Fethiye und Göcek.",
    footerPages: "Blaue Reise planen",
    footerPorts: "Abfahrtshäfen",
    footerBoats: "Yachten",
    englishSite: "English website",
    englishSiteText: "Mehr Boote, Routen und Ziele in Griechenland und Kroatien finden Sie auf unserer englischen Website.",
    licence: "Lizenziertes TÜRSAB-Reisebüro · Lizenz Nr.",
    rights: "Alle Rechte vorbehalten.",
    owner: "Betreiber dieser Website ist",
    waText: "Hallo ebluecruise.com, ich hätte gern Informationen zu einer Blauen Reise.",
    waLabel: "Per WhatsApp schreiben",
    brokerQuote: "„Ich kenne diese Buchten, Kapitäne und Crews persönlich. Nennen Sie mir Ihre Reisedaten und Ihre Gruppe, und ich suche die passende Yacht für Sie aus.“",
    brokerLine: "ebluecruise.com · seit 2011",
    brokerReply: "Antwort innerhalb von 24 Stunden",
    brokerLangs: "Englisch, Türkisch · Anfragen auf Deutsch willkommen",
    brokerAsk: (n) => `Angebot von ${n} anfordern`,
    brokerSince: "seit",
    brokerTitle: "Senior Yachtcharter-Makler",
  },
  it: {
    nav: { home: "Home", turkey: "Crociera in caicco Turchia", gulet: "Noleggio caicco", ports: "Porti", low: "Bassa stagione", whatis: "Cos'è la crociera blu?" },
    menu: "Apri il menu",
    language: "Lingua",
    footerAbout: "Broker di yacht charter ed esperti locali della costa turca dal 2011. Crociere in caicco privato con equipaggio da Bodrum, Marmaris, Fethiye e Göcek.",
    footerPages: "Organizza la crociera",
    footerPorts: "Porti di partenza",
    footerBoats: "Barche",
    englishSite: "English website",
    englishSiteText: "Altre barche, itinerari e destinazioni in Grecia e Croazia sono sul nostro sito in inglese.",
    licence: "Agenzia di viaggi autorizzata TÜRSAB · Licenza n.",
    rights: "Tutti i diritti riservati.",
    owner: "Questo sito è di proprietà di",
    waText: "Buongiorno ebluecruise.com, vorrei informazioni su una crociera in caicco.",
    waLabel: "Scrivici su WhatsApp",
    brokerQuote: "«Conosco di persona queste baie, i capitani e gli equipaggi. Dimmi le tue date e chi viaggia con te, e scelgo io la barca giusta per voi.»",
    brokerLine: "ebluecruise.com · dal 2011",
    brokerReply: "Risposta entro 24 ore",
    brokerLangs: "Inglese, turco · richieste in italiano benvenute",
    brokerAsk: (n) => `Chiedi un preventivo a ${n}`,
    brokerSince: "dal",
    brokerTitle: "Senior Yacht Charter Broker",
  },
  es: {
    nav: { home: "Inicio", turkey: "Crucero en goleta por Turquía", gulet: "Alquiler de goleta", ports: "Puertos", low: "Temporada baja", whatis: "¿Qué es un crucero azul?" },
    menu: "Abrir el menú",
    language: "Idioma",
    footerAbout: "Brókers de alquiler de yates y expertos locales en la costa turca desde 2011. Cruceros en goleta privada con tripulación desde Bodrum, Marmaris, Fethiye y Göcek.",
    footerPages: "Planifica tu crucero",
    footerPorts: "Puertos de salida",
    footerBoats: "Barcos",
    englishSite: "English website",
    englishSiteText: "En nuestra web en inglés encontrarás más barcos, rutas y destinos en Grecia y Croacia.",
    licence: "Agencia de viajes con licencia TÜRSAB · Licencia n.º",
    rights: "Todos los derechos reservados.",
    owner: "Este sitio web pertenece a",
    waText: "Hola ebluecruise.com, quisiera información sobre un crucero en goleta.",
    waLabel: "Escríbenos por WhatsApp",
    brokerQuote: "«Conozco en persona estas calas, a los capitanes y a las tripulaciones. Dime tus fechas y quién viaja contigo, y elijo el barco adecuado para vosotros.»",
    brokerLine: "ebluecruise.com · desde 2011",
    brokerReply: "Respuesta en menos de 24 horas",
    brokerLangs: "Inglés, turco · consultas en español bienvenidas",
    brokerAsk: (n) => `Pide presupuesto a ${n}`,
    brokerSince: "desde",
    brokerTitle: "Senior Yacht Charter Broker",
  },
};
