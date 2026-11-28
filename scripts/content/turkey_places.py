"""Add the Turkey country guide and Turkish destination pages to places.json (idempotent)."""
import json, sys

P = sys.argv[1] if len(sys.argv) > 1 else "src/content/places.json"

def place(slug, name, seo_title, seo_desc, intro, qa):
    body = intro + "\n\n" + "\n\n".join(f"## {q}\n\n{a}" for q, a in qa)
    return {"slug": slug, "country": "turkey", "isCountry": False, "name": name, "h1": f"{name} Travel Destination Guide",
            "seoTitle": seo_title, "seoDescription": seo_desc, "body": body, "faq": [{"q": q, "a": a} for q, a in qa]}

TURKEY_BODY = """Turkey is the birthplace of the blue cruise. Along the Turquoise Coast, where the Aegean meets the Mediterranean, pine forests run down to sheltered bays, ancient ruins stand on lonely headlands and the water is clear enough to see the seabed ten metres below. A blue cruise in Turkey means sailing a handcrafted wooden gulet from cove to cove, swimming before breakfast and eating fresh meals cooked by the crew while you lie at anchor under the stars.

## The Bodrum Peninsula and the Gulf of Gökova

Bodrum is Turkey's most famous yachting town, with a crusader castle, a lively marina and an easy airport. East of Bodrum the Gulf of Gökova opens into some of the greenest and quietest anchorages on the coast: Orak Island, Çökertme, Cleopatra Island with its golden sand and the fjord-like bay of Longoz.

## Marmaris, Bozburun and the Datça Peninsula

Marmaris sits in a deep natural harbour surrounded by mountains. To the south, the Bozburun and Datça peninsulas hide the gulet-building village of Bozburun, the calm Hisarönü Gulf and remote bays where there is often no road at all. Short hops to the Greek islands of Symi and Rhodes are easy from here.

## Göcek, Fethiye and the 12 Islands

The Gulf of Fethiye is the classic family cruising ground. Göcek's marinas lie twenty minutes from Dalaman airport, and its 12 Islands offer a different sheltered cove for every night of the week, from Tersane and Cleopatra's Bath to Göbün and Sarsala. Fethiye adds the Blue Lagoon of Ölüdeniz, Butterfly Valley and the Lycian rock tombs.

## Kaş, Kalkan and Kekova

Further east, the Lycian coast is the most dramatic part of Turkey. Kaş is a bohemian harbour town with ancient tombs in its streets, and Kekova hides a sunken Lycian city that you can glide over by boat, below the castle of Simena.

## When to Go on a Blue Cruise in Turkey

The season runs from April to November. May, June, September and October bring warm water, soft light and quieter bays. July and August are the hottest and busiest months, with sea temperatures around 26 to 28°C. Most private charters run Saturday to Saturday, while cabin charters and 3 night cruises suit smaller budgets.

## Private Gulet or Cabin Charter?

Groups of eight or more usually charter a private gulet and choose their own route. Couples, friends and solo travellers can book a single cabin on a weekly cabin charter from Bodrum, Marmaris or Fethiye, with full board included."""

TURKEY = {"slug": "turkey", "country": "turkey", "isCountry": True, "name": "Turkey",
          "h1": "Blue Cruise in Turkey: Destination Guide",
          "seoTitle": "Blue Cruise in Turkey: Destination Guide to the Turquoise Coast",
          "seoDescription": "Plan your blue cruise in Turkey: Bodrum, Gökova, Marmaris, Bozburun, Göcek, Fethiye and Kaş. Best bays, routes, seasons and gulet charter tips.",
          "body": TURKEY_BODY, "faq": []}

