import type { Content } from "@/i18n/content/types";

/*
 * Español. Términos de búsqueda (sugerencias de Google ES, 2026-12-15): "goleta Turquía", "crucero en goleta",
 * "crucero azul Turquía", "alquiler goleta Turquía", "goleta Bodrum". En español la gulet es la "goleta".
 * Home = "crucero en goleta", página Turquía = "crucero en goleta por Turquía" / "crucero azul Turquía",
 * alquiler = "alquiler de goleta en Turquía", puertos = "goleta {puerto}" / "crucero en goleta desde {puerto}".
 * Se usa el "tú", igual que en el formulario.
 */
const es: Content = {
  common: {
    faqH: "Preguntas frecuentes",
    readMore: "Leer más",
    seeAll: "Ver todo",
    englishNote: "(página en inglés)",
    apaH: "¿Qué es el APA?",
    turkey: "Turquía",
  },

  home: {
    meta: {
      title: "Crucero en goleta privada con tripulación | eBlueCruise",
      description: "Crucero en goleta por la costa turca: goleta privada con capitán, cocinero y tripulación desde Bodrum, Marmaris, Fethiye o Göcek. Barcos inspeccionados, precios por semana y presupuesto en 24 horas.",
    },
    kicker: "Navegar, nadar, desconectar",
    h1: "Crucero en goleta privada",
    hero:
      "Un crucero en goleta es una semana a bordo de un velero tradicional de madera con tu propia tripulación. Cada día navegas a una nueva cala, te bañas en aguas turquesa, comes lo que cocinan a bordo y duermes fondeado. El mejor lugar para vivirlo es donde nació: un [crucero en goleta por Turquía](turkey).",
    ctaBoats: "Ver los barcos",
    ctaQuote: "Pedir presupuesto",
    intro:
      "Bienvenido a ebluecruise.com. Desde 2011 alquilamos goletas y yates en la costa egea y mediterránea de Turquía. Hemos visitado en persona cada barco de esta web y conocemos a cada capitán. Alquilas la goleta entera con tripulación solo para tu grupo y decides la ruta con el capitán.",
    whyEyebrow: "¿Por qué ebluecruise.com?",
    whyTitle: "Tu contacto local desde 2011",
    why: [
      { title: "Precios directos", text: "Reservas directamente con el bróker local, sin intermediarios. Los precios de esta web son las tarifas semanales reales del barco entero." },
      { title: "Barcos inspeccionados", text: "Conocemos cada goleta, cada capitán y cada cocina. Solo te proponemos barcos en los que navegaríamos nosotros." },
      { title: "Todo organizado", text: "Traslado desde el aeropuerto, embarque, peticiones para las comidas: una sola persona te atiende desde el primer contacto hasta el último día." },
      { title: "Cocina a bordo", text: "El cocinero prepara cada día platos frescos con productos locales, pensados para tu grupo, también vegetarianos o para niños." },
    ],
    lowKicker: "Temporada baja 2027",
    lowTitle: (s) => `Navega en mayo u octubre y paga alrededor de un ${s}% menos`,
    lowText: "Calas tranquilas, clima suave y el mismo servicio que en agosto. Las goletas que hemos elegido para los meses más tranquilos.",
    lowCta: "Goletas en temporada baja",
    boatsEyebrow: "Goletas y yates inspeccionados en Turquía",
    boatsTitle: "Nuestros barcos para tu crucero",
    boatsText:
      "Una selección de los barcos más solicitados en Bodrum, Marmaris y Fethiye, desde la goleta clásica de madera hasta el trawler rápido. Todos los precios son por semana para el barco entero con tripulación. Precios y servicios incluidos: [alquiler de goleta en Turquía](gulet).",
    portsTitle: "Desde dónde sale tu crucero",
    ports: {
      bodrum: "El puerto más famoso del crucero azul, con su castillo, su marina y el aeropuerto cerca. Desde aquí, al verde golfo de Gökova o a las islas griegas.",
      marmaris: "Gran puerto natural rodeado de montañas. Ideal para las calas tranquilas de las penínsulas de Bozburun y Datça, y para Symi y Rodas.",
      fethiye: "Animada ciudad portuaria en la costa licia, cerca de Ölüdeniz y del aeropuerto de Dalaman. Rumbo a Göcek o hacia Kaş y Kekova.",
      gocek: "Pequeño puerto deportivo en el golfo de Fethiye, a 25 minutos del aeropuerto. Las 12 islas están al lado: perfecto para familias.",
    },
    portCta: "Rutas y precios",
    guide: [
      {
        h: "¿Qué es el crucero azul?",
        p: [
          "El nombre viene del turco \"Mavi Yolculuk\", el viaje azul. En los años 50, escritores y artistas de Bodrum navegaban por la costa en barcos sencillos, se bañaban en calas vacías y charlaban en cubierta hasta la madrugada. Hoy el crucero azul son unas vacaciones en una goleta cómoda, con camarotes privados y una tripulación que cocina para ti. Más información: [qué es un crucero azul](whatis).",
        ],
      },
      {
        h: "Goleta privada o crucero por camarotes",
        p: [
          "En el alquiler privado la goleta, con capitán y tripulación, es solo para tu grupo, normalmente siete noches de sábado a sábado. Las familias y los grupos de amigos a partir de ocho personas eligen casi siempre esta opción. Si viajas en pareja, también puedes reservar un solo camarote en un crucero desde Bodrum ([cruceros por camarotes, en inglés](/cabin-charter)).",
          "Las goletas de esta web salen de [Bodrum](hub:bodrum), [Marmaris](hub:marmaris), [Fethiye](hub:fethiye) y [Göcek](hub:gocek). Para semanas más tranquilas y precios más bajos, mira la [temporada baja de mayo y octubre](low).",
        ],
      },
    ],
    faqTitle: "Preguntas sobre el crucero en goleta",
    faq: ({ cabin3, cabin6, from }) => [
      { q: "¿Cuánto cuesta un crucero en goleta?", a: `Una goleta privada con tripulación cuesta desde ${from} por semana el barco entero; las grandes goletas de lujo en temporada alta cuestan bastante más. En un crucero por camarotes en Turquía pagas desde unos ${cabin3} por persona por 3 noches y ${cabin6} por 6 noches, con pensión completa.` },
      { q: "¿Cuál es la mejor época?", a: "La temporada va de abril a noviembre. Junio y septiembre ofrecen agua cálida y menos barcos; julio y agosto son los meses más calurosos y concurridos. Mayo y octubre son tranquilos y más baratos." },
      { q: "¿Qué incluye el precio?", a: "En la mayoría de las goletas en Turquía se incluyen el barco, el capitán, la tripulación, el combustible para un programa normal de navegación y las tasas portuarias. La comida y la bebida se añaden como paquete o se pagan a bordo. En algunos yates de lujo y a motor y en todos los veleros sin tripulación y catamaranes, todos los gastos, combustible incluido, se pagan con un fondo de a bordo (APA). La entrada en la marina de Göcek es extra en muchos barcos." },
      { q: "¿Hace falta saber navegar?", a: "No. Un capitán profesional y su tripulación llevan el barco, cocinan y se ocupan de todo. Tú solo tienes que disfrutar." },
      { q: "¿Podemos elegir la ruta?", a: "Sí, en el alquiler privado decides la ruta con el capitán según tus deseos y el tiempo. Solo los cruceros por camarotes siguen una ruta fija." },
    ],
    ctaTitle: "¿Listo para zarpar?",
    ctaText: "Dinos las fechas y cuántos sois. En 24 horas recibes los barcos adecuados con precios claros.",
    heroAlt: "Goleta Bella Mare en un crucero privado por Turquía",
    lowAlt: "Goleta Prenses Esila fondeada en una cala tranquila",
  },

  turkey: {
    meta: {
      title: "Crucero en goleta por Turquía: rutas, calas y precios | eBlueCruise",
      description: "Crucero azul por Turquía en goleta: Bodrum, Gökova, Marmaris, Göcek, Fethiye y Kekova. Las calas más bonitas, las rutas, la mejor época y los precios reales de la goleta por semana.",
    },
    h1: "Crucero en goleta por Turquía: rutas, calas y mejor época",
    sub: "Turquía es la cuna del crucero azul. Aquí tienes las zonas de navegación, los mejores meses y lo que cuesta una semana en goleta.",
    crumb: "Crucero en goleta por Turquía",
    sections: [
      {
        h: "La cuna del crucero azul",
        p: [
          "En la costa turca, donde el Egeo se encuentra con el Mediterráneo, los pinares bajan hasta el mar, las ruinas antiguas coronan cabos solitarios y el agua es tan clara que ves el fondo a diez metros. Un crucero en goleta por Turquía significa ir de cala en cala en una goleta de madera construida a mano, bañarte antes del desayuno y cenar fondeado bajo las estrellas.",
        ],
      },
      {
        h: "Bodrum y el golfo de Gökova",
        p: [
          "[Bodrum](hub:bodrum) es el puerto deportivo más famoso de Turquía, con el castillo de los Caballeros, una marina animada y el aeropuerto cerca. Al este se abre el golfo de Gökova, con algunos de los fondeaderos más verdes y tranquilos de la costa: la isla de Orak, Çökertme, la isla de Cleopatra con su arena dorada y la cala de Longoz, parecida a un fiordo.",
        ],
      },
      {
        h: "Marmaris, Bozburun y la península de Datça",
        p: [
          "[Marmaris](hub:marmaris) está en un profundo puerto natural rodeado de montañas. Más al sur, las penínsulas de Bozburun y Datça esconden el pueblo de constructores de goletas de Bozburun, el tranquilo golfo de Hisarönü y calas a las que a menudo ni siquiera llega una carretera. Desde aquí es fácil llegar a las islas griegas de Symi y Rodas.",
        ],
      },
      {
        h: "Göcek, Fethiye y las 12 islas",
        p: [
          "El golfo de Fethiye es la zona clásica para familias. Las marinas de [Göcek](hub:gocek) están a 25 minutos del aeropuerto de Dalaman y las 12 islas ofrecen una cala protegida distinta cada noche, desde Tersane y los Baños de Cleopatra hasta Göbün y Sarsala. [Fethiye](hub:fethiye) suma la Laguna Azul de Ölüdeniz, el Valle de las Mariposas y las tumbas licias excavadas en la roca.",
        ],
      },
      {
        h: "Kaş, Kalkan y Kekova",
        p: [
          "Más al este, la costa licia se vuelve espectacular. Kaş es un pueblo portuario relajado con tumbas antiguas entre sus calles, y en Kekova pasas en barco sobre una ciudad licia sumergida, bajo el castillo de Simena.",
        ],
      },
    ],
    pricesH: "¿Cuánto cuesta una goleta en Turquía?",
    pricesIntro:
      "Estos son los precios típicos por semana de una goleta privada con tripulación, por el barco entero. Cada franja va del precio medio de temporada baja al precio medio de temporada alta de las goletas que ofrecemos en ese puerto.",
    priceLine: (port, low, high, count) => `${port}: de ${low} a ${high} por semana (${count} goletas)`,
    perPerson: (low, high) =>
      `Repartido entre todos los invitados salen unos ${low} a ${high} por persona y semana, según el barco y el mes. La comida y la bebida van aparte; el combustible y las tasas portuarias ya están incluidos en la mayoría de las goletas, salvo en algunos yates de lujo y a motor y la entrada en la marina de Göcek.`,
    after: [
      {
        h: "La mejor época para un crucero en goleta",
        p: [
          "Los mejores meses son mayo, junio, septiembre y octubre: el agua está cálida y las calas más tranquilas. La temporada va de abril a noviembre. Julio y agosto son los meses más calurosos y concurridos, con el mar a 26–28 °C. La mayoría de los alquileres privados van de sábado a sábado. Para gastar menos y encontrar más calma, mira las goletas de [temporada baja](low).",
        ],
      },
      {
        h: "Cómo funciona un crucero en goleta",
        p: [
          "La goleta turca tradicional es un barco de madera construido a mano, con una amplia cubierta de popa para las comidas largas, grandes soláriums en proa y una tripulación que cocina para ti cada día. Muchas salen de los astilleros de Bozburun.",
          "Un crucero en goleta dura normalmente siete noches. Embarcas por la tarde, navegas un rato hasta la primera cala y pasas la semana de ensenada en ensenada, con paradas para nadar, comidas en cubierta y noches fondeado. Desembarcas la mañana del octavo día.",
          "En el alquiler privado la goleta es solo de tu grupo: aquí tienes precios y servicios del [alquiler de goleta en Turquía](gulet). Las parejas y quienes viajan solos también pueden reservar un camarote en un crucero desde Bodrum ([en inglés](/cabin-charter)).",
        ],
      },
    ],
    boatsEyebrow: "Alquiler en Turquía",
    boatsH: "Goletas y yates para tu crucero",
    boatsText: "Desde la goleta clásica de madera hasta el yate a motor moderno, cada barco inspeccionado en persona. Pregunta la disponibilidad para tu semana.",
    faqH: "Preguntas sobre el crucero en goleta por Turquía",
    faq: [
      { q: "¿Hace demasiado calor en julio y agosto?", a: "Julio y agosto son los meses más calurosos y concurridos del año, con el mar a 26–28 °C. Si prefieres menos calor y calas más tranquilas, elige mayo, junio, septiembre u octubre, cuando además los precios son más bajos: [goleta en temporada baja](low)." },
      { q: "¿Desde dónde sale un crucero azul en Turquía?", a: "La mayoría de los cruceros salen de Bodrum, Marmaris, Fethiye o Göcek. Bozburun, en la península al sur de Marmaris, es otro puerto de salida tranquilo." },
      { q: "¿Cuánto dura un crucero en goleta?", a: "Normalmente siete noches, de sábado a sábado. En primavera y otoño también hay cruceros cortos de tres noches." },
      { q: "¿Goleta privada o crucero por camarotes?", a: "En el alquiler privado tu grupo tiene el barco entero con capitán y tripulación; a partir de ocho personas es la opción habitual. Parejas, amigos y viajeros solos reservan un camarote en un crucero desde Bodrum, con pensión completa y ruta fija." },
    ],
  },

  gulet: {
    questions: (n) => [
      { q: "¿Cuánto cuesta un crucero en goleta por Turquía?", a: `En ${n.year}, el precio mediano de una goleta privada con tripulación es de ${n.low} por semana en temporada baja y ${n.high} en temporada alta, por el barco entero. Con el barco lleno, son unos ${n.ppLow} a ${n.ppHigh} por persona. Un camarote en el minicrucero desde Bodrum cuesta desde ${n.cabin3} por persona, 3 noches. Es más barato en [temporada baja](low).` },
      { q: "¿Cuántas personas caben en una goleta?", a: `La mayoría de las goletas que ofrecemos en Turquía admiten de ${n.guestsLow} a ${n.guestsHigh} personas. Las más pequeñas son ideales para una familia o dos parejas, y las más grandes para grupos numerosos de amigos. El número exacto de invitados y camarotes aparece en la ficha de cada barco, por ejemplo [Bella Mare](boat:bella-mare).` },
      { q: "¿Se puede alquilar una goleta en Croacia?", a: `Sí. En Croacia ofrecemos ${n.hrCount} barcos con capitán y tripulación, entre goletas, motoveleros y yates a motor, así que no necesitas titulación náutica. Las rutas salen de Split o Dubrovnik. En Croacia todos los gastos son extra y cada barco tiene su propia lista de cargos, que verás en tu presupuesto: [solicitar presupuesto](quote).` },
      { q: "¿Hay cruceros en goleta por las islas griegas?", a: `Sí. En Grecia tenemos ${n.grCount} goletas que salen de Kos, Rodas y Atenas; la mitad cuesta desde ${n.grMedian} por semana o menos, el barco entero con tripulación. Para dos personas hay cruceros por camarotes desde Kos, Rodas o Corfú, desde ${n.grCabin} por persona, 7 noches con media pensión. [Solicitar presupuesto](quote).` },
      { q: "¿Cómo es una semana en goleta por Turquía?", a: "Una semana en goleta por Turquía dura siete noches: embarca por la tarde, navega cada día un tramo corto hasta una nueva cala, se baña, come a bordo lo que cocina la tripulación y fondea por la noche, antes de desembarcar la mañana del octavo día. Ejemplos: las [12 islas de Göcek](/itineraries/turkey/gocek/from-gocek-to-gocek) o el [golfo de Gökova desde Bodrum](/itineraries/turkey/bodrum/from-bodrum-to-gokova-and-return-to-bodrum)." },
      { q: "¿Hay goletas de lujo en Turquía?", a: `Sí: de los barcos con tripulación que ofrecemos en Turquía, ${n.luxCount} superan los 40.000 € por semana en temporada alta, con semanas desde ${n.luxFrom}. En algunos yates de lujo y motoryates todos los gastos, combustible incluido, se pagan con un APA, un fondo que se completa si se agota y se devuelve si sobra; cada ficha indica qué se aplica. Vea los [yates con jacuzzi](/collections/jacuzzi).` },
    ],
    meta: {
      title: "Alquiler de goleta en Turquía: precios y barcos con tripulación | eBlueCruise",
      description: "Alquiler de goleta en Turquía con capitán, cocinero y tripulación: precios reales por semana del barco entero, qué incluye y goletas inspeccionadas en Bodrum, Marmaris y Fethiye.",
    },
    h1: "Alquiler de goleta en Turquía",
    sub: "La goleta entera con capitán, cocinero y tripulación solo para tu grupo. Precios semanales reales, servicios claros y barcos inspeccionados en persona.",
    crumb: "Alquiler de goleta",
    intro: [
      "La goleta (en turco gulet) es un barco tradicional de madera de dos o tres mástiles, con una amplia cubierta de popa y camarotes privados con baño. Cuando alquilas una goleta te quedas con el barco entero y su tripulación: a bordo solo estáis vosotros y la ruta la decides con el capitán. Así la goleta se convierte en una villa flotante para familias, grupos de amigos o una celebración.",
      "Los precios de abajo salen directamente de nuestras tarifas actualizadas y son por semana para el barco entero. Cambian según el mes: mayo y octubre son los más baratos, julio y agosto los más caros.",
    ],
    stats: {
      from: "Desde",
      median: "La mitad de los barcos desde",
      top: "Yates más grandes, temporada alta",
      note: (n) => `Calculado con los precios semanales de los ${n} barcos con tripulación que ofrecemos en Turquía.`,
    },
    boatsH: "Goletas en alquiler",
    boatsText: "Una selección de nuestras goletas en Bodrum, Marmaris y Fethiye. Más barcos, también trawlers y motoveleros, en la página [crucero en goleta por Turquía](turkey).",
    sections: [
      {
        h: "¿Qué goleta para tu grupo?",
        p: [
          "Lo que más cuenta es el tamaño. Para seis u ocho invitados basta una goleta de tres o cuatro camarotes; doce invitados necesitan seis camarotes, y a partir de 16 personas hacen falta goletas grandes de ocho camarotes, como la [Kaptan Mehmet Bugra](boat:kaptan-mehmet-bugra) o la [Ada Deniz](boat:ada-deniz).",
          "Las familias con niños valoran los camarotes triples, como en la [Prenses Esila](boat:prenses-esila). Quien busca espacio y comodidad elige una goleta grande como la [Bella Mare](boat:bella-mare), seis camarotes en 38 metros. Y si quieres moverte más rápido, el trawler [Calm Down](boat:calm-down) es la opción adecuada.",
        ],
      },
      {
        h: "Dónde alquilar una goleta",
        p: [
          "La mayoría de las goletas están en [Bodrum](hub:bodrum), [Marmaris](hub:marmaris) y [Fethiye](hub:fethiye); [Göcek](hub:gocek) es el puerto más cercano al aeropuerto de Dalaman. En las páginas de cada puerto tienes rutas, franjas de precio y cómo llegar.",
        ],
      },
    ],
    includedH: "Qué incluye el alquiler de una goleta en Turquía",
    included: [
      "Capitán y tripulación con cocinero",
      "Combustible para un programa normal de navegación",
      "Tasas portuarias en Turquía",
      "Sábanas, toallas y limpieza diaria de los camarotes",
      "Equipo de snorkel y kayak o SUP (casi todos los barcos)",
    ],
    extra:
      "La comida y la bebida se añaden como paquete o se pagan a bordo. En algunos yates de lujo y a motor y en todos los veleros sin tripulación y catamaranes, todos los gastos, también el combustible, van aparte y se pagan con un fondo de a bordo, el APA ([¿qué es el APA?](/what-is-apa)). La entrada en la marina de Göcek es extra en muchos barcos. En nuestra oferta lo verás todo indicado con claridad.",
    stepsH: "Cómo alquilar una goleta",
    steps: [
      { title: "Envía tu solicitud", text: "Fechas, número de personas y deseos en el formulario. Son dos minutos." },
      { title: "Oferta en 24 horas", text: "Recibes los barcos libres con fotos, precio semanal y todos los gastos extra." },
      { title: "Reserva el barco", text: "El contrato de alquiler (estándar MYBA) y la señal confirman tu semana." },
      { title: "Prepara la ruta", text: "Con el capitán defines la ruta, el menú y los traslados." },
    ],
    faqH: "Preguntas sobre el alquiler de goleta",
    faq: ({ from, median }) => [
      { q: "¿Cuánto cuesta alquilar una goleta en Turquía?", a: `Desde ${from} por semana el barco entero con tripulación. La mitad de los barcos cuesta ${median} por semana o menos en temporada baja. Las grandes goletas de lujo en julio y agosto cuestan bastante más.` },
      { q: "¿Se puede alquilar una goleta por menos de una semana?", a: "En temporada alta casi siempre se alquila por semanas, de sábado a sábado. En abril, mayo, junio, septiembre, octubre y noviembre muchos barcos aceptan también cruceros cortos de tres noches." },
      { q: "¿La comida está incluida en el precio?", a: "No, la comida y la bebida van aparte. Eliges un paquete de comidas (por ejemplo pensión completa) o pagas a bordo según el consumo. El cocinero compra producto fresco en los mercados." },
      { q: "¿Hace falta titulación náutica?", a: "No. La goleta se alquila siempre con capitán profesional y tripulación." },
    ],
  },

  hub: {
    crumbTurkey: "Crucero en goleta por Turquía",
    routesH: (n) => `Rutas desde ${n}`,
    routesNote: "Todas las rutas duran siete noches. En el alquiler privado el capitán adapta la ruta a tus deseos y al tiempo.",
    pricesH: (n) => `Precios de goleta en ${n}`,
    statFrom: "Desde",
    statMedian: "La mitad de los barcos desde",
    statTop: "Barcos más grandes, temporada alta",
    week: "semana",
    upTo: "hasta",
    pricesText: (count, n) =>
      `Estos datos se refieren a los ${count} barcos con tripulación y tarifa en ${n}. Los precios son por el barco entero, no por persona. Suben desde la temporada baja de primavera y otoño hasta la temporada alta de julio y agosto, y lo que más cuenta es el tamaño del barco.`,
    includedText:
      "En la mayoría de las goletas en Turquía el precio semanal incluye barco, capitán y tripulación, combustible para un programa normal de navegación y tasas portuarias. La comida y la bebida se añaden como paquete. Las excepciones son algunos yates de lujo y a motor y la entrada en la marina de Göcek. Precios y servicios: [alquiler de goleta en Turquía](gulet).",
    boatsEyebrow: (n) => `Alquiler en ${n}`,
    boatsH: (n) => `Goletas y yates en ${n}`,
    boatsText: (n) => `Una selección de nuestros barcos para un crucero en goleta desde ${n}. Precios por semana para el barco entero.`,
    fleetLink: (count, n) => `Ver los ${count} barcos de ${n} (página en inglés)`,
    arrivalH: "Cómo llegar",
    bestTimeH: (n) => `La mejor época en ${n}`,
    seasonsIntro: "La temporada de goletas va de abril a noviembre:",
    seasons: [
      { m: "Mayo y junio", text: "días cálidos, menos barcos en las calas y precios más bajos que en temporada alta. En mayo el mar aún está fresco; desde junio es agradable." },
      { m: "Julio y agosto", text: "los meses más calurosos y concurridos, con el mar más cálido y los precios más altos. Para estas semanas, reserva pronto." },
      { m: "Septiembre y octubre", text: "en septiembre el mar está en su punto, las calas se vacían y los precios bajan. Octubre es más tranquilo y suave." },
    ],
    faqH: (n) => `Preguntas sobre la goleta en ${n}`,
    faqPrice: (n, min, max, count, median) => ({
      q: `¿Cuánto cuesta una goleta en ${n}?`,
      a: `Los precios semanales del barco entero con tripulación empiezan en ${min} y en temporada alta llegan a ${max} en los barcos más grandes. La mitad de los ${count} barcos con tarifa cuesta desde ${median} por semana o menos. El precio exacto depende de tus fechas.`,
    }),
    faqRoutes: (n, count) => ({
      q: `¿Qué rutas salen de ${n}?`,
      a: `Desde ${n} ofrecemos ${count} rutas de siete noches, circulares o solo ida hacia otro puerto. En el alquiler privado el capitán puede cambiar la ruta según tus deseos y el tiempo.`,
    }),
    faqArrival: (n) => `¿Cómo se llega al barco en ${n}?`,
    faqIncluded: {
      q: "¿Qué incluye el precio semanal?",
      a: "En la mayoría de las goletas en Turquía: barco, capitán, tripulación, combustible para un programa normal de navegación y tasas portuarias. La comida y la bebida se añaden como paquete o se pagan a bordo. En algunos yates de lujo y a motor y en todos los veleros sin tripulación y catamaranes, todos los gastos, combustible incluido, se pagan con el fondo de a bordo (APA). La entrada en la marina de Göcek es extra en muchos barcos.",
    },
    related: "Otros puertos",
    ports: {
      bodrum: {
        meta: {
          title: "Goleta en Bodrum: crucero, rutas y precios | eBlueCruise",
          description: "Crucero en goleta desde Bodrum: rutas por el golfo de Gökova y a las islas griegas, goletas con tripulación y precios reales por semana, cómo llegar y cuándo ir.",
        },
        h1: "Crucero en goleta desde Bodrum",
        sub: (r, b) => `${r} rutas, ${b} barcos en Bodrum y precios semanales reales para un alquiler privado.`,
        intro:
          "Bodrum es el puerto de salida más famoso para un crucero en goleta por el Egeo turco. Las casas blancas suben alrededor de dos bahías bajo el castillo de San Pedro, en el puerto están amarradas las goletas clásicas de madera y en pocas horas estás fondeado en una cala silenciosa entre pinos. Desde Bodrum puedes quedarte en el resguardado golfo de Gökova, llegar a las islas griegas del Dodecaneso norte o recorrer la costa en una semana hasta Bozburun, Marmaris, Göcek o Fethiye.",
        coast:
          "Al este está el golfo de Gökova, con la isla de Orak, el pueblo pesquero de Çökertme, las Siete Islas, las calas de Longoz y Tuzla, la isla de Cleopatra (Sedir) y English Harbour. Al oeste, Kos y las islas del Dodecaneso norte quedan a poca distancia. Bodrum tiene además la flota más grande de nuestra web, así que la mayor variedad de tamaños y presupuestos.",
        routes: [
          { name: "Golfo de Gökova, circular", line: "Orak, Çökertme y las Siete Islas, Longoz y Tuzla, isla de Cleopatra y English Harbour, regreso a Bodrum." },
          { name: "Dodecaneso norte (Grecia)", line: "Kos y Leros, Patmos, Lipsi, Arki y Marathi, Kalymnos y Pserimos, regreso a Bodrum." },
          { name: "Golfo de Hisarönü, circular", line: "Kara Ada, Palamutbükü, Bencik, Orhaniye y Selimiye, Bozburun, Datça con excursión a Cnido." },
          { name: "De Bodrum a Fethiye o Göcek", line: "Solo ida: Orak, Cnido y Datça, Bozburun, Serçe, Ekincik con Dalyan, las calas de Göcek." },
          { name: "De Bodrum a Marmaris o Bozburun", line: "Solo ida pasando por Cnido, Datça, Selimiye y Bozukkale (Loryma)." },
        ],
        arrival:
          "El aeropuerto más cercano es Milas-Bodrum (BJV), a unos 40 minutos en taxi, traslado privado o autobús Havaş. Las goletas salen del puerto de Bodrum bajo el castillo o de la Milta Bodrum Marina, ambos en el centro. El amarre exacto te lo indica el capitán unos días antes de la salida.",
        weather: "Bodrum tiene veranos calurosos y secos, con 30–34 °C de día y una agradable brisa por la tarde.",
        extraFaq: [
          {
            q: "¿Hay crucero en goleta todo incluido desde Bodrum?",
            a: "Sí, en tres goletas con precio todo incluido fijo por semana: barco, tripulación, combustible, todas las comidas, refrescos, vino y traslado desde el aeropuerto. Una de ellas es la [Bella Mare](boat:bella-mare). Detalles y precios por mes en nuestra [página todo incluido en inglés](/all-inclusive-gulet-cruise-bodrum). Para cualquier otro barco preparamos un paquete a petición.",
          },
        ],
      },
      marmaris: {
        meta: {
          title: "Goleta en Marmaris: crucero, rutas y precios | eBlueCruise",
          description: "Crucero en goleta desde Marmaris: rutas a Bozburun, Datça, Göcek y las islas griegas de Symi y Rodas. Goletas con tripulación, precios por semana y cómo llegar.",
        },
        h1: "Crucero en goleta desde Marmaris",
        sub: (r, b) => `${r} rutas, ${b} barcos en Marmaris y precios semanales reales para un alquiler privado.`,
        intro:
          "Marmaris está en un profundo puerto natural rodeado de montañas cubiertas de pinos, donde el Egeo se encuentra con el Mediterráneo. Sus marinas son una gran base de goletas y yates, y por eso es uno de los puertos de salida más flexibles. Desde Marmaris navegas hacia el este hasta Ekincik, Dalyan y Göcek, hacia el sur por los golfos tranquilos de la península de Bozburun, o hacia las islas griegas de Symi y Rodas.",
        coast:
          "Los golfos de Hisarönü y Yeşilova, alrededor de Bozburun y Selimiye, son de las aguas más resguardadas de la costa. Hacia el este encuentras la antigua Loryma en Bozukkale, el puerto de Serçe, Ekincik y el río de Dalyan, y después las islas de Göcek.",
        routes: [
          { name: "Marmaris circular por Bozburun", line: "Kadırga, Serçe y Bozukkale, Bozburun, Bencik, Orhaniye y Selimiye, Datça, Isla del Paraíso." },
          { name: "Dodecaneso sur (Grecia)", line: "Rodas con su ciudad vieja y Lindos, Symi con Panormitis, Nisyros, Datça, regreso a Marmaris." },
          { name: "De Marmaris a Fethiye", line: "Solo ida: Serçe, Bozukkale, Ekincik con excursión a Dalyan (Kaunos), Göcek, islas Yassıca." },
          { name: "De Marmaris a Bodrum", line: "Solo ida: Serçe, Bozburun, Selimiye, Datça, Cnido, Orak." },
        ],
        arrival:
          "El aeropuerto más cercano es Dalaman (DLM), a 1 hora y media en coche. Desde el aeropuerto de Milas-Bodrum se tarda unas 2,5–3 horas. Las goletas salen del puerto de Marmaris, de la Netsel Marina o de la Marmaris Yacht Marina. Netsel y el puerto están en el centro; la Yacht Marina, a unos 10 minutos en taxi.",
        weather: "Marmaris es uno de los lugares más calurosos de la costa, con 32–36 °C en verano, y la bahía está resguardada de los vientos fuertes.",
      },
      fethiye: {
        meta: {
          title: "Goleta en Fethiye: crucero, rutas y precios | eBlueCruise",
          description: "Crucero en goleta desde Fethiye: rutas a Göcek y las 12 islas, a Kaş y Kekova o a Marmaris. Goletas con tripulación, precios reales por semana y llegada desde Dalaman.",
        },
        h1: "Crucero en goleta desde Fethiye",
        sub: (r, b) => `${r} rutas, ${b} barcos en Fethiye y precios semanales reales para un alquiler privado.`,
        intro:
          "Fethiye es una animada ciudad portuaria en la costa licia, en una amplia bahía llena de islas, con antiguas tumbas excavadas en la roca sobre el pueblo y la Laguna Azul de Ölüdeniz a pocos kilómetros. Desde Fethiye navegas hacia el oeste entre las islas de Göcek, hacia el este hasta Kalkan, Kaş y la ciudad sumergida de Kekova, o en una semana por la costa hasta Marmaris, Bozburun o Bodrum.",
        coast:
          "Al oeste de Fethiye están las islas Yassıca, la isla de Tersane y los Baños de Cleopatra en el golfo de Göcek. Al este, la isla de Gemiler (San Nicolás), el Valle de las Mariposas, Kalkan y Kaş, y después la zona de Kekova con el castillo de Simena y las ruinas bajo el agua. El mercado de pescado y el mercadillo de los martes están cerca del puerto.",
        routes: [
          { name: "Kaş, Kalkan y Kekova, circular", line: "Gemiler, Valle de las Mariposas y Ölüdeniz, Kalkan, Kaş, Kekova con Simena y la ciudad sumergida, Myra." },
          { name: "Göcek y las 12 islas, circular", line: "Ölüdeniz y Gemiler, Sarsala, Baños de Cleopatra y Tersane, islas Yassıca, Göcek, Kızılada." },
          { name: "De Fethiye a Marmaris", line: "Solo ida: islas de Göcek, Ekincik con Dalyan, Serçe, Bozukkale, Isla del Paraíso." },
          { name: "De Fethiye a Bodrum", line: "Solo ida: Göcek, Dalyan, Bozukkale, Datça, Cnido, Orak." },
        ],
        arrival:
          "El aeropuerto más cercano es Dalaman (DLM), a unos 50 minutos en coche. Las goletas salen del puerto de Fethiye o de la Ece Marina en el paseo marítimo, a pie desde el centro y el mercado de pescado.",
        weather: "Fethiye tiene veranos calurosos, de 32–36 °C, y el mar está cálido desde finales de mayo hasta octubre.",
        extraFaq: [
          {
            q: "¿Cuál es el aeropuerto más cercano a Fethiye?",
            a: "El aeropuerto de Dalaman (DLM), a unos 50 minutos en coche. Entre el aeropuerto y la ciudad hay taxis y traslados privados.",
          },
        ],
      },
      gocek: {
        meta: {
          title: "Goleta en Göcek: crucero por las 12 islas y precios | eBlueCruise",
          description: "Crucero en goleta desde Göcek: las 12 islas, los Baños de Cleopatra y la costa licia hasta Kekova. Goletas con tripulación, precios por semana y el traslado más corto desde Dalaman.",
        },
        h1: "Crucero en goleta desde Göcek",
        sub: (r, b) => `${r} rutas, barcos de Göcek y de la cercana Fethiye (${b}) y precios semanales reales.`,
        intro:
          "Göcek es un pequeño y elegante puerto deportivo al fondo del golfo de Fethiye, a solo 25 minutos del aeropuerto de Dalaman. Seis marinas, agua en calma y las 12 islas al lado lo convierten en uno de los puertos de salida más fáciles y resguardados, sobre todo para familias. Desde Göcek puedes quedarte entre las islas y calas del golfo o navegar hacia el este por la costa licia hasta Kaş y Kekova.",
        coast:
          "Entre las 12 islas están las islas Yassıca, con su agua turquesa y poco profunda, la isla de Tersane con sus ruinas, los Baños de Cleopatra con restos romanos sumergidos y las calas resguardadas de Göbün, Sarsala y Bedri Rahmi. Al oeste, el río de Dalyan con sus tumbas en la roca es una excursión fácil desde Ekincik. La mayoría de las goletas para Göcek están en la cercana Fethiye, a unos 30 km; si un barco puede embarcarte directamente en Göcek, lo indicamos en nuestra oferta.",
        routes: [
          { name: "Göcek y las 12 islas, circular", line: "Islas Yassıca, Tersane y Domuz, Baños de Cleopatra y Bedri Rahmi, Sarsala, Ekincik con excursión a Dalyan." },
          { name: "De Göcek a Kaş y Kekova", line: "Solo ida: Ölüdeniz y Gemiler, Yedi Burunlar, Kaş, la ciudad sumergida de Kekova, Üçağız y el castillo de Simena." },
        ],
        arrival:
          "El aeropuerto más cercano es Dalaman (DLM), a unos 25 minutos en coche: el traslado más corto de todos los grandes puertos de goletas de Turquía. Las goletas salen de una de las marinas de Göcek, como D-Marin Göcek, Skopea Marina o el muelle municipal, todas a pie desde el centro del pueblo.",
        weather: "Göcek tiene veranos calurosos, de 32–36 °C, y el mar muy tranquilo porque el golfo está resguardado de los vientos fuertes. El agua sigue cálida hasta bien entrado octubre.",
      },
    },
  },

  low: {
    questions: (n) => [
      { q: "¿Cuál es la mejor época para un crucero en goleta por Turquía?", a: `La mejor época son mayo, junio, septiembre y octubre: el agua está cálida y las calas están más tranquilas. La temporada va de abril a noviembre. Julio y agosto son los meses más calurosos y concurridos, con el mar a 26–28 °C. En mayo y octubre, además, los precios son más bajos. Más información: [crucero en goleta por Turquía](turkey).` },
    ],
    meta: (year, save) => ({
      title: `Goleta en temporada baja ${year}: crucero en mayo y octubre | eBlueCruise`,
      description: `Goletas privadas en Turquía para mayo, principios de junio, finales de septiembre y octubre de ${year}: barcos seleccionados, precios reales por semana (normalmente un ${save}% por debajo de agosto) y las rutas adecuadas.`,
    }),
    crumb: "Temporada baja",
    h1: (year) => `Goleta en temporada baja ${year}: mayo y octubre`,
    sub: (save) => `El mismo barco, la misma tripulación y la misma ruta, pero calas tranquilas y un precio que suele estar un ${save}% por debajo del mes de verano más caro.`,
    intro: [
      "En temporada baja ya no están los barcos de excursión de un día ni las grandes flotillas de agosto. Las calas que en verano se llenan de anclas en mayo suelen tener dos o tres barcos. Los días son cálidos pero no agobiantes, perfectos para subir a Cnido o a Kaunos, y la tripulación tiene tiempo para tus deseos.",
      "Los precios de abajo salen directamente de nuestras tarifas. La comparación muestra la semana más barata de mayo u octubre frente a la semana más cara del año, para exactamente el mismo barco.",
    ],
    monthsH: "Los meses tranquilos, de un vistazo",
    monthsHead: ["Mes", "Mar", "Cómo es", "Precio"],
    months: [
      ["Finales de abril", "17–19 °C", "Primavera: colinas verdes, flores silvestres, agua fresca", "El más bajo, en los barcos que navegan en abril"],
      ["Mayo", "19–21 °C", "Días cálidos, noches frescas, calas casi para ti", "Bajo"],
      ["Principios de junio", "22–23 °C", "El verano llega antes de las vacaciones escolares", "Temporada media"],
      ["Finales de septiembre", "24–25 °C", "El mar más cálido del año, sin multitudes", "Temporada media"],
      ["Octubre", "21–23 °C", "Luz dorada, puertos tranquilos, primeras semanas en calma", "Bajo"],
    ],
    picksH: "Nuestras goletas para mayo y octubre",
    picksIntro: "Estos barcos tienen tarifa 2027 confirmada y encajan especialmente bien en los meses tranquilos.",
    save: (p) => `${p}% menos que en temporada alta`,
    lowLabel: "Mayo / octubre desde",
    peakLabel: "Semana más cara",
    routeLabel: "Ruta recomendada",
    picks: {
      "prenses-esila": "Construida en 2019 y revisada cada invierno, empieza cada temporada en perfecto estado. Cubiertas amplias, muchos juguetes acuáticos y una tripulación de cinco personas, de las que dos o tres hablan bien inglés. Sus dos camarotes triples la hacen ideal para familias, y en mayo y octubre su precio baja más de un 40%.",
      "prenses-bugce": "Como la Esila, se revisa cada año y se mantiene a un gran nivel. Seis camarotes con aire acondicionado y baño, muchos juguetes acuáticos y una lancha auxiliar de 4,90 m con motor de 100 CV que te lleva a los pueblos mientras la goleta espera en una cala tranquila.",
      "kaptan-mehmet-bugra": "Ocho camarotes para hasta 18 invitados y una tripulación de siete personas. Los grupos grandes son los que más ahorran: en mayo y octubre cuesta más o menos la mitad que en agosto, y repartido entre todos sale a menudo más barato que una semana de hotel en la misma costa.",
      "bella-mare": "Una goleta de 38 m con tripulación completa, azafata incluida, y aire acondicionado en todos los camarotes y en el salón. Su tamaño es ideal para una semana solo ida: en primavera y otoño el servicio es el mismo, solo baja el precio.",
      "calm-down": "Un trawler de 2023 que alcanza 24 nudos, con jacuzzi en la cubierta superior y seis tripulantes. En primavera y otoño los días son más cortos: cubres la distancia rápido y pasas la tarde fondeado.",
    },
    routes: {
      "prenses-esila": "Marmaris, golfo de Hisarönü y regreso a Marmaris",
      "prenses-bugce": "Marmaris, golfo de Hisarönü y regreso a Marmaris",
      "kaptan-mehmet-bugra": "Marmaris, golfo de Hisarönü y regreso a Marmaris",
      "bella-mare": "Solo ida desde Bodrum por el golfo de Hisarönü hasta Göcek",
      "calm-down": "De Bodrum a las islas griegas del Dodecaneso norte",
    },
    inclusiveNote: "En la Prenses Esila, la Prenses Bugce, la Kaptan Mehmet Bugra y la Bella Mare podemos añadir en temporada baja, a petición, pensión completa y bebidas a un precio especial. Pídelo cuando nos envíes tus fechas y recibirás un único precio total.",
    sections: [
      {
        h: "Por qué la temporada baja funciona tan bien",
        p: [
          "En primavera las colinas de pinos están verdes y las hierbas aromáticas en flor; en otoño la luz se suaviza y el mar conserva el calor del verano. Capitanes y cocineros están descansados, y cambiar el plan por el viento, un mercado o una comida larga en tierra no es ningún problema.",
          "Las mejores zonas son las resguardadas, como el golfo de Gökova desde [Bodrum](hub:bodrum), los golfos de Hisarönü desde [Marmaris](hub:marmaris) y las islas de [Göcek](hub:gocek). Más barcos y todos los servicios en [alquiler de goleta en Turquía](gulet).",
        ],
      },
    ],
    faqH: "Preguntas sobre la temporada baja",
    faq: (save) => [
      { q: "¿Cuándo es temporada baja para una goleta en Turquía?", a: "Los precios de temporada baja se aplican en mayo y octubre, y en algunos barcos también a finales de abril y principios de noviembre. Junio y septiembre son temporada media; julio y agosto, temporada alta." },
      { q: "¿Cuánto más barata sale una goleta en mayo u octubre?", a: `En los barcos de esta página la semana de temporada baja suele costar un ${save}% menos que la semana de verano más cara, con el mismo barco, la misma tripulación y la misma ruta.` },
      { q: "¿Ya se puede nadar en mayo?", a: "Para la mayoría de los invitados, sí. En mayo el mar está a unos 19–21 °C y se calienta rápido a lo largo del mes. Finales de mayo es claramente más cálido que el principio." },
      { q: "¿Octubre es demasiado tarde para un crucero en goleta?", a: "No. La primera mitad de octubre suele parecer todavía verano, con el mar por encima de 20 °C. Más adelante el tiempo es más variable y los capitanes eligen rutas resguardadas, como el golfo de Gökova o las islas de Göcek." },
      { q: "¿Los restaurantes y pueblos abren en temporada baja?", a: "En la costa turca, sí: las ciudades portuarias y la mayoría de los restaurantes de los pueblos siguen abiertos en mayo y octubre." },
    ],
  },

  whatis: {
    meta: {
      title: "¿Qué es un crucero azul? Origen, cómo funciona y precios | eBlueCruise",
      description: "Qué es un crucero azul: una semana en goleta con capitán, cocinero y tripulación. De dónde viene el nombre Mavi Yolculuk, cómo es un día a bordo y cuánto cuesta.",
    },
    crumb: "¿Qué es un crucero azul?",
    h1: "¿Qué es un crucero azul?",
    sub: "Una semana en una goleta de madera con capitán, cocinero y tripulación solo para ti. Calas turquesa, cocina fresca, ruinas antiguas y nada que organizar.",
    sections: [
      {
        h: "Unas vacaciones que viajan contigo",
        p: [
          "En un crucero azul el hotel, el restaurante y la playa viajan contigo. Cada día la goleta navega unas horas hasta una nueva cala, a menudo accesible solo por mar. Deshaces la maleta una sola vez, te bañas cuando quieres y del resto se encarga la tripulación.",
        ],
      },
      {
        h: "De dónde viene el nombre: Mavi Yolculuk",
        p: [
          "\"Crucero azul\" traduce el turco \"Mavi Yolculuk\", el viaje azul. El nombre lo hizo famoso el escritor Cevat Şakir Kabaağaçlı, conocido como el \"Pescador de Halicarnaso\", con su círculo de amigos. En los años 50 y 60 salían de Bodrum y navegaban por la costa egea y mediterránea, parando en calas tranquilas para nadar, conversar y compartir largas comidas en cubierta.",
          "La escritora Azra Erhat contó estos viajes en el libro \"Mavi Yolculuk\", publicado en 1962, y el libro hizo el nombre conocido por todos. Hoy crucero azul significa unas vacaciones en goleta por la misma costa. Los barcos tienen camarotes privados y una tripulación que cocina para ti, pero la idea sigue siendo la misma: días lentos en el mar, buena comida y buena compañía.",
        ],
      },
      {
        h: "Dónde se hace el crucero azul",
        p: [
          "Las rutas clásicas salen de [Bodrum](hub:bodrum), [Marmaris](hub:marmaris), [Fethiye](hub:fethiye) y [Göcek](hub:gocek). Todas las zonas, la mejor época y los precios típicos están en nuestra página sobre el [crucero en goleta por Turquía](turkey). Las goletas navegan también por el Dodecaneso griego y la costa croata.",
        ],
      },
    ],
    dayH: "Un día a bordo",
    day: [
      { time: "Mañana", text: "Desayuno en la cubierta de popa, un baño directamente desde el barco y luego dos o tres horas de navegación hasta la siguiente cala." },
      { time: "Mediodía", text: "Comida fondeado en una cala tranquila. El cocinero prepara cada día cocina fresca y local, desde meze y ensaladas hasta pescado a la parrilla." },
      { time: "Tarde", text: "Baño, snorkel, paddle surf o una siesta a la sombra. Algunos días, un paseo por un pueblo o un yacimiento antiguo." },
      { time: "Noche", text: "Cena bajo las estrellas en una cala resguardada o en un pequeño puerto. Sin maletas, sin check-out, sin tráfico." },
    ],
    waysH: "Tres formas de hacer el crucero azul",
    ways: [
      { title: "Goleta privada", price: () => "Desde unos 5.000 € por semana el barco entero", text: "Barco, tripulación y ruta solo para tu grupo. Ideal para familias, amigos y celebraciones.", href: "gulet", cta: "Alquiler de goleta" },
      { title: "Crucero por camarotes", price: ({ cabin3 }) => `Desde ${cabin3} por persona por 3 noches`, text: "Un camarote en una goleta con ruta semanal fija, compartiendo barco con otros viajeros. Pensión completa en Turquía.", href: "/cabin-charter", cta: "Cruceros por camarotes (inglés)" },
      { title: "Crucero corto de 3 noches", price: () => "Primavera y otoño", text: "Un crucero privado corto para un puente o un fin de semana largo. Muchos barcos lo aceptan fuera de julio y agosto.", href: "/3-nights-charter", cta: "Cruceros cortos (inglés)" },
    ],
    faqH: "Preguntas sobre el crucero azul",
    faq: ({ cabin3, cabin6 }) => [
      { q: "¿Qué es un crucero azul?", a: "Unas vacaciones en una goleta tradicional de madera o en un yate con tripulación. Cada día navegas un tramo corto por la costa, te bañas en calas tranquilas, comes lo que se cocina a bordo y duermes en tu camarote." },
      { q: "¿De dónde viene el nombre crucero azul?", a: "Del turco \"Mavi Yolculuk\". Escritores y artistas de Bodrum, con Cevat Şakir Kabaağaçlı, el \"Pescador de Halicarnaso\", a la cabeza, hicieron famosos estos viajes a mediados del siglo XX." },
      { q: "¿Qué incluye el precio de un crucero azul?", a: "En casi todas las goletas en Turquía el precio incluye el barco, el capitán, la tripulación, el combustible y las tasas portuarias; la comida y la bebida van aparte. En algunos yates de lujo y a motor y en todos los veleros sin tripulación y catamaranes, todos los gastos, combustible incluido, se pagan con el APA, un fondo de a bordo; la entrada en la marina de Göcek es extra en muchos barcos. Precios actualizados: [alquiler de goleta en Turquía](gulet)." },
      { q: "¿Cuánto dura un crucero azul?", a: "La fórmula clásica es de siete noches y ocho días, normalmente de sábado a sábado. En primavera y otoño también hay cruceros cortos de tres noches." },
      { q: "¿El crucero azul es apto para familias con niños?", a: "Sí, un crucero privado es perfecto para familias: barco, tripulación y ruta son solo vuestros, y decidís las calas y cuánto tiempo pasáis en el agua. Nuestros cruceros por camarotes en Turquía, en cambio, no admiten niños menores de 10 años." },
      { q: "¿Hace falta experiencia en navegación?", a: "No. Un capitán profesional y su tripulación llevan el barco, cocinan y se ocupan de ti." },
    ],
    ctaTitle: "¿Listo para tu crucero azul?",
    ctaText: "Dinos las fechas y cuántos sois. En 24 horas recibes una lista corta de barcos adecuados, con precios claros.",
  },

  quote: {
    meta: {
      title: "Pide presupuesto para tu crucero en goleta | eBlueCruise",
      description: "Presupuesto gratis para una goleta con tripulación en Turquía: indica fechas y grupo y recibe en 24 horas los barcos adecuados con disponibilidad y precios.",
    },
    crumb: "Pedir presupuesto",
    h1: "Presupuesto gratis para tu crucero en goleta",
    sub: "Dos minutos para rellenarlo. En 24 horas recibes los barcos adecuados, la disponibilidad y los precios, elegidos por un bróker que conoce cada barco.",
    sideH: "Con qué puedes contar",
    side: [
      "Respuesta en 24 horas, de una persona real",
      "Barcos elegidos para tu grupo, tus fechas y tus gustos",
      "Precios directos sin costes ocultos",
      "Agencia de viajes autorizada (TÜRSAB 11615), pagos seguros",
      "Puedes escribirnos en español; respondemos en español o en inglés",
    ],
  },

  boat: {
    title: (name, type, port, year) => `${type} ${name} en alquiler en ${port}${year ? ` | Precios ${year}` : " | Precios"}`,
    description: (name, type, port, size) => `Alquila ${name}, ${type.toLowerCase()} con tripulación en ${port}, Turquía (${size}). Fotos, equipamiento, precios reales por semana y disponibilidad para tu crucero.`,
    crumbBoats: "Alquiler de goleta",
    glance: "De un vistazo",
    labels: { type: "Tipo", cabins: "Camarotes", guests: "Invitados", length: "Eslora", port: "Puerto base", built: "Año de construcción", crew: "Tripulación", layout: "Camarotes", toys: "Juguetes acuáticos", speed: "Velocidad" },
    pricesH: (name, year) => `Precios ${name}${year ? ` ${year}` : ""}`,
    period: "Periodo",
    weekly: "Precio por semana",
    priceNote: "Precios por semana para el barco entero con tripulación, en euros. El precio final depende de las fechas y te lo confirmamos en nuestra oferta.",
    onRequestText: (name) => `Los precios de ${name} son a consultar. Dinos tus fechas y te respondemos en 24 horas con el precio exacto.`,
    includedH: (name) => `Qué incluye el alquiler de ${name}`,
    included: {
      crew: "Capitán profesional y tripulación",
      fuel: "Combustible para un programa normal de navegación",
      port: "Tasas portuarias en Turquía (entrada en la marina de Göcek a menudo extra)",
      linen: "Sábanas y toallas, limpieza diaria de los camarotes",
      toys: "Equipo de snorkel y juguetes acuáticos a bordo",
    },
    extraNoApa: "La comida y la bebida van aparte, como paquete o según el consumo a bordo. Todo aparece indicado con claridad en nuestra oferta.",
    extraApa: "El combustible, las tasas de puerto y marina, la comida y la bebida van aparte y se pagan con un fondo de a bordo (APA). Todo aparece indicado con claridad en nuestra oferta.",
    apaOnly: "Todos los gastos extra: más APA (fondo de a bordo). Todo aparece indicado con claridad en nuestra oferta.",
    apaLink: "¿Qué es el APA? (inglés)",
    specsH: "Ficha técnica",
    routesH: (port) => `Rutas desde ${port}`,
    hubLink: (hub) => `Rutas, franjas de precio y cómo llegar para un crucero desde este puerto: ${hub}.`,
    similarH: "Barcos similares",
    faq: ({ name, guests, cabins, from, high, peak, port, hub, apa }) => [
      { q: `¿Cuántos invitados caben en ${name}?`, a: `Hasta ${guests} invitados en ${cabins} camarotes.` },
      {
        q: `¿Cuánto cuesta ${name} por semana?`,
        a: from
          ? `Desde ${from} por semana el barco entero con tripulación${high && peak ? `, hasta ${high} en ${peak.toLowerCase()}` : ""}. ${apa ? "El combustible, los puertos, la comida y la bebida se añaden mediante el fondo de a bordo (APA)." : "La comida y la bebida van aparte."}`
          : "El precio es a consultar. Envíanos tus fechas y recibe el precio exacto en 24 horas.",
      },
      { q: `¿Desde dónde sale ${name}?`, a: `El puerto base es ${port}. Rutas y cómo llegar: ${hub}.` },
      { q: `¿Se puede reservar un solo camarote en ${name}?`, a: `No, ${name} solo se alquila como barco entero para tu grupo, con su tripulación.` },
    ],
    checkAvailability: "Consultar disponibilidad",
    wa: (name, port) => `Hola Barış, me interesa ${name} (${port}). ¿Está disponible?`,
    boats: {
      "calm-down": {
        text: "Calm Down es un trawler de 30 m construido en 2023, con base en Bodrum y seis camarotes para 12 invitados: un máster, dos VIP, dos dobles y uno con dos camas. Dos motores de 600 CV lo llevan hasta 24 nudos, mucho más rápido que una goleta clásica: pasas menos tiempo navegando y más tiempo fondeado. En la cubierta superior hay jacuzzi, bar y solárium.",
        layout: "1 máster, 2 VIP, 2 dobles y 1 con dos camas",
        crew: "6 personas",
        toys: "Lancha auxiliar, moto de agua, canoa, paddle surf, rosco remolcado, banana, equipo de snorkel y de pesca",
      },
      "bella-mare": {
        text: "Bella Mare es una goleta de 38 m con base en Bodrum, pensada para grupos de hasta 12 personas que quieren espacio sin renunciar al ambiente de la goleta clásica. Sus seis camarotes con baño incluyen dos másteres y cuatro dobles, así que dos familias o dos parejas tienen cada una su máster. Todos los camarotes y el salón tienen aire acondicionado, y seis tripulantes, con capitán, cocinero, azafata y marineros, se ocupan de las comidas, la ruta y cada detalle.",
        layout: "2 másteres y 4 dobles, todos con baño",
        crew: "6 personas: capitán, cocinero, azafata, marineros",
        extra: "Bella Mare es una de las tres goletas con paquete todo incluido fijo desde Bodrum.",
      },
      "kaptan-mehmet-bugra": {
        text: "Kaptan Mehmet Bugra es una goleta de 34 m que sale de Marmaris y de Bodrum, con ocho camarotes para hasta 18 invitados. Dos másteres, cuatro dobles y dos triples la hacen ideal para familias grandes y grupos de amigos. Siete tripulantes, con capitán, cocinero, camarero y marineros, se ocupan de todos, y todos los camarotes y el salón tienen aire acondicionado.",
        layout: "2 másteres, 4 dobles y 2 triples",
        crew: "7 personas: capitán, cocinero, camarero, marineros",
      },
      "prenses-esila": {
        text: "Prenses Esila es una goleta de 32 m construida en 2019, con base en Marmaris y seis camarotes con baño para 12 invitados. Dos másteres, dos dobles y dos triples la convierten en uno de los mejores barcos para familias con niños. A bordo, cinco tripulantes: capitán, cocinero, camarero y marineros.",
        layout: "2 másteres, 2 dobles y 2 triples, todos con baño",
        crew: "5 personas: capitán, cocinero, camarero, marineros",
      },
      "prenses-bugce": {
        text: "Prenses Bugce es una goleta de 31 m con base en Marmaris y seis camarotes con aire acondicionado y baño para 12 invitados, entre másteres y dobles. Cinco tripulantes, con capitán, cocinero y marineros, llevan el barco, y una lancha auxiliar de 4,90 m con motor de 100 CV te lleva a tierra y remolca los juguetes acuáticos.",
        layout: "Camarotes máster y dobles, todos con aire acondicionado y baño",
        crew: "5 personas: capitán, cocinero, marineros",
        toys: "Lancha auxiliar de 4,90 m con fueraborda de 100 CV, juguetes acuáticos",
      },
      "luce-del-mare": {
        text: "Luce del Mare es una goleta de 37 m construida en 2013 y renovada en 2018, con base en Fethiye. Acoge a 12 personas en cinco camarotes: un máster, dos dobles y dos con dos camas, con un flybridge encima. Su lista de juguetes acuáticos es de las más largas de la flota: moto de agua, Seabob, wakeboard, esquí acuático, monoesquí, kneeboard, banana, canoa y paddle surf.",
        layout: "1 máster, 2 dobles y 2 con dos camas",
        crew: "5 personas, con capitán y cocinero",
        toys: "Moto de agua, Seabob, wakeboard, esquí acuático, monoesquí, kneeboard, banana, rosco, paddle surf, canoa, lancha auxiliar",
      },
      "queen-of-rtt": {
        text: "Queen of RTT es una goleta de 32 m construida en 2009 y renovada en 2021 y 2025, con base en Fethiye. Tiene ocho camarotes, seis dobles y dos triples, además de flybridge, smart TV y potabilizadora. A bordo hay Seabob, scooter submarino, esquí acuático, wakeboard, banana, canoa y paddle surf.",
        layout: "6 dobles y 2 triples",
        crew: "6 personas, con capitán y cocinero",
        toys: "Seabob, scooter submarino, esquí acuático, wakeboard, banana, rosco, canoa, paddle surf, equipo de snorkel y de pesca",
      },
      "ada-deniz": {
        text: "Ada Deniz es una goleta de 34 m construida en 2006, con base en Fethiye y ocho camarotes para 16 invitados: seis dobles y dos con dos camas. Para un grupo grande es una opción práctica, y cinco tripulantes, con capitán y cocinero, llevan el barco. A bordo hay paddle surf, canoa, wakeboard, esquí acuático, rosco y tabla de windsurf.",
        layout: "6 dobles y 2 con dos camas",
        crew: "5 personas, con capitán y cocinero",
        toys: "Paddle surf, canoa, wakeboard, esquí acuático, rosco, windsurf, equipo de snorkel y de pesca",
      },
      "queen-of-makri": {
        text: "Queen of Makri es un motovelero de 40 m botado en 2020, con base en Fethiye y seis camarotes para 12 invitados: dos másteres, tres dobles y uno con dos camas. Tiene jacuzzi en proa, pasarela automática, TV y minibar en los camarotes. A bordo hay Sea-Doo, banana, canoa, paddle surf, esquí acuático, kneeboard y wakeboard.",
        layout: "2 másteres, 3 dobles y 1 con dos camas",
        crew: "6 personas, con capitán y cocinero",
        toys: "Sea-Doo, rosco, banana, canoa, paddle surf, esquí acuático, kneeboard, wakeboard, equipo de snorkel, lancha auxiliar",
      },
    },
  },
};

export default es;
