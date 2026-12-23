import type { Content } from "@/i18n/content/types";

/*
 * Italiano. Termini di ricerca (suggerimenti Google IT, 2026-12-15): "crociera in caicco Turchia", "caicco Turchia prezzi",
 * "noleggio caicco Turchia", "caicco Bodrum", "crociera blu Turchia". In Italia la gulet si chiama "caicco".
 * Home = "crociera in caicco", pagina Turchia = "crociera in caicco Turchia", noleggio = "noleggio caicco Turchia",
 * porti = "caicco {porto}" / "crociera in caicco da {porto}". Si usa il "tu", come nel modulo di richiesta.
 */
const it: Content = {
  common: {
    faqH: "Domande frequenti",
    readMore: "Leggi di più",
    seeAll: "Vedi tutto",
    englishNote: "(pagina in inglese)",
    apaH: "Che cos'è l'APA?",
    turkey: "Turchia",
  },

  home: {
    meta: {
      title: "Crociera in caicco privato con equipaggio | eBlueCruise",
      description: "Crociera in caicco sulla costa turca: caicco privato con capitano, cuoco ed equipaggio da Bodrum, Marmaris, Fethiye o Göcek. Barche ispezionate, prezzi settimanali, preventivo in 24 ore.",
    },
    kicker: "Navigare, nuotare, rallentare",
    h1: "Crociera in caicco privato",
    hero:
      "Una crociera in caicco è una settimana a bordo di un veliero tradizionale in legno, con il tuo equipaggio. Ogni giorno navighi verso una nuova baia, fai il bagno in acque turchesi, mangi piatti cucinati a bordo e dormi all'ancora. Il posto più bello per farla è dove è nata: una [crociera in caicco in Turchia](turkey).",
    ctaBoats: "Vedi le barche",
    ctaQuote: "Richiedi preventivo",
    intro:
      "Benvenuto su ebluecruise.com. Dal 2011 noleggiamo caicchi e yacht sulla costa egea e mediterranea della Turchia. Abbiamo visitato di persona ogni barca di questo sito e conosciamo i capitani uno per uno. Noleggi l'intero caicco con equipaggio solo per il tuo gruppo e decidi l'itinerario con il capitano.",
    whyEyebrow: "Perché ebluecruise.com?",
    whyTitle: "Il tuo riferimento sul posto dal 2011",
    why: [
      { title: "Prezzi diretti", text: "Prenoti direttamente dal broker locale, senza intermediari. I prezzi su questo sito sono le tariffe settimanali reali per l'intera barca." },
      { title: "Barche ispezionate", text: "Conosciamo ogni caicco, ogni capitano e ogni cucina. Proponiamo solo barche su cui saliremmo noi stessi." },
      { title: "Tutto organizzato", text: "Transfer dall'aeroporto, imbarco, richieste per i pasti: un unico referente ti segue dal primo contatto all'ultimo giorno." },
      { title: "Cucina di bordo", text: "Il cuoco prepara ogni giorno piatti freschi con ingredienti locali, pensati per il tuo gruppo, anche vegetariani o per bambini." },
    ],
    lowKicker: "Bassa stagione 2027",
    lowTitle: (s) => `Naviga a maggio o a ottobre e paghi circa il ${s}% in meno`,
    lowText: "Baie tranquille, clima mite e lo stesso servizio di agosto. I caicchi che abbiamo scelto per i mesi più calmi.",
    lowCta: "Caicchi in bassa stagione",
    boatsEyebrow: "Caicchi e yacht ispezionati in Turchia",
    boatsTitle: "Le nostre barche per la tua crociera",
    boatsText:
      "Una selezione delle barche più richieste a Bodrum, Marmaris e Fethiye, dal classico caicco in legno al trawler veloce. Tutti i prezzi sono a settimana per l'intera barca con equipaggio. Prezzi e servizi inclusi: [noleggio caicco in Turchia](gulet).",
    portsTitle: "Da dove parte la tua crociera",
    ports: {
      bodrum: "Il porto più famoso della crociera blu, con il castello, la marina e l'aeroporto vicino. Da qui verso il verde golfo di Gökova o le isole greche.",
      marmaris: "Grande porto naturale tra le montagne. Ideale per le baie silenziose delle penisole di Bozburun e Datça e per Symi e Rodi.",
      fethiye: "Vivace città di porto sulla costa licia, vicino a Ölüdeniz e all'aeroporto di Dalaman. Verso Göcek o verso Kaş e Kekova.",
      gocek: "Piccolo porto turistico nel golfo di Fethiye, a 25 minuti dall'aeroporto. Le 12 isole sono a due passi: perfetto per le famiglie.",
    },
    portCta: "Itinerari e prezzi",
    guide: [
      {
        h: "Che cos'è la crociera blu?",
        p: [
          "Il nome viene dal turco \"Mavi Yolculuk\", il viaggio blu. Negli anni '50 scrittori e artisti di Bodrum navigavano lungo la costa su semplici barche, facevano il bagno in baie deserte e restavano a parlare in coperta fino a notte fonda. Oggi la crociera blu è una vacanza su un caicco confortevole, con cabine private e un equipaggio che cucina per te. Approfondisci: [cos'è la crociera blu](whatis).",
        ],
      },
      {
        h: "Caicco privato o crociera in cabina",
        p: [
          "Con il noleggio privato il caicco, con capitano ed equipaggio, è solo per il tuo gruppo, di solito per sette notti da sabato a sabato. Famiglie e gruppi di amici da otto persone in su scelgono quasi sempre questa formula. Chi viaggia in coppia può prenotare anche una sola cabina su una crociera da Bodrum ([crociere in cabina, in inglese](/cabin-charter)).",
          "I caicchi di questo sito partono da [Bodrum](hub:bodrum), [Marmaris](hub:marmaris), [Fethiye](hub:fethiye) e [Göcek](hub:gocek). Per settimane più tranquille e prezzi più bassi, guarda la [bassa stagione di maggio e ottobre](low).",
        ],
      },
    ],
    faqTitle: "Domande sulla crociera in caicco",
    faq: ({ cabin3, cabin6, from }) => [
      { q: "Quanto costa una crociera in caicco?", a: `Un caicco privato con equipaggio parte da ${from} a settimana per l'intera barca; i grandi caicchi di lusso in alta stagione costano molto di più. In una crociera in cabina in Turchia paghi da circa ${cabin3} a persona per 3 notti e ${cabin6} per 6 notti, in pensione completa.` },
      { q: "Qual è il periodo migliore?", a: "La stagione va da aprile a novembre. Giugno e settembre offrono acqua calda e meno barche, luglio e agosto sono i mesi più caldi e affollati. Maggio e ottobre sono tranquilli e più economici." },
      { q: "Cosa è incluso nel prezzo?", a: "Sulla maggior parte dei caicchi in Turchia sono inclusi barca, capitano, equipaggio, carburante per un normale programma di navigazione e tasse portuali. Cibo e bevande si aggiungono come pacchetto o si pagano a bordo. Su alcuni yacht di lusso e a motore e su tutti i bareboat e catamarani tutte le spese, carburante compreso, si pagano con un fondo cassa (APA). L'ingresso in marina a Göcek è extra su molte barche." },
      { q: "Serve esperienza di vela?", a: "No. Un capitano professionista e il suo equipaggio conducono la barca, cucinano e si occupano di tutto. Tu devi solo rilassarti." },
      { q: "Possiamo scegliere l'itinerario?", a: "Sì, con il noleggio privato decidi l'itinerario con il capitano, secondo i tuoi desideri e il meteo. Solo le crociere in cabina seguono una rotta fissa." },
    ],
    ctaTitle: "Pronto a salpare?",
    ctaText: "Indicaci le date e quante persone siete. Entro 24 ore ricevi le barche adatte con prezzi chiari.",
    heroAlt: "Caicco Bella Mare in una crociera privata in Turchia",
    lowAlt: "Caicco Prenses Esila all'ancora in una baia tranquilla",
  },

  turkey: {
    questions: (n) => [
      { q: "Si può fare una crociera in caicco di 3 o 4 giorni?", a: `Sì. Da Bodrum parte una mini crociera in cabina di 3 notti (4 giorni) verso Karacasöğüt, nel golfo di Gökova, da ${n.cabin3} a persona con pensione completa. Se preferite la barca tutta per voi, molti caicchi accettano noleggi privati di 3 notti in aprile, maggio, giugno, settembre, ottobre e novembre. Partenze e barche: [crociera in caicco da Bodrum](hub:bodrum).` },
      { q: "Com'è una crociera in caicco in Turchia ad agosto?", a: "Una crociera in caicco in Turchia ad agosto offre il mare più caldo dell'anno e giornate lunghe e assolate, ma è anche il periodo più richiesto: le baie più famose sono affollate, i prezzi sono quelli di alta stagione e i caicchi migliori si prenotano per primi. Conviene prenotare presto, oppure scegliere la [bassa stagione](low)." },
    ],
    meta: {
      title: "Crociera in caicco in Turchia: itinerari, baie e prezzi | eBlueCruise",
      description: "Crociera in caicco in Turchia: Bodrum, Gökova, Marmaris, Göcek, Fethiye e Kekova. Le baie più belle, gli itinerari, il periodo migliore e i prezzi reali del caicco a settimana.",
    },
    h1: "Crociera in caicco in Turchia: itinerari, baie e periodo migliore",
    sub: "La Turchia è la patria della crociera blu. Qui trovi le zone di navigazione, i mesi migliori e quanto costa una settimana in caicco.",
    crumb: "Crociera in caicco Turchia",
    sections: [
      {
        h: "La patria della crociera blu",
        p: [
          "Sulla costa turca, dove l'Egeo incontra il Mediterraneo, le pinete scendono fino al mare, rovine antiche si affacciano su promontori solitari e l'acqua è così limpida che si vede il fondo a dieci metri. Una crociera in caicco in Turchia significa passare da una baia all'altra su un caicco in legno costruito a mano, nuotare prima di colazione e cenare all'ancora sotto le stelle.",
        ],
      },
      {
        h: "Bodrum e il golfo di Gökova",
        p: [
          "[Bodrum](hub:bodrum) è il porto turistico più famoso della Turchia, con il castello dei Cavalieri, una marina vivace e l'aeroporto vicino. A est si apre il golfo di Gökova, con alcuni degli ancoraggi più verdi e tranquilli della costa: l'isola di Orak, Çökertme, l'isola di Cleopatra con la sua sabbia dorata e la baia di Longoz, simile a un fiordo.",
        ],
      },
      {
        h: "Marmaris, Bozburun e la penisola di Datça",
        p: [
          "[Marmaris](hub:marmaris) si trova in un profondo porto naturale circondato dalle montagne. Più a sud, le penisole di Bozburun e Datça nascondono il villaggio dei maestri d'ascia di Bozburun, il calmo golfo di Hisarönü e baie dove spesso non arriva nemmeno una strada. Da qui è facile raggiungere le isole greche di Symi e Rodi.",
        ],
      },
      {
        h: "Göcek, Fethiye e le 12 isole",
        p: [
          "Il golfo di Fethiye è la zona classica per le famiglie. Le marine di [Göcek](hub:gocek) sono a 25 minuti dall'aeroporto di Dalaman e le 12 isole offrono una baia riparata diversa per ogni notte, da Tersane e il Bagno di Cleopatra fino a Göbün e Sarsala. [Fethiye](hub:fethiye) aggiunge la Laguna Blu di Ölüdeniz, la Valle delle Farfalle e le tombe rupestri licie.",
        ],
      },
      {
        h: "Kaş, Kalkan e Kekova",
        p: [
          "Più a est la costa licia diventa spettacolare. Kaş è una cittadina di porto rilassata, con tombe antiche tra le sue vie, e a Kekova scivoli in barca sopra una città licia sommersa, sotto il castello di Simena.",
        ],
      },
    ],
    pricesH: "Quanto costa un caicco in Turchia?",
    pricesIntro:
      "Ecco i prezzi tipici a settimana di un caicco privato con equipaggio, per l'intera barca. Ogni fascia va dal prezzo medio di bassa stagione al prezzo medio di alta stagione dei caicchi che proponiamo in quel porto.",
    priceLine: (port, low, high, count) => `${port}: da ${low} a ${high} a settimana (${count} caicchi)`,
    perPerson: (low, high) =>
      `Diviso tra tutti gli ospiti fa circa da ${low} a ${high} a persona a settimana, secondo la barca e il mese. Cibo e bevande sono a parte; carburante e tasse portuali sono già inclusi sulla maggior parte dei caicchi, tranne su alcuni yacht di lusso e a motore e per l'ingresso in marina a Göcek.`,
    after: [
      {
        h: "Il periodo migliore per una crociera in caicco",
        p: [
          "I mesi migliori sono maggio, giugno, settembre e ottobre: l'acqua è calda e le baie più tranquille. La stagione va da aprile a novembre. Luglio e agosto sono i mesi più caldi e affollati, con il mare a 26–28 °C. La maggior parte dei noleggi privati va da sabato a sabato. Per spendere meno e trovare più calma, guarda i caicchi per la [bassa stagione](low).",
        ],
      },
      {
        h: "Come funziona una crociera in caicco",
        p: [
          "Il caicco turco tradizionale è una barca in legno costruita a mano, con un ampio ponte di poppa per i pranzi lunghi, grandi prendisole a prua e un equipaggio che cucina per te ogni giorno. Molti escono dai cantieri di Bozburun.",
          "Una crociera in caicco dura di solito sette notti. Ti imbarchi nel pomeriggio, navighi per poco fino alla prima baia e passi la settimana da un'insenatura all'altra, tra soste per il bagno, pasti in coperta e notti all'ancora. Sbarchi la mattina dell'ottavo giorno.",
          "Con il noleggio privato il caicco è solo del tuo gruppo: qui trovi prezzi e servizi per il [noleggio di un caicco in Turchia](gulet). Coppie e viaggiatori singoli possono prenotare anche una sola cabina su una crociera da Bodrum ([in inglese](/cabin-charter)).",
        ],
      },
    ],
    boatsEyebrow: "Noleggio in Turchia",
    boatsH: "Caicchi e yacht per la tua crociera",
    boatsText: "Dal classico caicco in legno al moderno yacht a motore, ogni barca ispezionata di persona. Chiedi la disponibilità per la tua settimana.",
    faqH: "Domande sulla crociera in caicco in Turchia",
    faq: [
      { q: "Qual è il periodo migliore per una crociera in caicco in Turchia?", a: "Maggio, giugno, settembre e ottobre: l'acqua è calda e le baie più tranquille. La stagione va da aprile a novembre. Luglio e agosto sono i mesi più caldi e affollati, con il mare a 26–28 °C." },
      { q: "Da dove parte una crociera in caicco in Turchia?", a: "La maggior parte delle crociere parte da Bodrum, Marmaris, Fethiye o Göcek. Bozburun, sulla penisola a sud di Marmaris, è un altro porto di partenza tranquillo." },
      { q: "Quanto dura una crociera in caicco?", a: "Di solito sette notti, da sabato a sabato. In primavera e in autunno sono possibili anche crociere brevi di tre notti." },
      { q: "Caicco privato o crociera in cabina?", a: "Con il noleggio privato il tuo gruppo ha tutta la barca con capitano ed equipaggio; da otto persone in su è la scelta abituale. Coppie, amici e viaggiatori singoli prenotano una cabina su una crociera da Bodrum, con pensione completa e rotta fissa." },
    ],
  },

  gulet: {
    questions: (n) => [
      { q: "Quanto costa una crociera in caicco in Turchia?", a: `Nel ${n.year} il prezzo mediano di un caicco privato con equipaggio è di ${n.low} a settimana in bassa stagione e ${n.high} in alta stagione, per l'intera barca. A barca piena sono circa ${n.ppLow}–${n.ppHigh} a persona. Una cabina sulla mini crociera da Bodrum parte da ${n.cabin3} a persona per 3 notti. Si spende meno in [bassa stagione](low).` },
      { q: "Quante persone può ospitare un caicco?", a: `La maggior parte dei caicchi che proponiamo in Turchia ospita da ${n.guestsLow} a ${n.guestsHigh} persone. I più piccoli sono adatti a una famiglia o a due coppie, i più grandi a gruppi di amici numerosi. Il numero esatto di ospiti e di cabine è indicato nella scheda di ogni barca, per esempio [Bella Mare](boat:bella-mare).` },
      { q: "Si può noleggiare un caicco in Croazia?", a: `Sì. In Croazia proponiamo ${n.hrCount} barche con capitano ed equipaggio, tra caicchi, motorsailer e yacht a motore, quindi non serve la patente nautica. Gli itinerari partono da Split o Dubrovnik. In Croazia tutte le spese sono extra e ogni barca ha il proprio listino, indicato nel preventivo: [richiedi un preventivo](quote).` },
      { q: "Si può fare una crociera in caicco in Grecia?", a: `Sì. In Grecia abbiamo ${n.grCount} caicchi con partenza da Kos, Rodi e Atene; metà partono da ${n.grMedian} a settimana o meno, per l'intera barca con equipaggio. In due potete scegliere una crociera in cabina da Kos, Rodi o Corfù, da ${n.grCabin} a persona per 7 notti in mezza pensione. [Richiedi un preventivo](quote).` },
      { q: "Esistono caicchi di lusso in Turchia?", a: `Sì: tra le barche con equipaggio che proponiamo in Turchia, ${n.luxCount} superano i 40.000 € a settimana in alta stagione, con settimane da ${n.luxFrom}. Su alcuni yacht di lusso e motor yacht tutte le spese, carburante incluso, si pagano con un APA, un fondo che viene integrato se finisce e restituito se avanza; ogni scheda barca indica cosa vale. Vedi gli [yacht con jacuzzi](/collections/jacuzzi).` },
    ],
    meta: {
      title: "Noleggio caicco in Turchia: prezzi e barche con equipaggio | eBlueCruise",
      description: "Noleggio caicco in Turchia con capitano, cuoco ed equipaggio: prezzi reali a settimana per l'intera barca, cosa è incluso e caicchi ispezionati a Bodrum, Marmaris e Fethiye.",
    },
    h1: "Noleggio caicco in Turchia",
    sub: "L'intero caicco con capitano, cuoco ed equipaggio solo per il tuo gruppo. Prezzi settimanali reali, servizi chiari, barche ispezionate di persona.",
    crumb: "Noleggio caicco",
    intro: [
      "Il caicco (in turco gulet) è una barca tradizionale in legno a due o tre alberi, con un ampio ponte di poppa e cabine private con bagno. Quando noleggi un caicco prendi tutta la barca con il suo equipaggio: a bordo ci siete solo voi e l'itinerario lo decidi con il capitano. Il caicco diventa così una villa galleggiante per famiglie, gruppi di amici o una festa.",
      "I prezzi qui sotto vengono direttamente dai nostri listini aggiornati e valgono a settimana per l'intera barca. Cambiano con il mese: maggio e ottobre sono i mesi più economici, luglio e agosto i più cari.",
    ],
    stats: {
      from: "Da",
      median: "Metà delle barche da",
      top: "Yacht più grandi, alta stagione",
      note: (n) => `Calcolato sui prezzi settimanali delle ${n} barche con equipaggio che proponiamo in Turchia.`,
    },
    boatsH: "Caicchi a noleggio",
    boatsText: "Una selezione dei nostri caicchi a Bodrum, Marmaris e Fethiye. Altre barche, anche trawler e motorsailer, sono nella pagina [crociera in caicco in Turchia](turkey).",
    sections: [
      {
        h: "Quale caicco per il tuo gruppo?",
        p: [
          "Conta soprattutto la dimensione. Per sei-otto ospiti basta un caicco con tre o quattro cabine, dodici ospiti hanno bisogno di sei cabine e da 16 persone in su servono grandi caicchi a otto cabine, come il [Kaptan Mehmet Bugra](boat:kaptan-mehmet-bugra) o l'[Ada Deniz](boat:ada-deniz).",
          "Le famiglie con bambini apprezzano le cabine triple come sul [Prenses Esila](boat:prenses-esila). Chi cerca spazio e comfort sceglie un grande caicco come il [Bella Mare](boat:bella-mare), sei cabine su 38 metri. E chi vuole spostarsi più in fretta trova nel trawler [Calm Down](boat:calm-down) la scelta giusta.",
        ],
      },
      {
        h: "Dove noleggiare un caicco",
        p: [
          "La maggior parte dei caicchi si trova a [Bodrum](hub:bodrum), [Marmaris](hub:marmaris) e [Fethiye](hub:fethiye); [Göcek](hub:gocek) è il porto più vicino all'aeroporto di Dalaman. Nelle pagine dei porti trovi itinerari, fasce di prezzo e come arrivare.",
        ],
      },
    ],
    includedH: "Incluso nel noleggio di un caicco in Turchia",
    included: [
      "Capitano ed equipaggio con cuoco",
      "Carburante per un normale programma di navigazione",
      "Tasse portuali in Turchia",
      "Lenzuola, asciugamani, pulizia giornaliera delle cabine",
      "Attrezzatura da snorkeling e kayak o SUP (quasi tutte le barche)",
    ],
    extra:
      "Cibo e bevande si aggiungono come pacchetto o si pagano a bordo. Su alcuni yacht di lusso e a motore e su tutti i bareboat e catamarani tutte le spese, carburante compreso, non sono incluse e si pagano con un fondo cassa di bordo, l'APA ([che cos'è l'APA?](/what-is-apa)). L'ingresso in marina a Göcek è extra su molte barche. Nella nostra offerta trovi tutto indicato con chiarezza.",
    stepsH: "Come noleggiare un caicco",
    steps: [
      { title: "Invia la richiesta", text: "Date, numero di persone e desideri nel modulo. Bastano due minuti." },
      { title: "Offerta in 24 ore", text: "Ricevi le barche libere con foto, prezzo settimanale e tutte le spese extra." },
      { title: "Blocca la barca", text: "Contratto di noleggio (standard MYBA) e acconto confermano la tua settimana." },
      { title: "Prepara l'itinerario", text: "Con il capitano definisci rotta, menù e transfer." },
    ],
    faqH: "Domande sul noleggio caicco",
    faq: ({ from, median }) => [
      { q: "Quanto costa noleggiare un caicco in Turchia?", a: `Da ${from} a settimana per l'intera barca con equipaggio. Metà delle barche costa ${median} a settimana o meno in bassa stagione. I grandi caicchi di lusso a luglio e agosto costano molto di più.` },
      { q: "Si può noleggiare un caicco per meno di una settimana?", a: "In alta stagione si noleggia quasi sempre a settimana, da sabato a sabato. Ad aprile, maggio, giugno, settembre, ottobre e novembre molte barche accettano anche crociere brevi di tre notti." },
      { q: "Il cibo è incluso nel prezzo?", a: "No, cibo e bevande sono a parte. Scegli un pacchetto pasti (per esempio pensione completa) o paghi a bordo secondo i consumi. Il cuoco fa la spesa fresca nei mercati." },
      { q: "Serve la patente nautica?", a: "No. Il caicco si noleggia sempre con capitano professionista ed equipaggio." },
    ],
  },

  hub: {
    crumbTurkey: "Crociera in caicco Turchia",
    routesH: (n) => `Itinerari da ${n}`,
    routesNote: "Tutti gli itinerari durano sette notti. Con il noleggio privato il capitano adatta la rotta ai tuoi desideri e al meteo.",
    pricesH: (n) => `Prezzi del caicco a ${n}`,
    statFrom: "Da",
    statMedian: "Metà delle barche da",
    statTop: "Barche più grandi, alta stagione",
    week: "settimana",
    upTo: "fino a",
    pricesText: (count, n) =>
      `Questi dati riguardano le ${count} barche con equipaggio e listino a ${n}. I prezzi sono per l'intera barca, non a persona. Salgono dalla bassa stagione di primavera e autunno all'alta stagione di luglio e agosto, e conta soprattutto la dimensione della barca.`,
    includedText:
      "Sulla maggior parte dei caicchi in Turchia il prezzo settimanale comprende barca, capitano ed equipaggio, carburante per un normale programma di navigazione e tasse portuali. Cibo e bevande si aggiungono come pacchetto. Fanno eccezione alcuni yacht di lusso e a motore e l'ingresso in marina a Göcek. Prezzi e servizi: [noleggio caicco in Turchia](gulet).",
    boatsEyebrow: (n) => `Noleggio a ${n}`,
    boatsH: (n) => `Caicchi e yacht per ${n}`,
    boatsText: (n) => `Una selezione delle nostre barche per una crociera in caicco da ${n}. Prezzi a settimana per l'intera barca.`,
    fleetLink: (count, n) => `Vedi tutte le ${count} barche a ${n} (pagina in inglese)`,
    arrivalH: "Come arrivare",
    bestTimeH: (n) => `Il periodo migliore per ${n}`,
    seasonsIntro: "La stagione dei caicchi va da aprile a novembre:",
    seasons: [
      { m: "Maggio e giugno", text: "giornate calde, meno barche nelle baie e prezzi più bassi dell'alta stagione. A maggio il mare è ancora fresco, da giugno è piacevole." },
      { m: "Luglio e agosto", text: "i mesi più caldi e affollati, con il mare più caldo e i prezzi più alti. Per queste settimane prenota presto." },
      { m: "Settembre e ottobre", text: "a settembre il mare è al massimo, le baie si svuotano e i prezzi scendono. Ottobre è più tranquillo e mite." },
    ],
    faqH: (n) => `Domande sul caicco a ${n}`,
    faqPrice: (n, min, max, count, median) => ({
      q: `Quanto costa un caicco a ${n}?`,
      a: `I prezzi settimanali per l'intera barca con equipaggio partono da ${min} e in alta stagione arrivano a ${max} per le barche più grandi. Metà delle ${count} barche con listino parte da ${median} a settimana o meno. Il prezzo esatto dipende dalle tue date.`,
    }),
    faqRoutes: (n, count) => ({
      q: `Quali itinerari partono da ${n}?`,
      a: `Da ${n} proponiamo ${count} itinerari di sette notti, ad anello o di sola andata verso un altro porto. Con il noleggio privato il capitano può cambiare la rotta secondo i tuoi desideri e il meteo.`,
    }),
    faqArrival: (n) => `Come si raggiunge la barca a ${n}?`,
    faqIncluded: {
      q: "Cosa comprende il prezzo settimanale?",
      a: "Sulla maggior parte dei caicchi in Turchia: barca, capitano, equipaggio, carburante per un normale programma di navigazione e tasse portuali. Cibo e bevande si aggiungono come pacchetto o si pagano a bordo. Su alcuni yacht di lusso e a motore e su tutti i bareboat e catamarani tutte le spese, carburante compreso, si pagano con il fondo cassa (APA). L'ingresso in marina a Göcek è extra su molte barche.",
    },
    related: "Altri porti",
    ports: {
      bodrum: {
        meta: {
          title: "Caicco Bodrum: crociera, itinerari e prezzi | eBlueCruise",
          description: "Crociera in caicco da Bodrum: itinerari nel golfo di Gökova e verso le isole greche, caicchi con equipaggio e prezzi reali a settimana, come arrivare e quando andare.",
        },
        h1: "Crociera in caicco da Bodrum",
        sub: (r, b) => `${r} itinerari, ${b} barche a Bodrum e prezzi settimanali reali per un noleggio privato.`,
        intro:
          "Bodrum è il porto di partenza più famoso per una crociera in caicco sull'Egeo turco. Le case bianche salgono intorno a due baie sotto il castello di San Pietro, nel porto sono ormeggiati i classici caicchi in legno e in poche ore sei all'ancora in una baia silenziosa tra i pini. Da Bodrum puoi restare nel riparato golfo di Gökova, raggiungere le isole greche del Dodecaneso settentrionale o navigare in una settimana lungo la costa fino a Bozburun, Marmaris, Göcek o Fethiye.",
        coast:
          "A est c'è il golfo di Gökova, con l'isola di Orak, il villaggio di pescatori di Çökertme, le Sette Isole, le baie di Longoz e Tuzla, l'isola di Cleopatra (Sedir) e l'English Harbour. A ovest Kos e le isole del Dodecaneso settentrionale sono a breve distanza. Bodrum ha anche la flotta più grande del nostro sito, quindi la scelta più ampia per dimensioni e budget.",
        routes: [
          { name: "Golfo di Gökova, ad anello", line: "Orak, Çökertme e le Sette Isole, Longoz e Tuzla, isola di Cleopatra ed English Harbour, ritorno a Bodrum." },
          { name: "Dodecaneso settentrionale (Grecia)", line: "Kos e Leros, Patmos, Lipsi, Arki e Marathi, Kalymnos e Pserimos, ritorno a Bodrum." },
          { name: "Golfo di Hisarönü, ad anello", line: "Kara Ada, Palamutbükü, Bencik, Orhaniye e Selimiye, Bozburun, Datça con escursione a Cnido." },
          { name: "Da Bodrum a Fethiye o Göcek", line: "Sola andata: Orak, Cnido e Datça, Bozburun, Serçe, Ekincik con Dalyan, le baie di Göcek." },
          { name: "Da Bodrum a Marmaris o Bozburun", line: "Sola andata passando per Cnido, Datça, Selimiye e Bozukkale (Loryma)." },
        ],
        arrival:
          "L'aeroporto più vicino è Milas-Bodrum (BJV), a circa 40 minuti in taxi, transfer privato o con il bus Havaş. I caicchi partono dal porto di Bodrum sotto il castello o dalla Milta Bodrum Marina, entrambi in centro. L'ormeggio esatto te lo comunica il capitano qualche giorno prima della partenza.",
        weather: "Bodrum ha estati calde e secche, con 30–34 °C di giorno e una piacevole brezza nel pomeriggio.",
        extraFaq: [
          {
            q: "Esiste una crociera in caicco all inclusive da Bodrum?",
            a: "Sì, su tre caicchi con prezzo all inclusive fisso a settimana: barca, equipaggio, carburante, tutti i pasti, bibite, vino e transfer dall'aeroporto. Uno di questi è il [Bella Mare](boat:bella-mare). Dettagli e prezzi mensili sono sulla nostra [pagina all inclusive in inglese](/all-inclusive-gulet-cruise-bodrum). Per qualsiasi altra barca prepariamo un pacchetto su richiesta.",
          },
        ],
      },
      marmaris: {
        meta: {
          title: "Caicco Marmaris: crociera, itinerari e prezzi | eBlueCruise",
          description: "Crociera in caicco da Marmaris: itinerari verso Bozburun, Datça, Göcek e le isole greche di Symi e Rodi. Caicchi con equipaggio, prezzi a settimana e come arrivare.",
        },
        h1: "Crociera in caicco da Marmaris",
        sub: (r, b) => `${r} itinerari, ${b} barche a Marmaris e prezzi settimanali reali per un noleggio privato.`,
        intro:
          "Marmaris si trova in un profondo porto naturale circondato da montagne coperte di pini, dove l'Egeo incontra il Mediterraneo. Le sue marine sono una grande base per caicchi e yacht, e per questo è uno dei porti più flessibili da cui partire. Da Marmaris navighi verso est fino a Ekincik, Dalyan e Göcek, verso sud nei golfi silenziosi della penisola di Bozburun, oppure verso le isole greche di Symi e Rodi.",
        coast:
          "I golfi di Hisarönü e Yeşilova intorno a Bozburun e Selimiye sono tra le acque più riparate della costa. Verso est trovi l'antica Loryma a Bozukkale, il porto di Serçe, Ekincik e il fiume di Dalyan, poi le isole di Göcek.",
        routes: [
          { name: "Marmaris ad anello via Bozburun", line: "Kadırga, Serçe e Bozukkale, Bozburun, Bencik, Orhaniye e Selimiye, Datça, Isola del Paradiso." },
          { name: "Dodecaneso meridionale (Grecia)", line: "Rodi con la città vecchia e Lindos, Symi con Panormitis, Nisyros, Datça, ritorno a Marmaris." },
          { name: "Da Marmaris a Fethiye", line: "Sola andata: Serçe, Bozukkale, Ekincik con escursione a Dalyan (Kaunos), Göcek, isole Yassıca." },
          { name: "Da Marmaris a Bodrum", line: "Sola andata: Serçe, Bozburun, Selimiye, Datça, Cnido, Orak." },
        ],
        arrival:
          "L'aeroporto più vicino è Dalaman (DLM), a circa 1 ora e mezza in auto. Dall'aeroporto di Milas-Bodrum ci vogliono circa 2,5–3 ore. I caicchi partono dal porto di Marmaris, dalla Netsel Marina o dalla Marmaris Yacht Marina. Netsel e il porto sono in centro, la Yacht Marina a circa 10 minuti in taxi.",
        weather: "Marmaris è uno dei luoghi più caldi della costa, con 32–36 °C d'estate, e la baia è riparata dai venti forti.",
      },
      fethiye: {
        meta: {
          title: "Caicco Fethiye: crociera, itinerari e prezzi | eBlueCruise",
          description: "Crociera in caicco da Fethiye: itinerari verso Göcek e le 12 isole, Kaş e Kekova o Marmaris. Caicchi con equipaggio, prezzi reali a settimana, arrivo da Dalaman.",
        },
        h1: "Crociera in caicco da Fethiye",
        sub: (r, b) => `${r} itinerari, ${b} barche a Fethiye e prezzi settimanali reali per un noleggio privato.`,
        intro:
          "Fethiye è una vivace città di porto sulla costa licia, in un'ampia baia piena di isole, con antiche tombe rupestri sopra l'abitato e la Laguna Blu di Ölüdeniz a pochi chilometri. Da Fethiye navighi verso ovest tra le isole di Göcek, verso est fino a Kalkan, Kaş e la città sommersa di Kekova, oppure in una settimana lungo la costa fino a Marmaris, Bozburun o Bodrum.",
        coast:
          "A ovest di Fethiye ci sono le isole Yassıca, l'isola di Tersane e il Bagno di Cleopatra nel golfo di Göcek. A est l'isola di Gemiler (San Nicola), la Valle delle Farfalle, Kalkan e Kaş, poi la zona di Kekova con il castello di Simena e le rovine sott'acqua. Il mercato del pesce e il mercato del martedì sono vicini al porto.",
        routes: [
          { name: "Kaş, Kalkan e Kekova, ad anello", line: "Gemiler, Valle delle Farfalle e Ölüdeniz, Kalkan, Kaş, Kekova con Simena e la città sommersa, Myra." },
          { name: "Göcek e le 12 isole, ad anello", line: "Ölüdeniz e Gemiler, Sarsala, Bagno di Cleopatra e Tersane, isole Yassıca, Göcek, Kızılada." },
          { name: "Da Fethiye a Marmaris", line: "Sola andata: isole di Göcek, Ekincik con Dalyan, Serçe, Bozukkale, Isola del Paradiso." },
          { name: "Da Fethiye a Bodrum", line: "Sola andata: Göcek, Dalyan, Bozukkale, Datça, Cnido, Orak." },
        ],
        arrival:
          "L'aeroporto più vicino è Dalaman (DLM), a circa 50 minuti in auto. I caicchi partono dal porto di Fethiye o dalla Ece Marina sul lungomare, a piedi dal centro e dal mercato del pesce.",
        weather: "Fethiye ha estati calde, 32–36 °C, e il mare è caldo da fine maggio a ottobre.",
        extraFaq: [
          {
            q: "Qual è l'aeroporto più vicino a Fethiye?",
            a: "L'aeroporto di Dalaman (DLM), a circa 50 minuti in auto. Tra aeroporto e città ci sono taxi e transfer privati.",
          },
        ],
      },
      gocek: {
        meta: {
          title: "Caicco Göcek: crociera nelle 12 isole e prezzi | eBlueCruise",
          description: "Crociera in caicco da Göcek: le 12 isole, il Bagno di Cleopatra e la costa licia fino a Kekova. Caicchi con equipaggio, prezzi a settimana e il transfer più breve da Dalaman.",
        },
        h1: "Crociera in caicco da Göcek",
        sub: (r, b) => `${r} itinerari, barche di Göcek e della vicina Fethiye (${b}) e prezzi settimanali reali.`,
        intro:
          "Göcek è un piccolo ed elegante porto turistico in fondo al golfo di Fethiye, a soli 25 minuti dall'aeroporto di Dalaman. Sei marine, acqua calma e le 12 isole a due passi ne fanno uno dei porti di partenza più semplici e riparati, soprattutto per le famiglie. Da Göcek puoi restare tra le isole e le baie del golfo oppure navigare verso est lungo la costa licia fino a Kaş e Kekova.",
        coast:
          "Tra le 12 isole ci sono le isole Yassıca con la loro acqua turchese e bassa, l'isola di Tersane con le sue rovine, il Bagno di Cleopatra con resti romani sommersi e le baie riparate di Göbün, Sarsala e Bedri Rahmi. A ovest il fiume di Dalyan con le tombe rupestri è un'escursione facile da Ekincik. La maggior parte dei caicchi per Göcek si trova nella vicina Fethiye, a circa 30 km; se una barca può imbarcarti direttamente a Göcek lo indichiamo nella nostra offerta.",
        routes: [
          { name: "Göcek e le 12 isole, ad anello", line: "Isole Yassıca, Tersane e Domuz, Bagno di Cleopatra e Bedri Rahmi, Sarsala, Ekincik con escursione a Dalyan." },
          { name: "Da Göcek a Kaş e Kekova", line: "Sola andata: Ölüdeniz e Gemiler, Yedi Burunlar, Kaş, la città sommersa di Kekova, Üçağız e il castello di Simena." },
        ],
        arrival:
          "L'aeroporto più vicino è Dalaman (DLM), a circa 25 minuti in auto: il transfer più breve tra i grandi porti dei caicchi in Turchia. I caicchi partono da una delle marine di Göcek, come D-Marin Göcek, Skopea Marina o il molo comunale, tutte a piedi dal centro del paese.",
        weather: "Göcek ha estati calde, 32–36 °C, e mare molto calmo perché il golfo è riparato dai venti forti. L'acqua resta calda fino a ottobre inoltrato.",
      },
    },
  },

  low: {
    meta: (year, save) => ({
      title: `Caicco in bassa stagione ${year}: crociera a maggio e ottobre | eBlueCruise`,
      description: `Caicchi privati in Turchia per maggio, inizio giugno, fine settembre e ottobre ${year}: barche scelte, prezzi reali a settimana (in genere il ${save}% sotto agosto) e gli itinerari adatti.`,
    }),
    crumb: "Bassa stagione",
    h1: (year) => `Caicco in bassa stagione ${year}: maggio e ottobre`,
    sub: (save) => `Stessa barca, stesso equipaggio, stesso itinerario, ma baie tranquille e un prezzo che di solito è il ${save}% sotto il mese estivo più caro.`,
    intro: [
      "In bassa stagione le barche per le gite giornaliere e le grandi flottiglie di agosto non ci sono più. Le baie che d'estate sono piene di ancore a maggio spesso ospitano due o tre barche. Le giornate sono calde ma non torride, perfette per salire a Cnido o a Kaunos, e l'equipaggio ha tempo per i tuoi desideri.",
      "I prezzi qui sotto vengono direttamente dai nostri listini. Il confronto mostra la settimana più economica di maggio o ottobre rispetto alla settimana più cara dell'anno, per la stessa identica barca.",
    ],
    monthsH: "I mesi tranquilli in breve",
    monthsHead: ["Mese", "Mare", "Com'è", "Prezzo"],
    months: [
      ["Fine aprile", "17–19 °C", "Primavera: colline verdi, fiori selvatici, acqua fresca", "Il più basso, sulle barche che navigano ad aprile"],
      ["Maggio", "19–21 °C", "Giornate calde, serate fresche, baie quasi per te", "Basso"],
      ["Inizio giugno", "22–23 °C", "L'estate arriva prima delle vacanze scolastiche", "Media stagione"],
      ["Fine settembre", "24–25 °C", "Il mare più caldo dell'anno, la folla è partita", "Media stagione"],
      ["Ottobre", "21–23 °C", "Luce dorata, porti silenziosi, prime settimane calme", "Basso"],
    ],
    picksH: "I nostri caicchi per maggio e ottobre",
    picksIntro: "Queste barche hanno un listino 2027 confermato e sono particolarmente adatte ai mesi tranquilli.",
    save: (p) => `${p}% in meno dell'alta stagione`,
    lowLabel: "Maggio / ottobre da",
    peakLabel: "Settimana più cara",
    routeLabel: "Itinerario consigliato",
    picks: {
      "prenses-esila": "Costruita nel 2019 e revisionata ogni inverno, inizia ogni stagione in condizioni perfette. Ponti ampi, molti giochi d'acqua e un equipaggio di cinque persone, due o tre delle quali parlano bene inglese. Due cabine triple la rendono ideale per le famiglie, e a maggio e ottobre il suo prezzo scende di oltre il 40%.",
      "prenses-bugce": "Come la Esila viene revisionata ogni anno e mantenuta ad alto livello. Sei cabine climatizzate con bagno, molti giochi d'acqua e un tender di 4,90 m con motore da 100 CV che ti porta nei villaggi mentre il caicco aspetta in una baia tranquilla.",
      "kaptan-mehmet-bugra": "Otto cabine fino a 18 ospiti e un equipaggio di sette persone. I grandi gruppi sentono di più il risparmio: a maggio e ottobre costa circa la metà di agosto, e diviso tra tutti spesso costa meno di una settimana in hotel sulla stessa costa.",
      "bella-mare": "Un caicco di 38 m con equipaggio completo, hostess compresa, e aria condizionata in tutte le cabine e nel salone. Le sue dimensioni si prestano a una settimana di sola andata: in primavera e in autunno il servizio resta lo stesso, scende solo il prezzo.",
      "calm-down": "Un trawler del 2023 fino a 24 nodi, con idromassaggio sul ponte superiore ed equipaggio di sei persone. In primavera e in autunno le giornate sono più corte: copri la distanza in fretta e passi il pomeriggio all'ancora.",
    },
    routes: {
      "prenses-esila": "Marmaris, golfo di Hisarönü e ritorno a Marmaris",
      "prenses-bugce": "Marmaris, golfo di Hisarönü e ritorno a Marmaris",
      "kaptan-mehmet-bugra": "Marmaris, golfo di Hisarönü e ritorno a Marmaris",
      "bella-mare": "Sola andata da Bodrum attraverso il golfo di Hisarönü fino a Göcek",
      "calm-down": "Da Bodrum alle isole greche del Dodecaneso settentrionale",
    },
    inclusiveNote: "Su Prenses Esila, Prenses Bugce, Kaptan Mehmet Bugra e Bella Mare possiamo aggiungere in bassa stagione, su richiesta, pensione completa e bevande a un prezzo speciale. Chiedilo quando ci mandi le date e ricevi un unico prezzo totale.",
    sections: [
      {
        h: "Perché la bassa stagione funziona così bene",
        p: [
          "In primavera le colline di pini sono verdi e le erbe aromatiche in fiore, in autunno la luce si addolcisce e il mare conserva il calore dell'estate. Capitani e cuochi sono riposati, e cambiare programma per il vento, un mercato o un lungo pranzo a terra non è un problema.",
          "Le zone migliori sono quelle riparate, come il golfo di Gökova da [Bodrum](hub:bodrum), i golfi di Hisarönü da [Marmaris](hub:marmaris) e le isole di [Göcek](hub:gocek). Altre barche e tutti i servizi su [noleggio caicco in Turchia](gulet).",
        ],
      },
    ],
    faqH: "Domande sulla bassa stagione",
    faq: (save) => [
      { q: "Quando è bassa stagione per un caicco in Turchia?", a: "I prezzi di bassa stagione valgono a maggio e ottobre, su alcune barche anche a fine aprile e inizio novembre. Giugno e settembre sono media stagione, luglio e agosto alta stagione." },
      { q: "Quanto costa in meno un caicco a maggio o ottobre?", a: `Sulle barche di questa pagina la settimana di bassa stagione costa in genere il ${save}% in meno della settimana estiva più cara, con la stessa barca, lo stesso equipaggio e lo stesso itinerario.` },
      { q: "A maggio si può già fare il bagno?", a: "Per la maggior parte degli ospiti sì. A maggio il mare è intorno ai 19–21 °C e si scalda in fretta nel corso del mese. Fine maggio è nettamente più caldo dell'inizio." },
      { q: "Ottobre è troppo tardi per una crociera in caicco?", a: "No. La prima metà di ottobre di solito sembra ancora estate, con il mare sopra i 20 °C. Più avanti il tempo diventa più variabile e i capitani scelgono rotte riparate come il golfo di Gökova o le isole di Göcek." },
      { q: "Ristoranti e villaggi sono aperti in bassa stagione?", a: "Sulla costa turca sì: le città di porto e la maggior parte dei ristoranti dei villaggi restano aperti a maggio e ottobre." },
    ],
  },

  whatis: {
    meta: {
      title: "Cos'è la crociera blu? Origine, come funziona e costi | eBlueCruise",
      description: "Cos'è la crociera blu: una settimana in caicco con capitano, cuoco ed equipaggio. Da dove viene il nome Mavi Yolculuk, com'è una giornata a bordo e quanto costa.",
    },
    crumb: "Cos'è la crociera blu?",
    h1: "Cos'è la crociera blu?",
    sub: "Una settimana su un caicco in legno con capitano, cuoco ed equipaggio tutti per te. Baie turchesi, cucina fresca, rovine antiche e niente da organizzare.",
    sections: [
      {
        h: "Una vacanza che viaggia con te",
        p: [
          "In una crociera blu l'albergo, il ristorante e la spiaggia viaggiano con te. Ogni giorno il caicco naviga qualche ora verso una nuova baia, spesso raggiungibile solo dal mare. Disfi la valigia una volta sola, fai il bagno quando vuoi e al resto pensa l'equipaggio.",
        ],
      },
      {
        h: "Da dove viene il nome: Mavi Yolculuk",
        p: [
          "\"Crociera blu\" traduce il turco \"Mavi Yolculuk\", il viaggio blu. Il nome lo rese famoso lo scrittore Cevat Şakir Kabaağaçlı, conosciuto come il \"Pescatore di Alicarnasso\", con la sua cerchia di amici. Negli anni '50 e '60 partivano da Bodrum e navigavano lungo la costa egea e mediterranea, fermandosi in baie tranquille per nuotare, discutere e condividere lunghi pasti in coperta.",
          "La scrittrice Azra Erhat raccontò questi viaggi nel libro \"Mavi Yolculuk\", pubblicato nel 1962, e il libro rese il nome noto a tutti. Oggi crociera blu significa una vacanza in caicco lungo la stessa costa. Le barche hanno cabine private e un equipaggio che cucina per te, ma l'idea è rimasta: giornate lente sul mare, buon cibo e buona compagnia.",
        ],
      },
      {
        h: "Dove si fa la crociera blu",
        p: [
          "Gli itinerari classici partono da [Bodrum](hub:bodrum), [Marmaris](hub:marmaris), [Fethiye](hub:fethiye) e [Göcek](hub:gocek). Tutte le zone, il periodo migliore e i prezzi tipici sono nella nostra pagina sulla [crociera in caicco in Turchia](turkey). I caicchi navigano anche nel Dodecaneso greco e lungo la costa croata.",
        ],
      },
    ],
    dayH: "Una giornata a bordo",
    day: [
      { time: "Mattina", text: "Colazione sul ponte di poppa, un tuffo direttamente dalla barca, poi due o tre ore di navigazione verso la baia successiva." },
      { time: "Mezzogiorno", text: "Pranzo all'ancora in una baia tranquilla. Il cuoco prepara ogni giorno cucina fresca e locale, dai meze alle insalate al pesce alla griglia." },
      { time: "Pomeriggio", text: "Bagno, snorkeling, paddle board o un pisolino all'ombra. Alcuni giorni una passeggiata in un villaggio o un sito antico." },
      { time: "Sera", text: "Cena sotto le stelle in una baia riparata o in un piccolo porto. Niente valigie, niente check-out, niente traffico." },
    ],
    waysH: "Tre modi per fare la crociera blu",
    ways: [
      { title: "Caicco privato", price: () => "Da circa 5.000 € a settimana per l'intera barca", text: "Barca, equipaggio e itinerario solo per il tuo gruppo. Ideale per famiglie, amici e feste.", href: "gulet", cta: "Noleggio caicco" },
      { title: "Crociera in cabina", price: ({ cabin3 }) => `Da ${cabin3} a persona per 3 notti`, text: "Una cabina su un caicco con rotta settimanale fissa, condividendo la barca con altri ospiti. Pensione completa in Turchia.", href: "/cabin-charter", cta: "Crociere in cabina (inglese)" },
      { title: "Crociera breve di 3 notti", price: () => "Primavera e autunno", text: "Una breve crociera privata per un ponte o un weekend lungo. Molte barche la accettano fuori da luglio e agosto.", href: "/3-nights-charter", cta: "Crociere brevi (inglese)" },
    ],
    faqH: "Domande sulla crociera blu",
    faq: ({ cabin3, cabin6 }) => [
      { q: "Cos'è la crociera blu?", a: "Una vacanza su un caicco tradizionale in legno o su uno yacht con equipaggio. Ogni giorno navighi un breve tratto lungo la costa, fai il bagno in baie tranquille, mangi piatti cucinati a bordo e dormi nella tua cabina." },
      { q: "Da dove viene il nome crociera blu?", a: "Dal turco \"Mavi Yolculuk\". Scrittori e artisti di Bodrum, guidati da Cevat Şakir Kabaağaçlı, il \"Pescatore di Alicarnasso\", resero famosi questi viaggi a metà del Novecento." },
      { q: "Cosa è incluso nel prezzo di una crociera blu?", a: "Su quasi tutti i caicchi in Turchia il prezzo comprende barca, capitano, equipaggio, carburante e tasse portuali; cibo e bevande sono a parte. Su alcuni yacht di lusso e a motore e su tutti i bareboat e catamarani tutte le spese, carburante compreso, si pagano con l'APA, un fondo cassa versato al capitano; l'ingresso in marina a Göcek è extra su molte barche. Prezzi aggiornati: [noleggio caicco in Turchia](gulet)." },
      { q: "Quanto dura una crociera blu?", a: "La formula classica è di sette notti e otto giorni, di solito da sabato a sabato. In primavera e in autunno si possono fare anche crociere brevi di tre notti." },
      { q: "La crociera blu va bene per famiglie con bambini?", a: "Sì, una crociera privata è perfetta per le famiglie: barca, equipaggio e itinerario sono solo vostri e decidete voi le baie e quanto restare in acqua. Le nostre crociere in cabina in Turchia invece non accettano bambini sotto i 10 anni." },
      { q: "Chi conduce il caicco durante la crociera blu?", a: "Un capitano professionista con il suo equipaggio. Non serve esperienza di vela: l'equipaggio cucina anche e si prende cura di te." },
    ],
    ctaTitle: "Pronto per la tua crociera blu?",
    ctaText: "Indicaci le date e quante persone siete. Entro 24 ore ricevi una breve lista di barche adatte, con prezzi chiari.",
  },

  quote: {
    meta: {
      title: "Richiedi un preventivo per la tua crociera in caicco | eBlueCruise",
      description: "Preventivo gratuito per un caicco con equipaggio in Turchia: indica date e gruppo e ricevi entro 24 ore le barche adatte con disponibilità e prezzi.",
    },
    crumb: "Richiedi preventivo",
    h1: "Preventivo gratuito per la tua crociera in caicco",
    sub: "Due minuti per compilarlo. Entro 24 ore ricevi le barche adatte, la disponibilità e i prezzi, scelti da un broker che conosce ogni barca.",
    sideH: "Su cosa puoi contare",
    side: [
      "Risposta entro 24 ore, da un broker in carne e ossa",
      "Barche scelte per il tuo gruppo, le tue date e i tuoi gusti",
      "Prezzi diretti senza costi nascosti",
      "Agenzia di viaggi autorizzata (TÜRSAB 11615), pagamenti sicuri",
      "Puoi scriverci in italiano; rispondiamo in italiano o in inglese",
    ],
  },

  boat: {
    title: (name, type, port, year) => `${type} ${name} a noleggio a ${port}${year ? ` | Prezzi ${year}` : " | Prezzi"}`,
    description: (name, type, port, size) => `Noleggia il ${type.toLowerCase()} ${name} a ${port}, Turchia (${size}) con equipaggio. Foto, dotazioni, prezzi reali a settimana e disponibilità per la tua crociera.`,
    crumbBoats: "Noleggio caicco",
    glance: "In breve",
    labels: { type: "Tipo", cabins: "Cabine", guests: "Ospiti", length: "Lunghezza", port: "Porto base", built: "Anno di costruzione", crew: "Equipaggio", layout: "Cabine", toys: "Giochi d'acqua", speed: "Velocità" },
    pricesH: (name, year) => `Prezzi ${name}${year ? ` ${year}` : ""}`,
    period: "Periodo",
    weekly: "Prezzo a settimana",
    priceNote: "Prezzi a settimana per l'intera barca con equipaggio, in euro. Il prezzo finale dipende dalle date e lo confermiamo nella nostra offerta.",
    onRequestText: (name) => `I prezzi di ${name} sono su richiesta. Indicaci le date e ti rispondiamo entro 24 ore con il prezzo esatto.`,
    includedH: (name) => `Incluso nel noleggio di ${name}`,
    included: {
      crew: "Capitano professionista ed equipaggio",
      fuel: "Carburante per un normale programma di navigazione",
      port: "Tasse portuali in Turchia (ingresso in marina a Göcek spesso extra)",
      linen: "Lenzuola e asciugamani, pulizia giornaliera delle cabine",
      toys: "Attrezzatura da snorkeling e giochi d'acqua a bordo",
    },
    extraNoApa: "Cibo e bevande sono a parte, come pacchetto o secondo i consumi a bordo. Tutto è indicato con chiarezza nella nostra offerta.",
    extraApa: "Carburante, tasse di porto e marina, cibo e bevande sono a parte e si pagano con un fondo cassa di bordo (APA). Tutto è indicato con chiarezza nella nostra offerta.",
    apaOnly: "Tutte le spese extra: più APA (fondo cassa di bordo). Tutto è indicato con chiarezza nella nostra offerta.",
    apaLink: "Che cos'è l'APA? (inglese)",
    specsH: "Scheda tecnica",
    routesH: (port) => `Itinerari da ${port}`,
    hubLink: (hub) => `Itinerari, fasce di prezzo e come arrivare per una crociera da questo porto: ${hub}.`,
    similarH: "Barche simili",
    faq: ({ name, guests, cabins, from, high, peak, port, hub, apa }) => [
      { q: `Quanti ospiti può accogliere ${name}?`, a: `Fino a ${guests} ospiti in ${cabins} cabine.` },
      {
        q: `Quanto costa ${name} a settimana?`,
        a: from
          ? `Da ${from} a settimana per l'intera barca con equipaggio${high && peak ? `, fino a ${high} a ${peak.toLowerCase()}` : ""}. ${apa ? "Carburante, porti, cibo e bevande si aggiungono tramite il fondo cassa (APA)." : "Cibo e bevande sono a parte."}`
          : "Il prezzo è su richiesta. Mandaci le date e ricevi il prezzo esatto in 24 ore.",
      },
      { q: `Da dove parte ${name}?`, a: `Il porto base è ${port}. Itinerari e come arrivare: ${hub}.` },
      { q: `Si può prenotare una sola cabina su ${name}?`, a: `No, ${name} si noleggia solo come barca intera per il tuo gruppo, con il suo equipaggio.` },
    ],
    checkAvailability: "Verifica disponibilità",
    wa: (name, port) => `Buongiorno Barış, sono interessato a ${name} (${port}). È disponibile?`,
    boats: {
      "calm-down": {
        text: "Calm Down è un trawler di 30 m costruito nel 2023, con base a Bodrum e sei cabine per 12 ospiti: una master, due VIP, due matrimoniali e una doppia con letti separati. Due motori da 600 CV la spingono fino a 24 nodi, molto più veloce di un caicco classico: passi meno tempo in navigazione e più tempo all'ancora. Sul ponte superiore ci sono idromassaggio, bar e prendisole.",
        layout: "1 master, 2 VIP, 2 matrimoniali e 1 doppia con letti separati",
        crew: "6 persone",
        toys: "Tender, moto d'acqua, canoa, paddle board, ciambella trainata, banana, attrezzatura da snorkeling e da pesca",
      },
      "bella-mare": {
        text: "Bella Mare è un caicco di 38 m con base a Bodrum, pensato per gruppi fino a 12 persone che vogliono spazio senza rinunciare all'atmosfera del caicco classico. Le sei cabine con bagno comprendono due master e quattro matrimoniali, così due famiglie o due coppie hanno ciascuna una master. Tutte le cabine e il salone sono climatizzati, e sei persone di equipaggio, con capitano, cuoco, hostess e marinai, si occupano di pasti, rotta e ogni dettaglio.",
        layout: "2 master e 4 matrimoniali, tutte con bagno",
        crew: "6 persone: capitano, cuoco, hostess, marinai",
        extra: "Bella Mare è uno dei tre caicchi con pacchetto all inclusive fisso da Bodrum.",
      },
      "kaptan-mehmet-bugra": {
        text: "Kaptan Mehmet Bugra è un caicco di 34 m che parte da Marmaris e da Bodrum, con otto cabine fino a 18 ospiti. Due master, quattro matrimoniali e due triple lo rendono ideale per grandi famiglie e gruppi di amici. Sette persone di equipaggio, con capitano, cuoco, steward e marinai, si prendono cura di tutti, e tutte le cabine e il salone sono climatizzati.",
        layout: "2 master, 4 matrimoniali e 2 triple",
        crew: "7 persone: capitano, cuoco, steward, marinai",
      },
      "prenses-esila": {
        text: "Prenses Esila è un caicco di 32 m costruito nel 2019, con base a Marmaris e sei cabine con bagno per 12 ospiti. Due master, due matrimoniali e due triple ne fanno una delle barche migliori per famiglie con bambini. A bordo cinque persone di equipaggio: capitano, cuoco, steward e marinai.",
        layout: "2 master, 2 matrimoniali e 2 triple, tutte con bagno",
        crew: "5 persone: capitano, cuoco, steward, marinai",
      },
      "prenses-bugce": {
        text: "Prenses Bugce è un caicco di 31 m con base a Marmaris e sei cabine climatizzate con bagno per 12 ospiti, tra master e matrimoniali. Cinque persone di equipaggio, con capitano, cuoco e marinai, conducono la barca, e un tender di 4,90 m con motore da 100 CV ti porta a terra e traina i giochi d'acqua.",
        layout: "Cabine master e matrimoniali, tutte climatizzate e con bagno",
        crew: "5 persone: capitano, cuoco, marinai",
        toys: "Tender di 4,90 m con fuoribordo da 100 CV, giochi d'acqua",
      },
      "luce-del-mare": {
        text: "Luce del Mare è un caicco di 37 m costruito nel 2013 e rinnovato nel 2018, con base a Fethiye. Ospita 12 persone in cinque cabine: una master, due matrimoniali e due doppie con letti separati, con un flybridge sopra. La sua lista di giochi d'acqua è tra le più lunghe della flotta: moto d'acqua, Seabob, wakeboard, sci nautico, monosci, kneeboard, banana, canoa e paddle board.",
        layout: "1 master, 2 matrimoniali e 2 doppie con letti separati",
        crew: "5 persone, con capitano e cuoco",
        toys: "Moto d'acqua, Seabob, wakeboard, sci nautico, monosci, kneeboard, banana, ciambella, paddle board, canoa, tender",
      },
      "queen-of-rtt": {
        text: "Queen of RTT è un caicco di 32 m costruito nel 2009 e rinnovato nel 2021 e nel 2025, con base a Fethiye. Ha otto cabine, sei matrimoniali e due triple, oltre a un flybridge, smart TV e dissalatore. A bordo ci sono Seabob, scooter subacqueo, sci nautico, wakeboard, banana, canoa e paddle board.",
        layout: "6 matrimoniali e 2 triple",
        crew: "6 persone, con capitano e cuoco",
        toys: "Seabob, scooter subacqueo, sci nautico, wakeboard, banana, ciambella, canoa, paddle board, attrezzatura da snorkeling e da pesca",
      },
      "ada-deniz": {
        text: "Ada Deniz è un caicco di 34 m costruito nel 2006, con base a Fethiye e otto cabine per 16 ospiti: sei matrimoniali e due doppie con letti separati. Per un gruppo numeroso è una scelta pratica, e cinque persone di equipaggio, con capitano e cuoco, conducono la barca. A bordo paddle board, canoa, wakeboard, sci nautico, ciambella e tavola da windsurf.",
        layout: "6 matrimoniali e 2 doppie con letti separati",
        crew: "5 persone, con capitano e cuoco",
        toys: "Paddle board, canoa, wakeboard, sci nautico, ciambella, windsurf, attrezzatura da snorkeling e da pesca",
      },
      "queen-of-makri": {
        text: "Queen of Makri è un motorsailer di 40 m varato nel 2020, con base a Fethiye e sei cabine per 12 ospiti: due master, tre matrimoniali e una doppia con letti separati. Ha un idromassaggio a prua, una passerella automatica, TV e minibar nelle cabine. A bordo Sea-Doo, banana, canoa, paddle board, sci nautico, kneeboard e wakeboard.",
        layout: "2 master, 3 matrimoniali e 1 doppia con letti separati",
        crew: "6 persone, con capitano e cuoco",
        toys: "Sea-Doo, ciambella, banana, canoa, paddle board, sci nautico, kneeboard, wakeboard, attrezzatura da snorkeling, tender",
      },
    },
  },
};

export default it;
