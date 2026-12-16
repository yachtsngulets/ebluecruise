import type { BestFor } from "@/lib/best-for";
import type { AnyLang } from "@/i18n/config";

/** Strings for the boat page layout (section tabs, hero chips, broker row, "best for" section) in every page language. */
type BoatPageText = {
  tabs: { photos: string; overview: string; prices: string; included: string; cabins: string; specs: string; faq: string };
  sectionsNav: string;
  crew: (n: number) => string;
  guests: (n: number) => string;
  cabins: (label: string) => string;
  bestForH: (name: string) => string;
  bestFor: (b: BestFor) => string;
  brokerLine: (first: string) => string;
  brokerSub: string;
  call: string;
};

const en: BoatPageText = {
  tabs: { photos: "Photos", overview: "Overview", prices: "Prices", included: "Included", cabins: "Cabins", specs: "Specs", faq: "FAQ" },
  sectionsNav: "Page sections",
  crew: (n) => `${n} crew`,
  guests: (n) => `${n} guests`,
  cabins: (l) => `${l} cabins`,
  bestForH: (name) => `Who ${name} is best for`,
  bestFor: (b) => {
    switch (b.k) {
      case "group":
        return {
          small: "A couple or a small family who want a whole boat to themselves",
          mid: `Two families or a group of friends, up to ${b.guests} guests`,
          large: `Several families or friends travelling together, up to ${b.guests} guests`,
          xl: `Big groups of up to ${b.guests}: family reunions, celebrations and company trips`,
        }[b.size];
      case "twoMasters":
        return "Two couples or two families who each want a master cabin";
      case "jacuzzi":
        return "Guests who want a jacuzzi on deck between swims";
      case "style":
        return (
          {
            gulet: "Slow days at anchor, swim stops and long lunches on deck",
            motorsailer: "Sailing on breezy days with the space and comfort of a larger yacht",
            trawler: "A calm, steady ride with plenty of shaded deck space",
            "motor-yacht": "Seeing more bays and islands in a week, at a higher cruising speed",
            catamaran: "Families who want a stable boat and lots of space on deck",
            bareboat: "Experienced sailors with a licence who want to skipper the boat themselves",
          } as Record<string, string>
        )[b.category] ?? "A private blue cruise at your own pace";
      case "area":
        return (
          {
            bodrum: "Exploring the Gulf of Gökova and the nearby Greek islands",
            marmaris: "The quiet bays of the Bozburun peninsula and the Gulf of Hisarönü",
            fethiye: "The Twelve Islands, Butterfly Valley and the Lycian coast",
            gocek: "The Twelve Islands of Göcek and the sheltered bays around Fethiye",
            bozburun: "Bozburun's quiet coves and an easy hop to Symi",
            split: "Island hopping to Hvar, Vis, Brač and the Dalmatian islands",
            rhodes: "The Dodecanese islands around Rhodes, such as Symi and Tilos",
            kos: "Kos and the Dodecanese islands such as Kalymnos and Nisyros",
            athens: "The Saronic and Cyclades islands, a short sail from Athens",
          } as Record<string, string>
        )[b.port] ?? "";
    }
  },
  brokerLine: (first) => `${first} replies to you personally`,
  brokerSub: "Yacht charter broker since 2011",
  call: "Call",
};

const de: BoatPageText = {
  tabs: { photos: "Fotos", overview: "Überblick", prices: "Preise", included: "Inklusive", cabins: "Kabinen", specs: "Technik", faq: "FAQ" },
  sectionsNav: "Abschnitte",
  crew: (n) => `${n} Crew`,
  guests: (n) => `${n} Gäste`,
  cabins: (l) => `${l} Kabinen`,
  bestForH: (name) => `Für wen die ${name} ideal ist`,
  bestFor: (b) => {
    switch (b.k) {
      case "group":
        return {
          small: "Paare oder kleine Familien, die ein ganzes Boot für sich wollen",
          mid: `Zwei Familien oder Freunde, bis zu ${b.guests} Gäste`,
          large: `Mehrere Familien oder Freunde zusammen, bis zu ${b.guests} Gäste`,
          xl: `Große Gruppen bis ${b.guests} Personen: Familientreffen, Feiern und Firmenreisen`,
        }[b.size];
      case "twoMasters":
        return "Zwei Paare oder zwei Familien, die jeweils eine Masterkabine möchten";
      case "jacuzzi":
        return "Gäste, die zwischen dem Baden einen Whirlpool an Deck möchten";
      case "style":
        return (
          {
            gulet: "Ruhige Tage vor Anker, Badestopps und lange Mittagessen an Deck",
            motorsailer: "Segeln bei gutem Wind mit dem Platz und Komfort einer größeren Yacht",
            trawler: "Ruhige, gleichmäßige Fahrt mit viel schattigem Deck",
            "motor-yacht": "Mehr Buchten und Inseln in einer Woche, mit höherer Reisegeschwindigkeit",
          } as Record<string, string>
        )[b.category] ?? "Eine private Blaue Reise in Ihrem eigenen Tempo";
      case "area":
        return (
          {
            bodrum: "Der Golf von Gökova und die nahen griechischen Inseln",
            marmaris: "Die stillen Buchten der Bozburun-Halbinsel und der Golf von Hisarönü",
            fethiye: "Die Zwölf Inseln, das Schmetterlingstal und die lykische Küste",
            gocek: "Die Zwölf Inseln von Göcek und die geschützten Buchten um Fethiye",
          } as Record<string, string>
        )[b.port] ?? "";
    }
  },
  brokerLine: (first) => `${first} antwortet Ihnen persönlich`,
  brokerSub: "Yachtcharter-Makler seit 2011",
  call: "Anrufen",
};

