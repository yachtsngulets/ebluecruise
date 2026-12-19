export const site = {
  name: "ebluecruise.com",
  url: "https://ebluecruise.com",
  since: 2011,
  email: "info@ebluecruise.com",
  phone: "+90 537 053 8416",
  whatsapp: "905370538416", // wa.me format: digits only
  instagram: "https://www.instagram.com/ebluecruise",
  pinterest: "https://www.pinterest.com/ebluecruise/",
  medium: "https://medium.com/@info_23880",
  legal: {
    company: "Mirya Yatçılık Bilişim Tur. İth. İhr. San. ve Tic. Ltd. Şti.",
    agency: "Mavi Gök Turizm Seyahat Acentesi",
    licence: "11615",
  },
  broker: {
    name: "Barış Erdemir",
    firstName: "Barış",
    title: "Senior Yacht Charter Broker",
    photo: "/broker.jpg",
    languages: "English, Turkish",
  },
};

export const trustPoints = [
  { title: "Since 2011", text: "15 seasons of blue cruises" },
  { title: "Inspected yachts", text: "Every boat personally checked" },
  { title: "Reply in 24 hours", text: "Hand-picked options, fast" },
  { title: "Best rate guarantee", text: "Direct, transparent pricing" },
];

export type NavItem = { label: string; href: string; children?: NavItem[]; indent?: boolean };

// "Get A Quote" is rendered separately as the centred highlighted button.
export const navLeft: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "All Boats",
    href: "/all-boats",
    children: [
      { label: "All Boats", href: "/all-boats" },
      { label: "Gulets", href: "/gulet-charter" },
      { label: "Motorsailers", href: "/motorsailer-charter" },
      { label: "Motor Yachts", href: "/motor-yacht-charter" },
      { label: "Trawlers", href: "/trawler-charter" },
      { label: "Catamarans", href: "/catamaran-charter" },
      { label: "Bareboats", href: "/bareboat-charter" },
    ],
  },
  { label: "All Inclusive", href: "/all-inclusive-gulet-cruise-bodrum" },
  { label: "Cabin", href: "/cabin-charter" },
  { label: "3 Nights", href: "/3-nights-charter" },
];

export const navRight: NavItem[] = [
  {
    label: "Itineraries",
    href: "/itineraries",
    children: [
      { label: "Turkey", href: "/itineraries/turkey" },
      { label: "Bodrum", href: "/itineraries/turkey/bodrum", indent: true },
      { label: "Marmaris", href: "/itineraries/turkey/marmaris", indent: true },
      { label: "Fethiye", href: "/itineraries/turkey/fethiye", indent: true },
      { label: "Göcek", href: "/itineraries/turkey/gocek", indent: true },
      { label: "Bozburun", href: "/itineraries/turkey/bozburun", indent: true },
      { label: "Greece", href: "/itineraries/greece" },
      { label: "Croatia", href: "/itineraries/croatia" },
    ],
  },
  {
    label: "Places to Visit",
    href: "/places-to-visit",
    children: [
      { label: "Turkey", href: "/places-to-visit/turkey" },
      { label: "Greece", href: "/places-to-visit/greece" },
      { label: "Croatia", href: "/places-to-visit/croatia" },
      // Winter Hot Spot (Barış, 2026-12-17): last item of the menu.
      { label: "Caribbean (Winter)", href: "/caribbean-yacht-charter" },
    ],
  },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Charter",
    links: [
      { label: "All Boats", href: "/all-boats" },
      { label: "Yacht Charter Turkey", href: "/yacht-charter-turkey" },
      { label: "Gulet Charter", href: "/gulet-charter" },
      { label: "Motorsailer Charter", href: "/motorsailer-charter" },
      { label: "Motor Yacht Charter", href: "/motor-yacht-charter" },
      { label: "Trawler Charter", href: "/trawler-charter" },
      { label: "Cabin Charter", href: "/cabin-charter" },
      { label: "3 Nights Charter", href: "/3-nights-charter" },
      { label: "All Inclusive Bodrum", href: "/all-inclusive-gulet-cruise-bodrum" },
      { label: "Low Season Cruises", href: "/low-season-gulet-cruises" },
      { label: "Birthday Charters", href: "/birthday-gulet-charter" },
      { label: "Get A Quote", href: "/get-a-quote" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "What is a Blue Cruise?", href: "/what-is-a-blue-cruise" },
      { label: "Blue Cruise in Turkey", href: "/places-to-visit/turkey" },
      { label: "Blue Cruise in Greece", href: "/places-to-visit/greece" },
      { label: "Blue Cruise in Croatia", href: "/places-to-visit/croatia" },
      { label: "Itineraries", href: "/itineraries" },
      { label: "Places to Visit", href: "/places-to-visit" },
        ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "How to Charter", href: "/how-to-charter" },
      { label: "Cooperation", href: "/cooperation" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "What Is APA?", href: "/what-is-apa" },
      { label: "Magazine 2027", href: "/magazine" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Booking Conditions", href: "/booking-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
      { label: "Sitemap", href: "/sitemap" },
      { label: "Charter Portal Login", href: "/portal/login" },
    ],
  },
];
