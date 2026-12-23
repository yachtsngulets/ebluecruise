import type { Content } from "@/i18n/content/types";

/*
 * Deutsch. Suchbegriffe (Google-Vorschläge DE, 2026-12-15): "Blaue Reise Türkei", "Blaue Reise Bodrum",
 * "Gulet mieten Türkei", "Gulet Türkei chartern", "was kostet eine Blaue Reise in der Türkei".
 * Startseite = "Blaue Reise" (Kopfbegriff), Türkei-Seite = "Blaue Reise Türkei", Gulet-Seite = "Gulet mieten Türkei",
 * Hafenseiten = "Blaue Reise ab {Hafen}" / "Gulet mieten {Hafen}". Sie-Form, wie in deutschen Reiseangeboten üblich.
 */
const de: Content = {
  common: {
    faqH: "Häufige Fragen",
    readMore: "Weiterlesen",
    seeAll: "Alle ansehen",
    englishNote: "(Seite auf Englisch)",
    apaH: "Was ist APA?",
    turkey: "Türkei",
  },

  home: {
    meta: {
      title: "Blaue Reise mit privater Gulet und Crew | eBlueCruise",
      description: "Blaue Reise an der türkischen Küste: private Gulet mit Kapitän, Koch und Crew ab Bodrum, Marmaris, Fethiye oder Göcek. Geprüfte Boote, Wochenpreise, Angebot in 24 Std.",
    },
    kicker: "Segeln, schwimmen, ankommen",
    h1: "Blaue Reise mit privater Gulet",
    hero:
      "Eine Blaue Reise ist eine Woche auf einem traditionellen Holzsegler, der Gulet, mit eigener Crew. Sie fahren jeden Tag ein Stück weiter, baden in stillen Buchten, essen frisch an Bord Gekochtes und schlafen vor Anker. Am schönsten ist sie dort, wo sie erfunden wurde: auf einer [Blauen Reise in der Türkei](turkey).",
    ctaBoats: "Yachten ansehen",
    ctaQuote: "Angebot anfordern",
    intro:
      "Willkommen bei ebluecruise.com. Seit 2011 vermitteln wir Gulets und Yachten an der türkischen Ägäis- und Mittelmeerküste. Jedes Boot auf dieser Seite haben wir selbst besichtigt, die Kapitäne kennen wir persönlich. Sie mieten die ganze Gulet mit Crew nur für Ihre Gruppe und planen die Route mit dem Kapitän.",
    whyEyebrow: "Warum ebluecruise.com?",
    whyTitle: "Ihr Ansprechpartner vor Ort seit 2011",
    why: [
      { title: "Direkte Preise", text: "Sie buchen direkt beim Vermittler vor Ort, ohne Zwischenhändler. Die Preise auf dieser Seite sind die echten Wochenpreise für das ganze Boot." },
      { title: "Persönlich geprüft", text: "Wir kennen jede Gulet, jeden Kapitän und jede Küche. Wir empfehlen nur Boote, auf denen wir selbst mitfahren würden." },
      { title: "Alles organisiert", text: "Transfer vom Flughafen, Einschiffung, Wünsche zum Essen: Ein fester Ansprechpartner kümmert sich vom ersten Kontakt bis zum letzten Tag." },
      { title: "Küche an Bord", text: "Der Koch kocht jeden Tag frisch mit Zutaten aus der Region, abgestimmt auf Ihre Gruppe, auch vegetarisch oder für Kinder." },
    ],
    lowKicker: "Nebensaison 2027",
    lowTitle: (s) => `Im Mai oder Oktober segeln und rund ${s} % weniger zahlen`,
    lowText: "Leere Buchten, mildes Wetter und dieselbe Crew wie im August. Unsere Auswahl an Gulets für die ruhigen Monate.",
    lowCta: "Gulets für die Nebensaison",
    boatsEyebrow: "Geprüfte Gulets und Yachten in der Türkei",
    boatsTitle: "Unsere Yachten für Ihre Blaue Reise",
    boatsText:
      "Eine Auswahl unserer beliebtesten Boote in Bodrum, Marmaris und Fethiye, vom klassischen Holz-Gulet bis zur schnellen Trawler-Yacht. Alle Preise gelten pro Woche für das ganze Boot mit Crew. Mehr zu Preisen und Leistungen: [Gulet mieten in der Türkei](gulet).",
    portsTitle: "Wo Ihre Blaue Reise beginnt",
    ports: {
      bodrum: "Der bekannteste Hafen der Blauen Reise, mit Burg, Marina und Flughafen. Von hier in den grünen Golf von Gökova oder zu den griechischen Inseln.",
      marmaris: "Großer Naturhafen zwischen Bergen. Ideal für die stillen Buchten der Bozburun- und Datça-Halbinsel und für Symi und Rhodos.",
      fethiye: "Lebendige Hafenstadt an der lykischen Küste, nahe Ölüdeniz und dem Flughafen Dalaman. Richtung Göcek oder nach Kaş und Kekova.",
      gocek: "Kleiner Yachthafen am Golf von Fethiye, nur 25 Minuten vom Flughafen. Die 12 Inseln liegen direkt vor der Tür, ideal für Familien.",
    },
    portCta: "Routen und Preise",
    guide: [
      {
        h: "Was ist eine Blaue Reise?",
        p: [
          "Der Name kommt vom türkischen „Mavi Yolculuk“. In den 1950er-Jahren segelten Schriftsteller und Künstler aus Bodrum mit einfachen Booten die Küste entlang, badeten in einsamen Buchten und saßen bis spät an Deck. Heute ist die Blaue Reise ein Urlaub auf einer komfortablen Gulet mit eigenen Kabinen und einer Crew, die für Sie kocht. Mehr dazu: [Was ist eine Blaue Reise?](whatis)",
        ],
      },
      {
        h: "Gulet mieten: privat oder in der Kabine",
        p: [
          "Bei einer privaten Charter gehört die Gulet mit Kapitän und Crew nur Ihrer Gruppe, meist für sieben Nächte von Samstag bis Samstag. Familien und Freundesgruppen ab etwa acht Personen wählen fast immer diese Form. Wer zu zweit reist, kann auf einer Kabinenfahrt ab Bodrum auch eine einzelne Kabine buchen ([Kabinencharter, auf Englisch](/cabin-charter)).",
          "Die Gulets auf dieser Seite liegen in [Bodrum](hub:bodrum), [Marmaris](hub:marmaris), [Fethiye](hub:fethiye) und [Göcek](hub:gocek). Für ruhige Wochen mit niedrigeren Preisen lohnt ein Blick auf die [Nebensaison im Mai und Oktober](low).",
        ],
      },
    ],
    faqTitle: "Fragen zur Blauen Reise",
    faq: ({ cabin3, cabin6, from }) => [
      { q: "Was kostet eine Blaue Reise?", a: `Eine private Gulet mit Crew kostet bei uns ab ${from} pro Woche für das ganze Boot, große Luxus-Gulets in der Hochsaison deutlich mehr. Auf einer Kabinenfahrt in der Türkei zahlen Sie ab etwa ${cabin3} pro Person für 3 Nächte und ${cabin6} für 6 Nächte, mit Vollpension.` },
      { q: "Wann ist die beste Reisezeit?", a: "Die Saison läuft von April bis November. Juni und September bieten warmes Wasser und weniger Boote, Juli und August sind am heißesten und am vollsten. Mai und Oktober sind ruhig und günstiger." },
      { q: "Was ist im Preis enthalten?", a: "Bei den meisten Gulets in der Türkei sind Boot, Kapitän, Crew, Treibstoff für das normale Fahrtprogramm und Hafengebühren enthalten. Essen und Getränke kommen als Paket dazu oder werden an Bord abgerechnet. Bei einigen Luxus- und Motoryachten sowie bei allen Bareboats und Katamaranen zahlen Sie alle Nebenkosten, auch den Treibstoff, über eine Bordkasse (APA); auf jeder Bootsseite steht, was gilt. Die Einfahrt in die Marinas von Göcek kostet auf vielen Booten extra." },
      { q: "Brauche ich Segelerfahrung?", a: "Nein. Ein Berufskapitän und seine Crew fahren das Boot, kochen und kümmern sich um alles. Sie müssen nur entspannen." },
      { q: "Können wir die Route selbst wählen?", a: "Ja, bei einer privaten Charter planen Sie die Route mit dem Kapitän, je nach Wünschen und Wetter. Nur Kabinenfahrten folgen einer festen Route." },
    ],
    ctaTitle: "Bereit zum Ablegen?",
    ctaText: "Nennen Sie uns Reisezeit und Gruppengröße. Innerhalb von 24 Stunden erhalten Sie passende Yachten mit klaren Preisen.",
    heroAlt: "Gulet Bella Mare auf einer privaten Blauen Reise in der Türkei",
    lowAlt: "Gulet Prenses Esila vor Anker in einer ruhigen Bucht",
  },

  turkey: {
    meta: {
      title: "Blaue Reise Türkei: Routen, Buchten, Reisezeit & Preise | eBlueCruise",
      description: "Blaue Reise Türkei: Bodrum, Gökova, Marmaris, Göcek, Fethiye und Kekova mit der Gulet. Die schönsten Buchten, Routen, beste Reisezeit und echte Wochenpreise.",
    },
    h1: "Blaue Reise Türkei: Routen, Buchten und Reisezeit",
    sub: "Die Türkei ist die Heimat der Blauen Reise. Hier finden Sie die Reviere, die besten Monate und was eine Woche mit der Gulet kostet.",
    crumb: "Blaue Reise Türkei",
    sections: [
      {
        h: "Die Heimat der Blauen Reise",
        p: [
          "An der türkischen Küste, wo die Ägäis auf das Mittelmeer trifft, reichen Pinienwälder bis ans Wasser, antike Ruinen stehen auf einsamen Landzungen und das Meer ist so klar, dass man zehn Meter tief auf den Grund sieht. Eine Blaue Reise in der Türkei heißt: mit einer handgebauten Holz-Gulet von Bucht zu Bucht, vor dem Frühstück schwimmen und abends unter Sternen vor Anker liegen.",
        ],
      },
      {
        h: "Bodrum und der Golf von Gökova",
        p: [
          "[Bodrum](hub:bodrum) ist der bekannteste Yachthafen der Türkei, mit Kreuzritterburg, lebhafter Marina und kurzem Weg zum Flughafen. Östlich davon öffnet sich der Golf von Gökova mit einigen der grünsten und ruhigsten Ankerplätze der Küste: die Insel Orak, Çökertme, die Kleopatra-Insel mit ihrem goldenen Sand und die fjordartige Bucht von Longoz.",
        ],
      },
      {
        h: "Marmaris, Bozburun und die Datça-Halbinsel",
        p: [
          "[Marmaris](hub:marmaris) liegt in einem tiefen Naturhafen zwischen Bergen. Südlich davon verstecken die Halbinseln Bozburun und Datça das Gulet-Bauerdorf Bozburun, den ruhigen Golf von Hisarönü und Buchten, zu denen oft gar keine Straße führt. Ein Abstecher zu den griechischen Inseln Symi und Rhodos ist von hier aus leicht.",
        ],
      },
      {
        h: "Göcek, Fethiye und die 12 Inseln",
        p: [
          "Der Golf von Fethiye ist das klassische Revier für Familien. Die Marinas von [Göcek](hub:gocek) liegen nur 25 Minuten vom Flughafen Dalaman, und die 12 Inseln bieten für jede Nacht eine andere geschützte Bucht, von Tersane und dem Kleopatra-Bad bis Göbün und Sarsala. [Fethiye](hub:fethiye) bringt die Blaue Lagune von Ölüdeniz, das Schmetterlingstal und die lykischen Felsengräber dazu.",
        ],
      },
      {
        h: "Kaş, Kalkan und Kekova",
        p: [
          "Weiter östlich wird die lykische Küste am dramatischsten. Kaş ist ein entspanntes Hafenstädtchen mit antiken Gräbern mitten in den Gassen, und bei Kekova gleiten Sie mit dem Boot über eine versunkene lykische Stadt, unterhalb der Burg von Simena.",
        ],
      },
    ],
    pricesH: "Was kostet eine Blaue Reise in der Türkei?",
    pricesIntro:
      "Das sind typische Wochenpreise für eine private Gulet mit Crew, für das ganze Boot. Jede Spanne reicht vom mittleren Preis der Nebensaison bis zum mittleren Preis der Hochsaison der Gulets, die wir im jeweiligen Hafen anbieten.",
    priceLine: (port, low, high, count) => `${port}: ${low} bis ${high} pro Woche (${count} Gulets)`,
    perPerson: (low, high) =>
      `Auf alle Gäste verteilt sind das etwa ${low} bis ${high} pro Person und Woche, je nach Boot und Monat. Essen und Getränke kommen dazu; Treibstoff und Hafengebühren sind bei den meisten Gulets schon enthalten, außer bei einigen Luxus- und Motoryachten und der Marina-Einfahrt in Göcek.`,
    after: [
      {
        h: "Beste Reisezeit für die Blaue Reise",
        p: [
          "Die beste Zeit sind Mai, Juni, September und Oktober: Das Wasser ist warm und die Buchten sind ruhiger. Die Saison läuft von April bis November. Juli und August sind die heißesten und vollsten Monate, mit einem Meer um 26 bis 28 °C. Die meisten privaten Charter laufen von Samstag bis Samstag. Wer günstiger und ruhiger segeln möchte, findet passende Boote auf unserer Seite zur [Nebensaison](low).",
        ],
      },
      {
        h: "So läuft eine Gulet-Reise ab",
        p: [
          "Die traditionelle türkische Gulet ist ein handgebautes Holzschiff mit großem Achterdeck für lange Mittagessen, breiten Liegeflächen am Bug und einer Crew, die jeden Tag für Sie kocht. Viele davon stammen aus den Werften von Bozburun.",
          "Eine Blaue Reise dauert meist sieben Nächte. Sie gehen am Nachmittag an Bord, fahren ein kurzes Stück zur ersten Bucht und ziehen die Woche über von Bucht zu Bucht, mit Badestopps, Mahlzeiten an Deck und Nächten vor Anker. Am Morgen des achten Tages gehen Sie wieder von Bord.",
          "Bei einer privaten Charter gehört die Gulet nur Ihrer Gruppe: Hier finden Sie Preise und Leistungen, wenn Sie eine [Gulet in der Türkei mieten](gulet) möchten. Paare und Alleinreisende können auf einer Kabinenfahrt ab Bodrum auch eine einzelne Kabine buchen ([auf Englisch](/cabin-charter)).",
        ],
      },
    ],
    boatsEyebrow: "Chartern in der Türkei",
    boatsH: "Gulets und Yachten für Ihre Blaue Reise",
    boatsText: "Vom klassischen Holz-Gulet bis zur modernen Motoryacht, jedes Boot persönlich geprüft. Fragen Sie nach der Verfügbarkeit Ihrer Woche.",
    faqH: "Fragen zur Blauen Reise in der Türkei",
    faq: [
      { q: "Wann ist die beste Zeit für eine Blaue Reise in der Türkei?", a: "Mai, Juni, September und Oktober: Das Wasser ist warm und die Buchten sind ruhiger. Die Saison dauert von April bis November. Juli und August sind am heißesten und am vollsten, das Meer hat dann 26 bis 28 °C." },
      { q: "Wo beginnt eine Blaue Reise in der Türkei?", a: "Die meisten Gulet-Reisen starten in Bodrum, Marmaris, Fethiye oder Göcek. Bozburun auf der Halbinsel südlich von Marmaris ist ein weiterer ruhiger Starthafen." },
      { q: "Wie lange dauert eine Gulet-Reise?", a: "Meist sieben Nächte, von Samstag bis Samstag. Im Frühjahr und Herbst sind auch kurze Fahrten mit drei Nächten möglich." },
      { q: "Private Gulet oder Kabinenfahrt?", a: "Bei einer privaten Charter hat Ihre Gruppe das ganze Boot mit Kapitän und Crew; ab etwa acht Personen ist das die übliche Wahl. Paare, Freunde und Alleinreisende buchen auf einer Kabinenfahrt ab Bodrum eine einzelne Kabine mit Vollpension und fester Route." },
    ],
  },

  gulet: {
    questions: (n) => [
      { q: "Was kostet eine Blaue Reise in der Türkei?", a: `Eine private Gulet mit Crew kostet ${n.year} im Median ${n.low} pro Woche in der Nebensaison und ${n.high} in der Hochsaison, für das ganze Boot. Bei voller Belegung sind das etwa ${n.ppLow} bis ${n.ppHigh} pro Person und Woche. Eine Kabine auf der Kurzfahrt ab Bodrum gibt es ab ${n.cabin3} pro Person für 3 Nächte. Günstiger reisen Sie in der [Nebensaison](low).` },
      { q: "Kann man in Kroatien eine Gulet mieten?", a: `Ja. Wir bieten in Kroatien ${n.hrCount} Yachten mit Kapitän und Crew an, von Gulets über Motorsegler bis zu Motoryachten, deshalb brauchen Sie keinen Bootsführerschein. Die Routen starten in Split oder Dubrovnik. In Kroatien kommen alle Nebenkosten extra dazu, und jedes Boot hat seine eigene Preisliste, die in Ihrem Angebot steht: [Angebot anfordern](quote).` },
      { q: "Gibt es die Blaue Reise auch in Griechenland?", a: `Ja. In Griechenland haben wir ${n.grCount} Gulets ab Kos, Rhodos und Athen; die Hälfte kostet ab ${n.grMedian} pro Woche oder weniger, für das ganze Boot mit Crew. Zu zweit buchen Sie eine Kabinenfahrt ab Kos, Rhodos oder Korfu, ab ${n.grCabin} pro Person für 7 Nächte mit Halbpension. Fragen Sie uns: [Angebot anfordern](quote).` },
      { q: "Wann sollte man eine Blaue Reise für 2027 buchen?", a: "Für Juli und August 2027 buchen Sie Ihre Blaue Reise am besten so früh wie möglich, denn das ist die gefragteste Zeit, und die beliebten und großen Gulets sind zuerst ausgebucht. Für Mai, Juni, September und Oktober gibt es meist auch kurzfristig noch mehr Auswahl, zu niedrigeren Preisen. Mehr dazu in der [Nebensaison](low)." },
    ],
    meta: {
      title: "Gulet mieten in der Türkei: Preise & Yachten mit Crew | eBlueCruise",
      description: "Gulet mieten in der Türkei mit Kapitän, Koch und Crew: echte Wochenpreise für das ganze Boot, was inklusive ist und geprüfte Gulets in Bodrum, Marmaris und Fethiye.",
    },
    h1: "Gulet mieten in der Türkei",
    sub: "Die ganze Gulet mit Kapitän, Koch und Crew nur für Ihre Gruppe. Echte Wochenpreise, klare Leistungen, persönlich geprüfte Boote.",
    crumb: "Gulet mieten",
    intro: [
      "Eine Gulet ist ein traditionelles türkisches Holzschiff mit zwei oder drei Masten, breitem Achterdeck und eigenen Kabinen mit Bad. Wenn Sie eine Gulet mieten, chartern Sie das ganze Boot mit Crew: Niemand sonst ist an Bord, und die Route planen Sie mit dem Kapitän. So wird die Gulet zur schwimmenden Ferienvilla für Familien, Freundesgruppen oder eine Feier.",
      "Die Preise unten stammen direkt aus unseren aktuellen Preislisten und gelten pro Woche für das ganze Boot. Sie ändern sich mit dem Monat: Mai und Oktober sind am günstigsten, Juli und August am teuersten.",
    ],
    stats: {
      from: "Ab",
      median: "Die Hälfte der Boote ab",
      top: "Größte Yachten, Hochsaison",
      note: (n) => `Berechnet aus den Wochenpreisen der ${n} Boote mit Crew, die wir in der Türkei anbieten.`,
    },
    boatsH: "Gulets zum Mieten",
    boatsText: "Eine Auswahl unserer Gulets in Bodrum, Marmaris und Fethiye. Weitere Boote, auch Trawler und Motorsegler, finden Sie auf der Seite [Blaue Reise Türkei](turkey).",
    sections: [
      {
        h: "Welche Gulet passt zu Ihrer Gruppe?",
        p: [
          "Die Größe zählt mehr als alles andere. Für sechs bis acht Gäste reicht eine Gulet mit drei oder vier Kabinen, zwölf Gäste brauchen sechs Kabinen, und ab 16 Personen kommen große Gulets mit acht Kabinen in Frage, etwa die [Kaptan Mehmet Bugra](boat:kaptan-mehmet-bugra) oder die [Ada Deniz](boat:ada-deniz).",
          "Familien mit Kindern achten auf Dreibettkabinen wie auf der [Prenses Esila](boat:prenses-esila). Wer viel Platz und Komfort sucht, wählt eine große Gulet wie die [Bella Mare](boat:bella-mare) mit sechs Kabinen auf 38 Metern. Und wer schneller vorankommen will, ist mit der Trawler-Yacht [Calm Down](boat:calm-down) gut beraten.",
        ],
      },
      {
        h: "Wo Sie eine Gulet mieten können",
        p: [
          "Die meisten Gulets liegen in [Bodrum](hub:bodrum), [Marmaris](hub:marmaris) und [Fethiye](hub:fethiye); [Göcek](hub:gocek) ist der kürzeste Weg vom Flughafen Dalaman. Auf den Hafenseiten finden Sie Routen, Preisspannen und die Anreise.",
        ],
      },
    ],
    includedH: "Im Charterpreis einer Gulet in der Türkei enthalten",
    included: [
      "Kapitän und Crew mit Koch",
      "Treibstoff für das normale Fahrtprogramm",
      "Hafengebühren in der Türkei",
      "Bettwäsche, Handtücher, tägliche Kabinenreinigung",
      "Schnorchelausrüstung und Kajak oder SUP (die meisten Boote)",
    ],
    extra:
      "Essen und Getränke kommen als Paket dazu oder werden an Bord abgerechnet. Bei einigen Luxus- und Motoryachten sowie bei allen Bareboats und Katamaranen sind alle Nebenkosten, auch der Treibstoff, nicht enthalten und werden über eine Bordkasse bezahlt, die APA ([was ist APA?](/what-is-apa)). Die Einfahrt in die Marinas von Göcek kostet auf vielen Booten extra. In Ihrem Angebot steht alles klar aufgeschlüsselt.",
    stepsH: "So mieten Sie eine Gulet",
    steps: [
      { title: "Anfrage senden", text: "Reisezeit, Gruppengröße und Wünsche ins Formular eintragen. Das dauert zwei Minuten." },
      { title: "Angebot in 24 Stunden", text: "Sie erhalten freie Boote mit Fotos, Wochenpreis und allen Nebenkosten." },
      { title: "Boot reservieren", text: "Charter-Vertrag (MYBA-Standard) und Anzahlung sichern Ihre Woche." },
      { title: "Route planen", text: "Mit dem Kapitän stimmen Sie die Route, das Essen und den Transfer ab." },
    ],
    faqH: "Fragen zum Gulet mieten",
    faq: ({ from, median }) => [
      { q: "Was kostet es, eine Gulet in der Türkei zu mieten?", a: `Bei uns ab ${from} pro Woche für das ganze Boot mit Crew. Die Hälfte der Boote kostet in der Nebensaison ${median} oder weniger pro Woche. Große Luxus-Gulets im Juli und August liegen deutlich darüber.` },
      { q: "Kann man eine Gulet auch für weniger als eine Woche mieten?", a: "In der Hochsaison wird fast immer wochenweise von Samstag bis Samstag vermietet. Im April, Mai, Juni, September, Oktober und November nehmen viele Boote auch kurze Fahrten mit drei Nächten an." },
      { q: "Ist das Essen im Preis enthalten?", a: "Nein, Essen und Getränke kommen dazu. Sie wählen ein Verpflegungspaket (zum Beispiel Vollpension) oder zahlen an Bord nach Verbrauch. Der Koch kauft frisch auf den Märkten ein." },
      { q: "Brauche ich einen Bootsführerschein?", a: "Nein. Eine Gulet wird immer mit Berufskapitän und Crew vermietet." },
    ],
  },

  hub: {
    crumbTurkey: "Blaue Reise Türkei",
    routesH: (n) => `Routen ab ${n}`,
    routesNote: "Alle Routen dauern sieben Nächte. Bei einer privaten Charter passt der Kapitän die Route an Ihre Wünsche und an das Wetter an.",
    pricesH: (n) => `Preise für eine Gulet ab ${n}`,
    statFrom: "Ab",
    statMedian: "Die Hälfte der Boote ab",
    statTop: "Größte Boote, Hochsaison",
    week: "Woche",
    upTo: "bis",
    pricesText: (count, n) =>
      `Diese Zahlen beziehen sich auf die ${count} Boote mit Crew und Preisliste in ${n}. Die Preise gelten für das ganze Boot, nicht pro Person. Sie steigen von der Nebensaison im Frühjahr und Herbst bis zur Hochsaison im Juli und August, und am meisten zählt die Größe des Boots.`,
    includedText:
      "Bei den meisten Gulets in der Türkei sind Boot, Kapitän und Crew, Treibstoff für das normale Fahrtprogramm und Hafengebühren im Wochenpreis enthalten. Essen und Getränke kommen als Paket dazu. Ausnahmen sind einige Luxus- und Motoryachten sowie die Marina-Einfahrt in Göcek. Mehr zu Preisen und Leistungen: [Gulet mieten in der Türkei](gulet).",
    boatsEyebrow: (n) => `Chartern ab ${n}`,
    boatsH: (n) => `Gulets und Yachten für ${n}`,
    boatsText: (n) => `Eine Auswahl unserer Boote für eine Blaue Reise ab ${n}. Die Preise gelten pro Woche für das ganze Boot.`,
    fleetLink: (count, n) => `Alle ${count} Boote in ${n} ansehen (Seite auf Englisch)`,
    arrivalH: "Anreise",
    bestTimeH: (n) => `Beste Reisezeit für ${n}`,
    seasonsIntro: "Die Gulet-Saison läuft von April bis November:",
    seasons: [
      { m: "Mai und Juni", text: "warme Tage, weniger Boote in den Buchten und niedrigere Preise als in der Hochsaison. Das Meer ist im Mai noch frisch und ab Juni angenehm." },
      { m: "Juli und August", text: "die heißesten und vollsten Monate mit dem wärmsten Meer und den höchsten Preisen. Für diese Wochen früh buchen." },
      { m: "September und Oktober", text: "im September ist das Meer am wärmsten, die Buchten werden leerer und die Preise sinken wieder. Der Oktober ist ruhiger und milder." },
    ],
    faqH: (n) => `Fragen zur Blauen Reise ab ${n}`,
    faqPrice: (n, min, max, count, median) => ({
      q: `Was kostet eine Gulet ab ${n}?`,
      a: `Die Wochenpreise für das ganze Boot mit Crew beginnen bei ${min} und reichen in der Hochsaison bis ${max} für die größten Boote. Die Hälfte der ${count} Boote mit Preisliste beginnt bei ${median} pro Woche oder weniger. Der genaue Preis hängt von Ihren Daten ab.`,
    }),
    faqRoutes: (n, count) => ({
      q: `Welche Routen starten in ${n}?`,
      a: `Ab ${n} bieten wir ${count} Routen mit sieben Nächten an, als Rundreise oder als Einwegfahrt zu einem anderen Hafen. Bei einer privaten Charter kann der Kapitän die Route nach Ihren Wünschen und dem Wetter ändern.`,
    }),
    faqArrival: (n) => `Wie komme ich in ${n} zum Boot?`,
    faqIncluded: {
      q: "Was ist im Wochenpreis enthalten?",
      a: "Bei den meisten Gulets in der Türkei: Boot, Kapitän, Crew, Treibstoff für das normale Fahrtprogramm und Hafengebühren. Essen und Getränke kommen als Paket dazu oder werden an Bord abgerechnet. Bei einigen Luxus- und Motoryachten sowie bei allen Bareboats und Katamaranen zahlen Sie alle Nebenkosten, auch den Treibstoff, über eine Bordkasse (APA); auf jeder Bootsseite steht, was gilt. Die Einfahrt in die Marinas von Göcek kostet auf vielen Booten extra.",
    },
    related: "Weitere Häfen",
    ports: {
      bodrum: {
        meta: {
          title: "Blaue Reise ab Bodrum: Gulet mieten, Routen & Preise | eBlueCruise",
          description: "Blaue Reise ab Bodrum: Routen in den Golf von Gökova und zu den griechischen Inseln, Gulets mit Crew und echte Wochenpreise, Anreise und beste Reisezeit.",
        },
        h1: "Blaue Reise ab Bodrum",
        sub: (r, b) => `${r} Gulet-Routen, ${b} Boote in Bodrum und echte Wochenpreise für eine private Charter.`,
        intro:
          "Bodrum ist der bekannteste Starthafen für eine Blaue Reise an der türkischen Ägäis. Weiße Häuser ziehen sich um zwei Buchten unter der Burg St. Peter, im Hafen liegen klassische Holz-Gulets, und nach wenigen Stunden ankern Sie in einer stillen Pinienbucht. Ab Bodrum bleiben Sie im geschützten Golf von Gökova, fahren zu den griechischen Inseln der nördlichen Dodekanes oder segeln in einer Woche an der Küste entlang nach Bozburun, Marmaris, Göcek oder Fethiye.",
        coast:
          "Östlich liegt der Golf von Gökova mit der Insel Orak, dem Fischerdorf Çökertme, den Sieben Inseln, den Buchten Longoz und Tuzla, der Kleopatra-Insel (Sedir) und dem English Harbour. Westlich sind Kos und die Inseln der nördlichen Dodekanes nur eine kurze Fahrt entfernt. Bodrum hat auch die größte Flotte auf unserer Seite, also die größte Auswahl an Bootsgrößen und Budgets.",
        routes: [
          { name: "Golf von Gökova, Rundreise", line: "Orak, Çökertme und die Sieben Inseln, Longoz und Tuzla, Kleopatra-Insel und English Harbour, zurück nach Bodrum." },
          { name: "Nördliche Dodekanes (Griechenland)", line: "Kos und Leros, Patmos, Lipsi, Arki und Marathi, Kalymnos und Pserimos, zurück nach Bodrum." },
          { name: "Golf von Hisarönü, Rundreise", line: "Kara Ada, Palamutbükü, Bencik, Orhaniye und Selimiye, Bozburun, Datça mit Ausflug nach Knidos." },
          { name: "Bodrum nach Fethiye oder Göcek", line: "Einwegfahrt: Orak, Knidos und Datça, Bozburun, Serçe, Ekincik mit Dalyan, die Buchten von Göcek." },
          { name: "Bodrum nach Marmaris oder Bozburun", line: "Einwegfahrt über Knidos, Datça, Selimiye und Bozukkale (Loryma)." },
        ],
        arrival:
          "Der nächste Flughafen ist Milas-Bodrum (BJV), etwa 40 Minuten mit Taxi, Privattransfer oder dem Havaş-Flughafenbus. Die Gulets legen im Hafen von Bodrum unterhalb der Burg oder in der Milta Bodrum Marina ab, beide im Zentrum. Den genauen Liegeplatz nennt Ihnen der Kapitän einige Tage vor der Abfahrt.",
        weather: "Bodrum hat heiße, trockene Sommer mit 30 bis 34 °C am Tag und einer angenehmen Brise am Nachmittag.",
        extraFaq: [
          {
            q: "Gibt es eine Blaue Reise ab Bodrum mit All inclusive?",
            a: "Ja, auf drei Gulets mit festem All-inclusive-Wochenpreis: Boot, Crew, Treibstoff, alle Mahlzeiten, Softdrinks, Wein und Flughafentransfer. Eine davon ist die [Bella Mare](boat:bella-mare). Details und Monatspreise stehen auf unserer [englischen All-inclusive-Seite](/all-inclusive-gulet-cruise-bodrum). Für jedes andere Boot stellen wir auf Wunsch ein Paket zusammen.",
          },
        ],
      },
      marmaris: {
        meta: {
          title: "Blaue Reise ab Marmaris: Gulet mieten, Routen & Preise | eBlueCruise",
          description: "Blaue Reise ab Marmaris: Routen nach Bozburun, Datça, Göcek und zu den griechischen Inseln Symi und Rhodos. Gulets mit Crew, Wochenpreise und Anreise.",
        },
        h1: "Blaue Reise ab Marmaris",
        sub: (r, b) => `${r} Gulet-Routen, ${b} Boote in Marmaris und echte Wochenpreise für eine private Charter.`,
        intro:
          "Marmaris liegt in einem tiefen Naturhafen, umgeben von pinienbewachsenen Bergen, dort wo Ägäis und Mittelmeer zusammentreffen. Die Marinas sind ein großer Stützpunkt für Gulets und Yachten, deshalb ist Marmaris einer der flexibelsten Starthäfen. Ab Marmaris fahren Sie nach Osten Richtung Ekincik, Dalyan und Göcek, nach Süden in die stillen Golfe der Bozburun-Halbinsel oder hinüber zu den griechischen Inseln Symi und Rhodos.",
        coast:
          "Die Golfe von Hisarönü und Yeşilova um Bozburun und Selimiye gehören zu den geschütztesten Gewässern der Küste. Weiter östlich erreichen Sie das antike Loryma bei Bozukkale, den Hafen Serçe, Ekincik und den Fluss von Dalyan, danach die Inseln von Göcek.",
        routes: [
          { name: "Marmaris, Rundreise über Bozburun", line: "Kadırga, Serçe und Bozukkale, Bozburun, Bencik, Orhaniye und Selimiye, Datça, Paradiesinsel." },
          { name: "Südliche Dodekanes (Griechenland)", line: "Rhodos mit Altstadt und Lindos, Symi mit Panormitis, Nisyros, Datça, zurück nach Marmaris." },
          { name: "Marmaris nach Fethiye", line: "Einwegfahrt: Serçe, Bozukkale, Ekincik mit Ausflug nach Dalyan (Kaunos), Göcek, Yassıca-Inseln." },
          { name: "Marmaris nach Bodrum", line: "Einwegfahrt: Serçe, Bozburun, Selimiye, Datça, Knidos, Orak." },
        ],
        arrival:
          "Der nächste Flughafen ist Dalaman (DLM), etwa 1,5 Stunden mit dem Auto. Vom Flughafen Milas-Bodrum sind es etwa 2,5 bis 3 Stunden. Die Gulets legen im Hafen von Marmaris, in der Netsel Marina oder in der Marmaris Yacht Marina ab. Netsel und der Hafen liegen im Zentrum, die Yacht Marina etwa 10 Minuten mit dem Taxi entfernt.",
        weather: "Marmaris gehört zu den wärmsten Orten der Küste, mit 32 bis 36 °C im Sommer, und die Bucht ist vor starkem Wind geschützt.",
      },
      fethiye: {
        meta: {
          title: "Blaue Reise ab Fethiye: Gulet mieten, Routen & Preise | eBlueCruise",
          description: "Blaue Reise ab Fethiye: Routen nach Göcek und zu den 12 Inseln, nach Kaş und Kekova oder nach Marmaris. Gulets mit Crew, echte Wochenpreise, Anreise ab Dalaman.",
        },
        h1: "Blaue Reise ab Fethiye",
        sub: (r, b) => `${r} Gulet-Routen, ${b} Boote in Fethiye und echte Wochenpreise für eine private Charter.`,
        intro:
          "Fethiye ist eine lebendige Hafenstadt an der lykischen Küste, in einer weiten Bucht voller Inseln, mit antiken Felsengräbern über der Stadt und der Blauen Lagune von Ölüdeniz ganz in der Nähe. Ab Fethiye segeln Sie nach Westen durch die Inseln von Göcek, nach Osten nach Kalkan, Kaş und zur versunkenen Stadt von Kekova, oder in einer Woche an der Küste entlang nach Marmaris, Bozburun oder Bodrum.",
        coast:
          "Westlich von Fethiye liegen die Yassıca-Inseln, die Insel Tersane und das Kleopatra-Bad im Golf von Göcek. Östlich warten die Insel Gemiler (St. Nikolaus), das Schmetterlingstal, Kalkan und Kaş, dann die Region Kekova mit der Burg von Simena und den Ruinen unter Wasser. Fischmarkt und Dienstagsmarkt liegen nah am Hafen.",
        routes: [
          { name: "Kaş, Kalkan und Kekova, Rundreise", line: "Gemiler, Schmetterlingstal und Ölüdeniz, Kalkan, Kaş, Kekova mit Simena und der versunkenen Stadt, Myra." },
          { name: "Göcek und die 12 Inseln, Rundreise", line: "Ölüdeniz und Gemiler, Sarsala, Kleopatra-Bad und Tersane, Yassıca-Inseln, Göcek, Kızılada." },
          { name: "Fethiye nach Marmaris", line: "Einwegfahrt: Göcek-Inseln, Ekincik mit Dalyan, Serçe, Bozukkale, Paradiesinsel." },
          { name: "Fethiye nach Bodrum", line: "Einwegfahrt: Göcek, Dalyan, Bozukkale, Datça, Knidos, Orak." },
        ],
        arrival:
          "Der nächste Flughafen ist Dalaman (DLM), etwa 50 Minuten mit dem Auto. Die Gulets legen im Hafen von Fethiye oder in der Ece Marina an der Uferpromenade ab, zu Fuß erreichbar vom Zentrum und vom Fischmarkt.",
        weather: "Fethiye hat heiße Sommer mit 32 bis 36 °C, und das Meer ist von Ende Mai bis Oktober warm.",
        extraFaq: [
          {
            q: "Welcher Flughafen liegt am nächsten bei Fethiye?",
            a: "Der Flughafen Dalaman (DLM), etwa 50 Minuten mit dem Auto. Zwischen Flughafen und Stadt fahren Taxis und Privattransfers.",
          },
        ],
      },
      gocek: {
        meta: {
          title: "Blaue Reise ab Göcek: Gulet mieten, 12 Inseln & Preise | eBlueCruise",
          description: "Blaue Reise ab Göcek: die 12 Inseln, Kleopatra-Bad und die lykische Küste bis Kekova. Gulets mit Crew, Wochenpreise und der kürzeste Transfer vom Flughafen Dalaman.",
        },
        h1: "Blaue Reise ab Göcek",
        sub: (r, b) => `${r} Gulet-Routen, Boote aus Göcek und dem nahen Fethiye (${b}) und echte Wochenpreise.`,
        intro:
          "Göcek ist ein kleiner, eleganter Yachthafen am Ende des Golfs von Fethiye, nur 25 Minuten vom Flughafen Dalaman. Sechs Marinas, ruhiges Wasser und die 12 Inseln direkt vor der Tür machen Göcek zu einem der einfachsten und geschütztesten Starthäfen, besonders für Familien. Ab Göcek bleiben Sie zwischen den Inseln und Buchten des Golfs oder fahren nach Osten an der lykischen Küste entlang bis Kaş und Kekova.",
        coast:
          "Zu den 12 Inseln gehören die Yassıca-Inseln mit flachem, türkisem Wasser, die Insel Tersane mit alten Ruinen, das Kleopatra-Bad mit römischen Resten unter Wasser und die geschützten Buchten Göbün, Sarsala und Bedri Rahmi. Westlich ist der Fluss von Dalyan mit seinen Felsengräbern ein leichter Ausflug ab Ekincik. Die meisten Gulets für Göcek liegen im nahen Fethiye, rund 30 km entfernt; ob ein Boot Sie direkt in Göcek abholt, klären wir in Ihrem Angebot.",
        routes: [
          { name: "Göcek und die 12 Inseln, Rundreise", line: "Yassıca-Inseln, Tersane und Domuz, Kleopatra-Bad und Bedri Rahmi, Sarsala, Ekincik mit Ausflug nach Dalyan." },
          { name: "Göcek nach Kaş und Kekova", line: "Einwegfahrt: Ölüdeniz und Gemiler, Yedi Burunlar, Kaş, die versunkene Stadt von Kekova, Üçağız und die Burg von Simena." },
        ],
        arrival:
          "Der nächste Flughafen ist Dalaman (DLM), etwa 25 Minuten mit dem Auto, der kürzeste Flughafentransfer aller großen Gulet-Häfen der Türkei. Die Gulets legen in einer der Marinas von Göcek ab, etwa D-Marin Göcek, Skopea Marina oder am Gemeindekai, alle zu Fuß vom Ortskern erreichbar.",
        weather: "Göcek hat heiße Sommer mit 32 bis 36 °C und sehr ruhige See, weil der Golf vor starkem Wind geschützt ist. Das Wasser bleibt bis weit in den Oktober warm.",
      },
    },
  },

  low: {
    questions: (n) => [
      { q: "Kann man eine Blaue Reise im Oktober oder November machen?", a: `Ja, die Saison an der türkischen Küste dauert bis November. Die erste Oktoberhälfte fühlt sich meist noch wie Sommer an, mit einem Meer über 20 °C. Später im Herbst wird das Wetter wechselhafter, dann wählen die Kapitäne geschützte Routen. Im Herbst sind auch kurze Fahrten mit drei Nächten möglich. Boote und Routen: [Blaue Reise ab Bodrum](hub:bodrum).` },
    ],
    meta: (year, save) => ({
      title: `Gulet in der Nebensaison ${year}: Blaue Reise im Mai & Oktober | eBlueCruise`,
      description: `Private Gulets in der Türkei für Mai, Anfang Juni, Ende September und Oktober ${year}: ausgewählte Boote, echte Wochenpreise (meist ${save} % unter August) und die passenden Routen.`,
    }),
    crumb: "Nebensaison",
    h1: (year) => `Gulet in der Nebensaison ${year}: Mai und Oktober`,
    sub: (save) => `Dasselbe Boot, dieselbe Crew, dieselbe Route, aber leere Buchten und ein Wochenpreis, der meist ${save} % unter dem teuersten Sommermonat liegt.`,
    intro: [
      "In der Nebensaison sind die Ausflugsboote und die großen Flottillen aus dem August verschwunden. Buchten, in denen im Sommer Anker an Anker liegt, teilen Sie sich im Mai oft mit zwei oder drei Booten. Die Tage sind warm statt heiß, ideal für einen Spaziergang nach Knidos oder Kaunos, und die Crew hat Zeit für Ihre Wünsche.",
      "Die Preise unten kommen direkt aus unseren Preislisten. Der Vergleich zeigt die günstigste Woche im Mai oder Oktober gegenüber der teuersten Woche des Jahres, für genau dasselbe Boot.",
    ],
    monthsH: "Die ruhigen Monate im Überblick",
    monthsHead: ["Monat", "Meer", "So fühlt es sich an", "Preis"],
    months: [
      ["Ende April", "17–19 °C", "Frühling: grüne Hügel, wilde Blumen, frisches Wasser", "Am günstigsten, auf Booten, die im April fahren"],
      ["Mai", "19–21 °C", "Warme Tage, kühle Abende, die Buchten fast für sich", "Niedrig"],
      ["Anfang Juni", "22–23 °C", "Der Sommer kommt vor den Schulferien", "Zwischensaison"],
      ["Ende September", "24–25 °C", "Das wärmste Meer des Jahres, die Menge ist weg", "Zwischensaison"],
      ["Oktober", "21–23 °C", "Goldenes Licht, stille Häfen, ruhige erste Wochen", "Niedrig"],
    ],
    picksH: "Unsere Gulets für Mai und Oktober",
    picksIntro: "Diese Boote haben eine bestätigte Preisliste für 2027 und eignen sich besonders für die ruhigen Monate.",
    save: (p) => `${p} % günstiger als in der Hochsaison`,
    lowLabel: "Mai / Oktober ab",
    peakLabel: "Teuerste Woche",
    routeLabel: "Passende Route",
    picks: {
      "prenses-esila": "Gebaut 2019 und jeden Winter überholt, startet sie jede Saison in Top-Zustand. Breite Decks, viele Wassersportgeräte und eine fünfköpfige Crew, von der zwei oder drei gut Englisch sprechen. Zwei Dreibettkabinen machen sie ideal für Familien, und im Mai und Oktober sinkt ihr Preis um über 40 %.",
      "prenses-bugce": "Wie die Esila wird sie jedes Jahr überholt und auf hohem Niveau gehalten. Sechs klimatisierte Kabinen mit Bad, viele Wassersportgeräte und ein 4,90 m langes Beiboot mit 100 PS, das Sie in die Dörfer bringt, während die Gulet in einer ruhigen Bucht wartet.",
      "kaptan-mehmet-bugra": "Acht Kabinen für bis zu 18 Gäste und eine siebenköpfige Crew. Große Gruppen spüren die Ersparnis am stärksten: Im Mai und Oktober kostet sie etwa die Hälfte des Augustpreises, auf alle Gäste verteilt oft weniger als eine Hotelwoche an derselben Küste.",
      "bella-mare": "Eine 38-m-Gulet mit voller Crew samt Hostess und Klimaanlage in allen Kabinen und im Salon. Ihre Größe passt zu einer längeren Einwegfahrt: Im Frühjahr und Herbst bleibt der Service gleich, nur der Preis sinkt.",
      "calm-down": "Eine Trawler-Yacht von 2023 mit bis zu 24 Knoten, Whirlpool auf dem Oberdeck und sechs Mann Crew. Im Frühjahr und Herbst sind die Tage kürzer: Sie legen die Strecke schnell zurück und haben den Nachmittag vor Anker.",
    },
    routes: {
      "prenses-esila": "Marmaris, Golf von Hisarönü, zurück nach Marmaris",
      "prenses-bugce": "Marmaris, Golf von Hisarönü, zurück nach Marmaris",
      "kaptan-mehmet-bugra": "Marmaris, Golf von Hisarönü, zurück nach Marmaris",
      "bella-mare": "Einwegfahrt von Bodrum über den Golf von Hisarönü nach Göcek",
      "calm-down": "Bodrum zu den griechischen Inseln der nördlichen Dodekanes",
    },
    inclusiveNote: "Auf Prenses Esila, Prenses Bugce, Kaptan Mehmet Bugra und Bella Mare können wir in der Nebensaison auf Wunsch Vollpension und Getränke zu einem Sonderpreis dazubuchen. Fragen Sie danach, wenn Sie uns Ihre Daten schicken, und Sie erhalten einen Gesamtpreis.",
    sections: [
      {
        h: "Warum die Nebensaison so gut passt",
        p: [
          "Im Frühling sind die Pinienhügel frisch und die Kräuter blühen, im Herbst wird das Licht weicher und das Meer behält seine Sommerwärme. Kapitäne und Köche sind ausgeruht, und eine Planänderung für den Wind, einen Markt oder ein langes Mittagessen an Land ist kein Problem.",
          "Am besten eignen sich geschützte Reviere wie der Golf von Gökova ab [Bodrum](hub:bodrum), die Golfe von Hisarönü ab [Marmaris](hub:marmaris) und die Inseln von [Göcek](hub:gocek). Weitere Boote und alle Leistungen finden Sie unter [Gulet mieten in der Türkei](gulet).",
        ],
      },
    ],
    faqH: "Fragen zur Nebensaison",
    faq: (save) => [
      { q: "Wann ist Nebensaison für eine Gulet in der Türkei?", a: "Nebensaisonpreise gelten im Mai und Oktober, auf manchen Booten auch Ende April und Anfang November. Juni und September sind Zwischensaison, Juli und August Hochsaison." },
      { q: "Wie viel günstiger ist eine Gulet im Mai oder Oktober?", a: `Auf den Booten dieser Seite liegt die Woche in der Nebensaison meist ${save} % unter der teuersten Sommerwoche, für genau dasselbe Boot, dieselbe Crew und dieselbe Route.` },
      { q: "Kann man im Mai schon baden?", a: "Für die meisten Gäste ja. Das Meer hat im Mai etwa 19 bis 21 °C und wird im Lauf des Monats schnell wärmer. Ende Mai ist deutlich wärmer als Anfang Mai." },
      { q: "Haben Restaurants und Dörfer in der Nebensaison geöffnet?", a: "An der türkischen Küste ja: Hafenstädte und die meisten Dorfrestaurants sind im Mai und Oktober geöffnet." },
    ],
  },

  whatis: {
    questions: (n) => [
      { q: "Ist eine Blaue Reise mit Kindern geeignet?", a: `Ja, eine private Blaue Reise eignet sich sehr gut für Familien mit Kindern. Boot, Crew und Route gehören nur Ihrer Gruppe, und Sie bestimmen, welche Buchten Sie ansteuern und wie lange gebadet wird. Unsere Kabinenfahrten in der Türkei nehmen dagegen keine Kinder unter 10 Jahren auf. Passende Boote finden Sie unter [Gulet mieten in der Türkei](gulet).` },
      { q: "Wie läuft ein Tag auf einer Gulet-Reise ab?", a: "Ein Tag auf einer Gulet-Reise beginnt mit dem Frühstück an Deck in einer ruhigen Bucht und einem ersten Bad im Meer; danach fährt die Gulet ein Stück weiter zur nächsten Bucht. Mittags kocht die Crew, am Nachmittag wird geschwommen, geschnorchelt oder ein Dorf besucht, und abends ankert das Boot über Nacht. Beispiele finden Sie bei der [Blauen Reise in der Türkei](turkey)." },
    ],
    meta: {
      title: "Was ist eine Blaue Reise? Bedeutung, Ablauf & Kosten | eBlueCruise",
      description: "Was ist eine Blaue Reise? Eine Woche auf einer Holz-Gulet mit Kapitän, Koch und Crew. Woher der Name kommt, wie ein Tag an Bord aussieht und was sie kostet.",
    },
    crumb: "Was ist eine Blaue Reise?",
    h1: "Was ist eine Blaue Reise?",
    sub: "Eine Woche auf einer Holz-Gulet mit eigenem Kapitän, Koch und Crew. Türkise Buchten, frisches Essen, antike Ruinen und nichts zu planen.",
    sections: [
      {
        h: "Ein Urlaub, der mit Ihnen reist",
        p: [
          "Bei einer Blauen Reise reisen Hotel, Restaurant und Badeplatz mit Ihnen. Jeden Tag fährt die Gulet ein paar Stunden zur nächsten Bucht, oft zu einer, die nur vom Wasser aus erreichbar ist. Sie packen einmal aus, schwimmen, wann Sie möchten, und die Crew kümmert sich um alles andere.",
        ],
      },
      {
        h: "Woher der Name kommt: Mavi Yolculuk",
        p: [
          "„Blaue Reise“ ist die Übersetzung des türkischen „Mavi Yolculuk“. Bekannt machte den Begriff der Schriftsteller Cevat Şakir Kabaağaçlı, genannt der „Fischer von Halikarnassos“, mit seinem Freundeskreis. In den 1950er- und 1960er-Jahren fuhren sie von Bodrum aus an der Ägäis- und Mittelmeerküste entlang, hielten in stillen Buchten, schwammen, diskutierten und aßen lange an Deck.",
          "Die Schriftstellerin Azra Erhat beschrieb diese Fahrten in ihrem Buch „Mavi Yolculuk“ von 1962, und das Buch machte den Namen bekannt. Heute bedeutet Blaue Reise einen Gulet-Urlaub an derselben Küste. Die Boote haben inzwischen eigene Kabinen und eine Crew, die für Sie kocht, aber die Idee ist geblieben: langsame Tage auf dem Meer, gutes Essen und gute Gesellschaft.",
        ],
      },
      {
        h: "Wo die Blaue Reise stattfindet",
        p: [
          "Die klassischen Routen beginnen in [Bodrum](hub:bodrum), [Marmaris](hub:marmaris), [Fethiye](hub:fethiye) und [Göcek](hub:gocek). Alle Reviere, die beste Reisezeit und typische Preise finden Sie auf unserer Seite zur [Blauen Reise in der Türkei](turkey). Gulets fahren auch durch die griechische Dodekanes und an der kroatischen Küste.",
        ],
      },
    ],
    dayH: "Ein Tag an Bord",
    day: [
      { time: "Morgen", text: "Frühstück auf dem Achterdeck, ein Sprung ins Meer direkt vom Boot, dann zwei oder drei Stunden Fahrt zur nächsten Bucht." },
      { time: "Mittag", text: "Mittagessen vor Anker in einer stillen Bucht. Der Koch kocht jeden Tag frisch und regional, von Meze und Salaten bis zu gegrilltem Fisch." },
      { time: "Nachmittag", text: "Schwimmen, Schnorcheln, Stand-up-Paddeln oder ein Nickerchen im Schatten. An manchen Tagen ein Dorfspaziergang oder eine antike Stätte." },
      { time: "Abend", text: "Abendessen unter Sternen in einer geschützten Bucht oder einem kleinen Hafen. Kein Kofferpacken, kein Check-out, kein Verkehr." },
    ],
    waysH: "Drei Arten, eine Blaue Reise zu machen",
    ways: [
      { title: "Private Gulet", price: () => "Ab etwa 5.000 € pro Woche für das ganze Boot", text: "Yacht, Crew und Route nur für Ihre Gruppe. Ideal für Familien, Freunde und Feiern.", href: "gulet", cta: "Gulet mieten" },
      { title: "Kabinenfahrt", price: ({ cabin3 }) => `Ab ${cabin3} pro Person für 3 Nächte`, text: "Eine Kabine auf einer Gulet mit fester Wochenroute, das Boot teilen Sie mit anderen Gästen. Vollpension in der Türkei.", href: "/cabin-charter", cta: "Kabinenfahrten (Englisch)" },
      { title: "Kurzreise mit 3 Nächten", price: () => "Frühjahr und Herbst", text: "Eine kurze private Fahrt für ein langes Wochenende. Viele Yachten nehmen sie außerhalb von Juli und August an.", href: "/3-nights-charter", cta: "Kurzreisen (Englisch)" },
    ],
    faqH: "Fragen zur Blauen Reise",
    faq: ({ cabin3, cabin6 }) => [
      { q: "Was ist eine Blaue Reise?", a: "Ein Urlaub auf einer traditionellen Holz-Gulet oder einer Yacht mit Crew. Sie fahren jeden Tag ein kurzes Stück an der Küste entlang, baden in stillen Buchten, essen frisch an Bord Gekochtes und schlafen in Ihrer eigenen Kabine." },
      { q: "Woher kommt der Name Blaue Reise?", a: "Vom türkischen „Mavi Yolculuk“. Schriftsteller und Künstler aus Bodrum um Cevat Şakir Kabaağaçlı, den „Fischer von Halikarnassos“, machten diese Fahrten Mitte des 20. Jahrhunderts bekannt." },
      { q: "Was kostet eine Kabine auf einer Blauen Reise?", a: `Auf einer Kabinenfahrt in der Türkei zahlen Sie ab ${cabin3} pro Person für 3 Nächte und ${cabin6} für 6 Nächte, mit Vollpension und fester Route. Was eine private Gulet für Ihre Gruppe kostet, lesen Sie unter [Gulet mieten in der Türkei](gulet).` },
      { q: "Wie lange dauert eine Blaue Reise?", a: "Klassisch sieben Nächte und acht Tage, meist von Samstag bis Samstag. Im Frühjahr und Herbst sind auch Kurzreisen mit drei Nächten möglich." },
      { q: "Wer steuert die Gulet auf einer Blauen Reise?", a: "Ein Berufskapitän mit seiner Crew. Segelerfahrung brauchen Sie nicht, die Crew kocht auch und kümmert sich um Sie." },
    ],
    ctaTitle: "Bereit für Ihre Blaue Reise?",
    ctaText: "Nennen Sie uns Reisezeit und Gruppengröße. Innerhalb von 24 Stunden erhalten Sie eine kurze Liste passender Yachten mit klaren Preisen.",
  },

  quote: {
    meta: {
      title: "Angebot für Ihre Blaue Reise anfordern | eBlueCruise",
      description: "Kostenloses Angebot für eine Gulet mit Crew in der Türkei: Reisezeit und Gruppe angeben, in 24 Stunden passende Yachten mit Verfügbarkeit und Preisen erhalten.",
    },
    crumb: "Angebot anfordern",
    h1: "Kostenloses Angebot für Ihre Blaue Reise",
    sub: "In zwei Minuten ausgefüllt. Innerhalb von 24 Stunden erhalten Sie passende Yachten, freie Termine und den besten Preis, ausgewählt von einem Makler, der jedes Boot kennt.",
    sideH: "Darauf können Sie sich verlassen",
    side: [
      "Antwort innerhalb von 24 Stunden, von einem echten Makler",
      "Handverlesene Boote für Ihre Gruppe, Ihre Daten und Ihren Geschmack",
      "Direkte Preise ohne versteckte Kosten",
      "Lizenziertes Reisebüro (TÜRSAB 11615), sichere Zahlung",
      "Sie können auf Deutsch schreiben; wir antworten auf Deutsch oder Englisch",
    ],
  },

  boat: {
    title: (name, type, port, year) => `${type} ${name} mieten in ${port}${year ? ` | Preise ${year}` : " | Preise"}`,
    description: (name, type, port, size) => `${type} ${name} in ${port}, Türkei (${size}) mit Crew mieten. Fotos, Ausstattung, echte Wochenpreise und Verfügbarkeit für Ihre Blaue Reise.`,
    crumbBoats: "Gulet mieten",
    glance: "Auf einen Blick",
    labels: { type: "Typ", cabins: "Kabinen", guests: "Gäste", length: "Länge", port: "Heimathafen", built: "Baujahr", crew: "Crew", layout: "Kabinen", toys: "Wassersport", speed: "Geschwindigkeit" },
    pricesH: (name, year) => `Preise ${name}${year ? ` ${year}` : ""}`,
    period: "Zeitraum",
    weekly: "Wochenpreis",
    priceNote: "Preise pro Woche für das ganze Boot mit Crew, in Euro. Der endgültige Preis hängt von Ihren Daten ab und steht in Ihrem Angebot.",
    onRequestText: (name) => `Die Preise für ${name} erhalten Sie auf Anfrage. Nennen Sie uns Ihre Daten, wir antworten innerhalb von 24 Stunden mit dem genauen Wochenpreis.`,
    includedH: (name) => `Im Charterpreis der ${name} enthalten`,
    included: {
      crew: "Berufskapitän und Crew",
      fuel: "Treibstoff für das normale Fahrtprogramm",
      port: "Hafengebühren in der Türkei (Marina-Einfahrt in Göcek oft extra)",
      linen: "Bettwäsche und Handtücher, tägliche Kabinenreinigung",
      toys: "Schnorchelausrüstung und Wassersportgeräte an Bord",
    },
    extraNoApa: "Essen und Getränke kommen dazu, als Paket oder nach Verbrauch an Bord. Alles steht klar in Ihrem Angebot.",
    extraApa: "Treibstoff, Hafen- und Marinagebühren sowie Essen und Getränke kommen dazu und werden über eine Bordkasse (APA) bezahlt. Alles steht klar in Ihrem Angebot.",
    apaOnly: "Alle Nebenkosten: zuzüglich APA (Bordkasse). Alles steht klar in Ihrem Angebot.",
    apaLink: "Was ist APA? (Englisch)",
    specsH: "Technische Daten",
    routesH: (port) => `Routen ab ${port}`,
    hubLink: (hub) => `Routen, Preisspannen und Anreise für eine Blaue Reise ab diesem Hafen: ${hub}.`,
    similarH: "Ähnliche Yachten",
    faq: ({ name, guests, cabins, from, high, peak, port, hub, apa }) => [
      { q: `Wie viele Gäste passen auf die ${name}?`, a: `Bis zu ${guests} Gäste in ${cabins} Kabinen.` },
      {
        q: `Was kostet die ${name} pro Woche?`,
        a: from
          ? `Ab ${from} pro Woche für das ganze Boot mit Crew${high && peak ? `, im ${peak} bis ${high}` : ""}. ${apa ? "Treibstoff, Häfen, Essen und Getränke kommen über die Bordkasse (APA) dazu." : "Essen und Getränke kommen dazu."}`
          : `Den Preis nennen wir auf Anfrage. Schicken Sie uns Ihre Daten, Sie erhalten den genauen Wochenpreis in 24 Stunden.`,
      },
      { q: `Wo startet die ${name}?`, a: `Heimathafen ist ${port}. Routen und Anreise: ${hub}.` },
      { q: `Kann man auf der ${name} eine einzelne Kabine buchen?`, a: `Nein, die ${name} wird nur als ganzes Boot für Ihre Gruppe mit eigener Crew vermietet.` },
    ],
    checkAvailability: "Verfügbarkeit prüfen",
    wa: (name, port) => `Hallo Barış, ich interessiere mich für die ${name} (${port}). Ist sie frei?`,
    boats: {
      "calm-down": {
        text: "Die Calm Down ist eine 30 m lange Trawler-Yacht, gebaut 2023, mit Heimathafen Bodrum und sechs Kabinen für 12 Gäste: eine Master-, zwei VIP-, zwei Doppel- und eine Zweibettkabine. Zwei Motoren mit je 600 PS bringen sie auf bis zu 24 Knoten, viel schneller als eine klassische Gulet. So sind Sie weniger Zeit unterwegs und mehr Zeit vor Anker. Auf dem Oberdeck gibt es einen Whirlpool, eine Bar und Sonnenliegen.",
        layout: "1 Master-, 2 VIP-, 2 Doppel- und 1 Zweibettkabine",
        crew: "6 Personen",
        toys: "Beiboot, Jetski, Kanu, Stand-up-Paddle, Ringo, Banane, Schnorchel- und Angelausrüstung",
      },
      "bella-mare": {
        text: "Die Bella Mare ist eine 38 m lange Gulet aus Bodrum für Gruppen bis 12 Personen, die viel Platz möchten, ohne auf das klassische Gulet-Gefühl zu verzichten. Ihre sechs Kabinen mit eigenem Bad umfassen zwei Master- und vier Doppelkabinen, sodass zwei Familien oder zwei Paare je eine Master-Kabine bekommen. Alle Kabinen und der Salon sind klimatisiert, und sechs Mann Crew mit Kapitän, Koch, Hostess und Matrosen kümmern sich um Essen, Route und jedes Detail.",
        layout: "2 Master- und 4 Doppelkabinen, alle mit Bad",
        crew: "6 Personen: Kapitän, Koch, Hostess, Matrosen",
        extra: "Die Bella Mare gehört zu den drei Gulets mit festem All-inclusive-Paket ab Bodrum.",
      },
      "kaptan-mehmet-bugra": {
        text: "Die Kaptan Mehmet Bugra ist eine 34 m lange Gulet, die ab Marmaris und Bodrum fährt, mit acht Kabinen für bis zu 18 Gäste. Zwei Master-, vier Doppel- und zwei Dreibettkabinen machen sie ideal für große Familien und Freundesgruppen. Sieben Mann Crew mit Kapitän, Koch, Stewards und Matrosen kümmern sich um alle, und alle Kabinen sowie der Salon sind klimatisiert.",
        layout: "2 Master-, 4 Doppel- und 2 Dreibettkabinen",
        crew: "7 Personen: Kapitän, Koch, Stewards, Matrosen",
      },
      "prenses-esila": {
        text: "Die Prenses Esila ist eine 32 m lange Gulet, gebaut 2019, mit Heimathafen Marmaris und sechs Kabinen mit eigenem Bad für 12 Gäste. Zwei Master-, zwei Doppel- und zwei Dreibettkabinen machen sie zu einem der besten Boote für Familien mit Kindern. Fünf Mann Crew mit Kapitän, Koch, Gastgeber und Matrosen sind an Bord.",
        layout: "2 Master-, 2 Doppel- und 2 Dreibettkabinen, alle mit Bad",
        crew: "5 Personen: Kapitän, Koch, Gastgeber, Matrosen",
      },
      "prenses-bugce": {
        text: "Die Prenses Bugce ist eine 31 m lange Gulet mit Heimathafen Marmaris und sechs klimatisierten Kabinen mit eigenem Bad für 12 Gäste, als Master- und Doppelkabinen. Fünf Mann Crew mit Kapitän, Koch und Matrosen fahren das Boot, und ein 4,90 m langes Beiboot mit 100 PS bringt Sie an Land und zieht die Wassersportgeräte.",
        layout: "Master- und Doppelkabinen, alle klimatisiert und mit Bad",
        crew: "5 Personen: Kapitän, Koch, Matrosen",
        toys: "Beiboot 4,90 m mit 100-PS-Außenborder, Wassersportgeräte",
      },
      "luce-del-mare": {
        text: "Die Luce del Mare ist eine 37 m lange Gulet, gebaut 2013 und 2018 überholt, mit Heimathafen Fethiye. Sie nimmt 12 Gäste in fünf Kabinen auf: eine Master-, zwei Doppel- und zwei Zweibettkabinen, darüber eine Flybridge. Ihre Liste an Wassersportgeräten gehört zu den längsten der Flotte, mit Jetski, Seabob, Wakeboard, Wasserski, Monoski, Kneeboard, Banane, Kanu und Stand-up-Paddle.",
        layout: "1 Master-, 2 Doppel- und 2 Zweibettkabinen",
        crew: "5 Personen, mit Kapitän und Koch",
        toys: "Jetski, Seabob, Wakeboard, Wasserski, Monoski, Kneeboard, Banane, Ringo, Stand-up-Paddle, Kanu, Beiboot",
      },
      "queen-of-rtt": {
        text: "Die Queen of RTT ist eine 32 m lange Gulet, gebaut 2009 und 2021 und 2025 überholt, mit Heimathafen Fethiye. Sie hat acht Kabinen, sechs Doppel- und zwei Dreibettkabinen, dazu eine Flybridge, Smart-TVs und einen Wassermacher. An Bord sind ein Seabob, ein Unterwasser-Scooter, Wasserski, Wakeboard, Banane, Kanu und Stand-up-Paddle.",
        layout: "6 Doppel- und 2 Dreibettkabinen",
        crew: "6 Personen, mit Kapitän und Koch",
        toys: "Seabob, Unterwasser-Scooter, Wasserski, Wakeboard, Banane, Ringo, Kanu, Stand-up-Paddle, Schnorchel- und Angelausrüstung",
      },
      "ada-deniz": {
        text: "Die Ada Deniz ist eine 34 m lange Gulet, gebaut 2006, mit Heimathafen Fethiye und acht Kabinen für 16 Gäste: sechs Doppel- und zwei Zweibettkabinen. Für eine größere Gruppe ist sie eine praktische Wahl, und fünf Mann Crew mit Kapitän und Koch fahren das Boot. Stand-up-Paddle, Kanu, Wakeboard, Wasserski, Ringo und ein Windsurfbrett sind an Bord.",
        layout: "6 Doppel- und 2 Zweibettkabinen",
        crew: "5 Personen, mit Kapitän und Koch",
        toys: "Stand-up-Paddle, Kanu, Wakeboard, Wasserski, Ringo, Windsurfbrett, Schnorchel- und Angelausrüstung",
      },
      "queen-of-makri": {
        text: "Die Queen of Makri ist ein 40 m langer Motorsegler, gebaut 2020, mit Heimathafen Fethiye und sechs Kabinen für 12 Gäste: zwei Master-, drei Doppel- und eine Zweibettkabine. Sie hat einen Whirlpool auf dem Vordeck, eine automatische Gangway sowie Fernseher und Minibar in den Kabinen. An Bord sind ein Sea-Doo, Banane, Kanu, Stand-up-Paddle, Wasserski, Kneeboard und Wakeboard.",
        layout: "2 Master-, 3 Doppel- und 1 Zweibettkabine",
        crew: "6 Personen, mit Kapitän und Koch",
        toys: "Sea-Doo, Ringo, Banane, Kanu, Stand-up-Paddle, Wasserski, Kneeboard, Wakeboard, Schnorchelausrüstung, Beiboot",
      },
    },
  },
};

export default de;