const it: BoatPageText = {
  tabs: { photos: "Foto", overview: "Panoramica", prices: "Prezzi", included: "Incluso", cabins: "Cabine", specs: "Scheda", faq: "FAQ" },
  sectionsNav: "Sezioni della pagina",
  crew: (n) => `${n} di equipaggio`,
  guests: (n) => `${n} ospiti`,
  cabins: (l) => `${l} cabine`,
  bestForH: (name) => `Per chi è ideale ${name}`,
  bestFor: (b) => {
    switch (b.k) {
      case "group":
        return {
          small: "Coppie o piccole famiglie che vogliono una barca tutta per sé",
          mid: `Due famiglie o un gruppo di amici, fino a ${b.guests} ospiti`,
          large: `Più famiglie o amici in viaggio insieme, fino a ${b.guests} ospiti`,
          xl: `Grandi gruppi fino a ${b.guests} persone: riunioni di famiglia, feste e viaggi aziendali`,
        }[b.size];
      case "twoMasters":
        return "Due coppie o due famiglie che vogliono ciascuna una cabina master";
      case "jacuzzi":
        return "Chi desidera una jacuzzi in coperta tra un bagno e l'altro";
      case "style":
        return (
          {
            gulet: "Giornate lente all'ancora, soste per il bagno e lunghi pranzi in coperta",
            motorsailer: "Vela nei giorni di vento con lo spazio e il comfort di uno yacht più grande",
            trawler: "Navigazione calma e stabile con tanto spazio all'ombra",
            "motor-yacht": "Più baie e isole in una settimana, a una velocità di crociera maggiore",
          } as Record<string, string>
        )[b.category] ?? "Una crociera blu privata con i vostri ritmi";
      case "area":
        return (
          {
            bodrum: "Il Golfo di Gökova e le vicine isole greche",
            marmaris: "Le baie tranquille della penisola di Bozburun e il Golfo di Hisarönü",
            fethiye: "Le Dodici Isole, la Valle delle Farfalle e la costa licia",
            gocek: "Le Dodici Isole di Göcek e le baie riparate intorno a Fethiye",
          } as Record<string, string>
        )[b.port] ?? "";
    }
  },
  brokerLine: (first) => `${first} vi risponde personalmente`,
  brokerSub: "Broker di yacht charter dal 2011",
  call: "Chiama",
};

const es: BoatPageText = {
  tabs: { photos: "Fotos", overview: "Resumen", prices: "Precios", included: "Incluido", cabins: "Camarotes", specs: "Ficha", faq: "FAQ" },
  sectionsNav: "Secciones de la página",
  crew: (n) => `${n} tripulantes`,
  guests: (n) => `${n} huéspedes`,
  cabins: (l) => `${l} camarotes`,
  bestForH: (name) => `Para quién es ideal ${name}`,
  bestFor: (b) => {
    switch (b.k) {
      case "group":
        return {
          small: "Parejas o familias pequeñas que quieren un barco solo para ellas",
          mid: `Dos familias o un grupo de amigos, hasta ${b.guests} huéspedes`,
          large: `Varias familias o amigos que viajan juntos, hasta ${b.guests} huéspedes`,
          xl: `Grupos grandes de hasta ${b.guests} personas: reuniones familiares, celebraciones y viajes de empresa`,
        }[b.size];
      case "twoMasters":
        return "Dos parejas o dos familias que quieren cada una un camarote principal";
      case "jacuzzi":
        return "Quien quiere un jacuzzi en cubierta entre baño y baño";
      case "style":
        return (
          {
            gulet: "Días tranquilos fondeados, paradas para nadar y largas comidas en cubierta",
            motorsailer: "Navegar a vela los días de viento con el espacio y la comodidad de un yate más grande",
            trawler: "Una navegación tranquila y estable con mucha cubierta a la sombra",
            "motor-yacht": "Ver más calas e islas en una semana, a mayor velocidad de crucero",
          } as Record<string, string>
        )[b.category] ?? "Un crucero azul privado a tu ritmo";
      case "area":
        return (
          {
            bodrum: "El golfo de Gökova y las islas griegas cercanas",
            marmaris: "Las calas tranquilas de la península de Bozburun y el golfo de Hisarönü",
            fethiye: "Las Doce Islas, el Valle de las Mariposas y la costa licia",
            gocek: "Las Doce Islas de Göcek y las calas protegidas alrededor de Fethiye",
          } as Record<string, string>
        )[b.port] ?? "";
    }
  },
  brokerLine: (first) => `${first} te responde personalmente`,
  brokerSub: "Bróker de chárter de yates desde 2011",
  call: "Llamar",
};

const TEXT: Record<AnyLang, BoatPageText> = { en, de, it, es };
export const boatPageText = (lang: AnyLang = "en") => TEXT[lang];