PLACES = [
  place("bodrum", "Bodrum", "Bodrum Guide: Blue Cruise Start, Castle, Beaches & Tips",
    "Plan your Bodrum blue cruise: airport transfers, the Castle of St Peter, markets, local food, nightlife and where gulets board.",
    "Bodrum is the most famous starting point for a blue cruise in Turkey. Its white houses climb around two bays below the Castle of St Peter, the marina is packed with classic gulets, and within a few hours' sailing you reach the quiet pine bays of the Gulf of Gökova or the Greek island of Kos.",
    [("How Far is Bodrum Airport?", "Milas–Bodrum Airport (BJV) is about 36 km from Bodrum town. The drive takes 35 to 45 minutes by private transfer, taxi or the Havaş airport shuttle, which stops at the Bodrum bus station."),
     ("How is Transportation in Bodrum?", "Frequent dolmuş minibuses connect Bodrum town with the peninsula villages such as Gümbet, Bitez, Turgutreis, Gümüşlük and Yalıkavak. Taxis are easy to find, and water taxis run between some of the bays in summer."),
     ("Where to Shop in Bodrum?", "The bazaar streets behind the harbour are full of leather, sandals, textiles and Turkish delight. The weekly town market is the place for fresh fruit, spices, olives and local tangerines, and Yalıkavak Marina has designer boutiques."),
     ("What are the Most Famous Local Foods in Bodrum?", "Try çökertme kebabı, thin strips of beef on crispy potatoes with garlic yoghurt, which takes its name from a village in the Gulf of Gökova. Bodrum is also known for its mezes, fresh grilled fish and sweet Bodrum tangerines."),
     ("What are the Top Places to Visit in Bodrum?", "Visit the Castle of St Peter and its Museum of Underwater Archaeology, the remains of the Mausoleum of Halicarnassus, one of the Seven Wonders of the Ancient World, the ancient theatre and the old windmills above Gümbet. Gümüşlük, the site of ancient Myndos, is perfect for a sunset dinner."),
     ("How is the Weather in Bodrum?", "Bodrum has hot, dry summers with daytime temperatures of 30 to 34°C (86–93°F) and a pleasant afternoon breeze. Spring and autumn are mild and sunny, and winters are cool with most of the year's rain."),
     ("How to Reach the Port in Bodrum?", "Gulets board either at Bodrum harbour below the castle or at Milta Bodrum Marina, both in the town centre and a few minutes' walk from most hotels. Your captain will confirm the exact berth a few days before departure."),
     ("How is the Nightlife in Bodrum?", "Bodrum is the party capital of the Turkish coast. Bar Street along Cumhuriyet Caddesi stays busy until dawn, while Yalıkavak, Türkbükü and Gündoğan offer stylish beach clubs and waterfront restaurants."),
     ("Are There Tourist Information Offices in Bodrum?", "Yes, there is a tourist information office near the castle at Barış Meydanı, the square by the harbour. It provides maps, museum hours and information about ferries to Kos and the Greek islands.")]),
  place("gokova", "Gulf of Gökova", "Gulf of Gökova Guide: Bays, Islands & Blue Cruise Tips",
    "Discover the Gulf of Gökova on a blue cruise: Cleopatra Island, English Harbour, Longoz, Seven Islands, local food and how to get there.",
    "The Gulf of Gökova stretches for about 80 km east of Bodrum and is one of the greenest and most peaceful cruising areas in Turkey. Pine-covered mountains drop straight into the sea, and the bays are protected as a nature reserve, so most nights are spent at anchor with no road or hotel in sight.",
    [("How Far is the Gulf of Gökova from the Airport?", "Most cruises start in Bodrum, 36 km from Milas–Bodrum Airport. Akyaka, at the head of the gulf, is about 1.5 to 2 hours by road from either Milas–Bodrum or Dalaman Airport."),
     ("How is Transportation in the Gulf of Gökova?", "The gulf is best explored by boat, as many bays have no road access. On land, dolmuş minibuses link Akyaka with Muğla and Marmaris, and small harbours such as Ören and Karacasöğüt are reached by road."),
     ("Where to Shop in the Gulf of Gökova?", "Akyaka has small shops with local olive oil, honey and handmade crafts, and village stands near Çökertme sell gözleme and fresh fruit. For a bigger choice, stock up in Bodrum before you board."),
     ("What are the Most Famous Local Foods in the Gulf of Gökova?", "The gulf gave its name to çökertme kebabı. Along the Azmak river in Akyaka, restaurants serve fresh fish by the water, and village women around the bays make gözleme filled with cheese and herbs."),
     ("What are the Top Places to Visit in the Gulf of Gökova?", "Highlights are Cleopatra (Sedir) Island with its golden sand and the ruins of Kedrai, English Harbour, the fjord-like bay of Longoz, the Seven Islands, Orak Island for swimming, the fishing village of Çökertme and the clear Azmak river in Akyaka."),
     ("How is the Weather in the Gulf of Gökova?", "Summers are hot and sunny with 30 to 34°C (86–93°F) by day. A steady afternoon wind blows into the gulf, which makes it popular with kitesurfers in Akyaka, while the bays on the south shore stay calm."),
     ("How to Reach the Port in the Gulf of Gökova?", "Gökova cruises usually board in Bodrum harbour. Karacasöğüt near Marmaris is a small harbour where guests can join or leave a cruise halfway, and transfers there are easy to arrange."),
     ("How is the Nightlife in the Gulf of Gökova?", "Nights in the gulf are about silence, stars and dinner on deck. For an evening out, Akyaka has a few relaxed bars by the river and the beach."),
     ("Are There Tourist Information Offices in the Gulf of Gökova?", "There are no tourist offices in the bays themselves. Your captain and crew know the gulf well, and information is available in Bodrum and in Muğla.")]),
  place("marmaris", "Marmaris", "Marmaris Guide: Blue Cruise Start, Old Town & Travel Tips",
    "Plan your Marmaris blue cruise: Dalaman airport transfers, the old town and castle, markets, food, nightlife and where gulets board.",
    "Marmaris lies in a deep natural harbour ringed by pine-covered mountains, where the Aegean meets the Mediterranean. Its marinas are a major base for gulets and yachts, and from here you can sail east to Ekincik, Dalyan and Göcek, south to the Bozburun peninsula, or across to the Greek islands of Symi and Rhodes.",
    [("How Far is Marmaris Airport?", "The nearest airport is Dalaman (DLM), about 95 km away. The drive takes around 1.5 hours by private transfer or Havaş shuttle bus. Milas–Bodrum Airport is about 2.5 to 3 hours away."),
     ("How is Transportation in Marmaris?", "Dolmuş minibuses run along the bay to İçmeler and Armutalan every few minutes. Water taxis cross the bay to İçmeler and Turunç in summer, and taxis are widely available."),
     ("Where to Shop in Marmaris?", "The covered Grand Bazaar in the town centre sells leather, textiles, spices and souvenirs. The weekly market is the best place for local produce, and the shops around Netsel Marina offer more upmarket brands."),
     ("What are the Most Famous Local Foods in Marmaris?", "The Marmaris region is famous for its pine honey, produced in the surrounding forests. Try fresh fish and calamari in the harbour restaurants, gözleme in the villages, and Turkish mezes with local olive oil."),
     ("What are the Top Places to Visit in Marmaris?", "Walk through the old town to Marmaris Castle and its small museum, stroll the marina promenade and visit Paradise Island (Cennet Adası) by boat. Day trips lead to Turunç, the Dalyan river and its rock tombs, and the villages of the Bozburun peninsula."),
     ("How is the Weather in Marmaris?", "Marmaris is one of the warmest places on the coast, with summer temperatures of 32 to 36°C (90–97°F). The bay is sheltered from strong winds, and spring and autumn are warm and pleasant for sailing."),
     ("How to Reach the Port in Marmaris?", "Gulets board at Marmaris harbour, Netsel Marina or Marmaris Yacht Marina. Netsel and the harbour are in the town centre, and Yacht Marina is about 10 minutes by taxi."),
     ("How is the Nightlife in Marmaris?", "Bar Street (Hacı Mustafa Sokak) in the old town is lined with clubs and bars open until the early morning. For a quieter night, the marina restaurants and the seafront in İçmeler are more relaxed."),
     ("Are There Tourist Information Offices in Marmaris?", "Yes, the tourist information office is on the harbour front near the castle. It offers town maps, ferry times to Rhodes and details about boat trips and excursions.")]),
  place("bozburun", "Bozburun", "Bozburun Guide: Gulet Village, Hidden Bays & Blue Cruise Tips",
    "Discover Bozburun on a blue cruise: Turkey's gulet-building village, Selimiye, the Hisarönü Gulf, local food and how to get there.",
    "Bozburun is a small fishing village at the tip of a rugged peninsula south-west of Marmaris, famous for its master gulet builders. Its quiet harbour, the nearby village of Selimiye and the remote bays of the Hisarönü Gulf make it one of the most authentic and peaceful places to start a blue cruise in Turkey.",
    [("How Far is Bozburun Airport?", "Dalaman Airport is about 150 km away, roughly 2 to 2.5 hours by private transfer. The road from Marmaris to Bozburun is about 50 km and winds along the peninsula with beautiful views."),
     ("How is Transportation in Bozburun?", "Dolmuş minibuses connect Bozburun with Marmaris several times a day. Most visitors use private transfers or rent a car or scooter to explore Selimiye, Söğüt and Orhaniye."),
     ("Where to Shop in Bozburun?", "Bozburun has small grocery shops, a bakery and stalls by the harbour. Local thyme honey, olive oil and almonds from the peninsula make good gifts, and Marmaris is the place for bigger shopping."),
     ("What are the Most Famous Local Foods in Bozburun?", "The harbour restaurants are known for very fresh fish and seafood caught by local fishermen. Try the peninsula's olive oil dishes, wild herbs, goat cheese and honey with a slow Turkish breakfast."),
     ("What are the Top Places to Visit in Bozburun?", "Watch gulets being built by hand in the boatyards, visit the pretty bay village of Selimiye, walk on the sandbar of Kızkumu in Orhaniye and sail to Bozukkale, the ancient harbour of Loryma. The bays of Söğüt and Bencik are among the quietest on the coast."),
     ("How is the Weather in Bozburun?", "Summers are hot and dry with 30 to 34°C (86–93°F) and a fresh breeze from the sea. Swimming season runs from May to October, and the bays of the Hisarönü Gulf are well sheltered."),
     ("How to Reach the Port in Bozburun?", "Gulets board in Bozburun's small village harbour, where the boats moor right in front of the cafés. Your transfer will drop you at the quay."),
     ("How is the Nightlife in Bozburun?", "Bozburun is about calm evenings rather than parties. Waterfront restaurants and a couple of small bars stay open late, and Selimiye has a lovely row of restaurants along its bay."),
     ("Are There Tourist Information Offices in Bozburun?", "There is no tourist office in the village. Marmaris has the nearest office, and local restaurant owners and your captain are the best source of tips.")]),
  place("gocek", "Göcek", "Göcek Guide: 12 Islands, Marinas & Blue Cruise Tips",
    "Plan your Göcek blue cruise: 20 minutes from Dalaman airport, the 12 Islands, Cleopatra's Bath, local food, marinas and travel tips.",
    "Göcek is a small, stylish yachting village at the head of the Gulf of Fethiye, only 20 minutes from Dalaman Airport. Six marinas, calm waters and the famous 12 Islands on its doorstep make it one of the easiest and most sheltered places to start a blue cruise, especially for families.",
    [("How Far is Göcek Airport?", "Dalaman Airport (DLM) is about 25 km from Göcek, a drive of 20 to 25 minutes. This is the shortest airport transfer of any major blue cruise port in Turkey."),
     ("How is Transportation in Göcek?", "Göcek village is small enough to walk everywhere. Dolmuş minibuses run to Fethiye and Dalaman, and taxis or private transfers are easy to arrange."),
     ("Where to Shop in Göcek?", "The main street has boutiques, delis and well-stocked supermarkets for yacht provisioning. The weekly village market sells fresh fruit, vegetables, cheese and handmade textiles."),
     ("What are the Most Famous Local Foods in Göcek?", "Göcek's waterfront restaurants are known for fresh fish, octopus and mezes. In the bays, local boats bring gözleme, homemade bread and ice cream right to your gulet."),
     ("What are the Top Places to Visit in Göcek?", "Explore the 12 Islands: Yassıca Islands for shallow turquoise water, Tersane Island with its old ruins, Cleopatra's Bath with sunken Roman remains, and the sheltered bays of Göbün, Sarsala and Bedri Rahmi. The Dalyan river and its rock tombs are an easy day trip."),
     ("How is the Weather in Göcek?", "Göcek has hot summers of 32 to 36°C (90–97°F) and very calm seas, as the gulf is protected from strong winds. The water stays warm well into October."),
     ("How to Reach the Port in Göcek?", "Gulets board at one of Göcek's marinas, such as D-Marin Göcek, Skopea Marina or the municipal quay, all within walking distance of the village centre."),
     ("How is the Nightlife in Göcek?", "Nightlife in Göcek is relaxed and elegant, with cocktail bars and restaurants along the promenade. For livelier nights, Fethiye is 30 minutes away."),
     ("Are There Tourist Information Offices in Göcek?", "Göcek has no official tourist office, but the marinas provide information and the nearest office is in Fethiye. Your captain knows every bay in the gulf.")]),
  place("fethiye", "Fethiye", "Fethiye Guide: Ölüdeniz, Fish Market & Blue Cruise Tips",
    "Plan your Fethiye blue cruise: airport transfers, Ölüdeniz and Butterfly Valley, the fish market, Tuesday market, nightlife and port tips.",
    "Fethiye is a lively harbour town on the Lycian coast, set in a wide bay full of islands. Ancient rock tombs watch over the town, the Blue Lagoon of Ölüdeniz is a short drive away, and from its harbour gulets sail west to Göcek's 12 Islands or east towards Kalkan, Kaş and Kekova.",
    [("How Far is Fethiye Airport?", "Dalaman Airport (DLM) is about 50 km from Fethiye. The drive takes 45 to 60 minutes by private transfer or Havaş shuttle bus."),
     ("How is Transportation in Fethiye?", "Dolmuş minibuses run often to Ölüdeniz, Hisarönü, Çalış Beach and Kayaköy. Water taxis cross the bay to Çalış, and taxis are available throughout the town."),
     ("Where to Shop in Fethiye?", "The big Tuesday market is famous for fresh produce, spices, textiles and souvenirs. The old Paspatur bazaar has narrow lanes with carpet, leather and craft shops."),
     ("What are the Most Famous Local Foods in Fethiye?", "Visit the Fethiye fish market: choose your fish at the central stalls and one of the surrounding restaurants will cook it for you. Also try gözleme, köfte and the local mezes."),
     ("What are the Top Places to Visit in Fethiye?", "Do not miss Ölüdeniz and its Blue Lagoon, Butterfly Valley, the Lycian rock tomb of Amyntas, the abandoned stone village of Kayaköy, Gemiler Island with its Byzantine ruins and the Saklıkent gorge. Paragliding from Babadağ mountain is an unforgettable experience."),
     ("How is the Weather in Fethiye?", "Fethiye has hot summers with 32 to 36°C (90–97°F) and mild winters. The sea is warm from late May to October."),
     ("How to Reach the Port in Fethiye?", "Gulets board at Fethiye harbour or Ece Marina on the town's seafront promenade, within walking distance of the centre and the fish market."),
     ("How is the Nightlife in Fethiye?", "The Paspatur old town has cosy bars with live music, and Hisarönü near Ölüdeniz is the place for late-night clubs. Many bars along the harbour have sunset views over the bay."),
     ("Are There Tourist Information Offices in Fethiye?", "Yes, there is a tourist information office on the seafront near the harbour, with maps and information about excursions, buses and the Lycian Way walking trail.")]),
  place("kas", "Kaş and Kekova", "Kaş & Kekova Guide: Sunken City, Lycian Coast & Blue Cruise Tips",
    "Discover Kaş and Kekova on a blue cruise: the sunken city, Simena castle, Kaputaş beach, diving, local food and how to get there.",
    "Kaş is a charming bohemian harbour town on the Lycian coast, with an ancient theatre by the sea and Lycian tombs in its streets. Nearby Kekova hides a sunken Lycian city beneath crystal-clear water, below the hilltop castle of Simena, making this the most dramatic stretch of the Turkish blue cruise coast.",
    [("How Far is Kaş Airport?", "Dalaman Airport is about 150 km from Kaş, around 2 hours by road. Antalya Airport is about 190 km away, roughly 3 hours."),
     ("How is Transportation in Kaş?", "Buses and dolmuş run along the coast to Kalkan and Demre. Kekova is reached by boat from Üçağız, and a daily ferry sails from Kaş to the Greek island of Meis (Kastellorizo)."),
     ("Where to Shop in Kaş?", "Uzun Çarşı, the long bazaar street, is lined with jewellery, carpet and design shops. The weekly market in Kaş sells local produce, olive oil and handmade crafts."),
     ("What are the Most Famous Local Foods in Kaş?", "Kaş restaurants are known for fresh fish, seafood mezes and creative Mediterranean dishes. In Kekova, village women sell homemade gözleme and local ice cream from small boats."),
     ("What are the Top Places to Visit in Kaş?", "See the Hellenistic theatre of Antiphellos with its sea views, the Lion Tomb in town, the sunken city of Kekova, the castle and village of Simena (Kaleköy) and the beach of Kaputaş. Kaş is also one of the best diving spots in Turkey."),
     ("How is the Weather in Kaş?", "Kaş has a hot Mediterranean summer with 32 to 35°C (90–95°F) and some of the clearest water in the country. Spring and autumn are perfect for walking the Lycian Way."),
     ("How to Reach the Port in Kaş?", "Gulets board at Kaş Marina, a few minutes from the town centre by taxi. Some cruises also start or end in Kalkan or Üçağız."),
     ("How is the Nightlife in Kaş?", "Kaş has a relaxed, artistic nightlife with live music bars and cocktail terraces in the old town. It is lively but never wild."),
     ("Are There Tourist Information Offices in Kaş?", "Yes, there is a tourist information office on the main square near the harbour, with maps of the Lycian Way, ferry times to Meis and boat trip information.")]),
]

data = json.load(open(P))
keep = [x for x in data if x["country"] != "turkey"]
json.dump(keep + [TURKEY] + PLACES, open(P, "w"), ensure_ascii=False, indent=1)
print(len(keep), "kept,", 1 + len(PLACES), "Turkey entries written")
