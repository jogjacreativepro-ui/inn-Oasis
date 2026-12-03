// Kamus bahasa Inggris (default) untuk halaman dan komponen server. Tipe kamus Indonesia (id.ts) mengikuti file ini,
// jadi menambah teks di sini tanpa menambahkannya di id.ts membuat typecheck gagal.
// Teks komponen client (menu, pencarian, galeri, form) ada di client.ts.
import { site } from "@/lib/site";

type Period = "WEEK" | "MONTH" | "SEMESTER" | "YEAR";

const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const homes = (n: number) => `${n} ${n === 1 ? "home" : "homes"}`;

export const en = {
  meta: {
    description:
      "Comfortable, affordable and fully equipped rooms for students, travellers and workers in Melbourne (Australia) and Indonesia.",
    ogLocale: "en_AU",
  },

  nav: { home: "Home", homes: "Our Homes", about: "About", contact: "Contact", enquireNow: "Enquire now" },

  // Pesan awal WhatsApp (terisi otomatis di aplikasi WhatsApp pengunjung)
  wa: {
    ask: "Hi Inn Oasis, I'd like to ask about a room.",
    enquire: "Hi Inn Oasis, I'd like to enquire about a room.",
    lookingFor: "Hi Inn Oasis, I'm looking for a room. Can you help?",
    property: (name: string, suburb: string) => `Hi Inn Oasis, I'm interested in ${name}, ${suburb}. Could you tell me more?`,
  },

  common: {
    chatWhatsApp: "Chat on WhatsApp",
    sendEnquiry: "Send an enquiry",
    registerInterest: "Register your interest",
    comingSoon: "Coming soon",
    skipToContent: "Skip to content",
  },

  labels: {
    period: { WEEK: "week", MONTH: "month", SEMESTER: "semester", YEAR: "year" } satisfies Record<Period, string>,
    perPeriod: { WEEK: "Per week", MONTH: "Per month", SEMESTER: "Per semester", YEAR: "Per year" } satisfies Record<Period, string>,
    status: {
      AVAILABLE: "Rooms available",
      ON_ENQUIRY: "Availability on enquiry",
      FULL: "Currently full",
      COMING_SOON: "Coming soon",
    },
    roomsAvailable: (n: number) => `${n} ${n === 1 ? "room" : "rooms"} available`,
    type: {
      SHARED_HOUSE: "Shared house",
      APARTMENT: "Apartment",
      HOUSE: "Whole house",
      KOS: "Boarding house (kos)",
      OTHER: "Accommodation",
    },
    gender: { ANY: null as string | null, FEMALE: "Female only", MALE: "Male only" },
    bedrooms: (n: number) => `${n} ${n === 1 ? "bedroom" : "bedrooms"}`,
    homes,
    numberWord: (n: number) => NUMBER_WORDS[n] ?? String(n),
    from: (price: string, period: string) => `From ${price} / ${period}`,
    rentOnEnquiry: "Rent on enquiry",
  },

  home: {
    welcome: "Welcome to Inn Oasis Accommodation",
    // Judul hero dua baris; logo berada di antara `before` dan `after`
    hero: { line1: "Your Sanctuary in the City,", before: "Across", after: "Borders" },
    heroAlt: "Melbourne skyline from the rooftop pool at 673 La Trobe St, Docklands",
    aboutLabel: "About Inn Oasis",
    statement: "Operating across Melbourne (Australia) and Indonesia, we blend budget-friendly living with trusted local care.",
    howAria: "How Inn Oasis works",
    steps: [
      {
        title: "Find your area",
        text: "Browse by country, then by area, from Melbourne CBD to Gunung Pati in Semarang.",
        cta: "Explore areas",
      },
      {
        title: "Look inside first",
        text: "Every home shows its photos in the same order: front, living room, kitchen, bedroom, bathroom, laundry and facilities.",
        cta: "See a home",
      },
      {
        title: "Enquire in one step",
        text: "Send an enquiry or message our admin on WhatsApp. We confirm every viewing with you personally.",
        cta: "Chat on WhatsApp",
      },
    ],
    areasTitle: "Explore by area",
    areaSummary: (total: number, areaCount: number, comingSoon: string[]) =>
      `${homes(total)} in ${NUMBER_WORDS[areaCount] ?? areaCount} areas` +
      (comingSoon.length ? `, and ${comingSoon.join(" and ")} coming soon` : "") +
      ".",
    featuredTitle: "Featured homes",
    featuredText: "Rooms and homes in Melbourne and Semarang, with Yogyakarta coming soon.",
    viewAll: (n: number) => `View all ${n}`,
    chatTitle: "Every home, one chat away",
    chatHighlight: "One WhatsApp number",
    chatRest:
      " for every Inn Oasis home, in Melbourne and in Semarang. Message our admin with the home you like and we confirm every viewing with you personally.",
  },

  phone: {
    aria: "The Inn Oasis site on a phone: search, areas and featured homes",
    welcome: "Welcome to Inn Oasis",
    headline: site.tagline,
    search: "Where would you like to live?",
    featured: "Featured homes",
    viewAll: "View all",
  },

  cta: {
    titleBefore: "Find your place to",
    titleAccent: "stay",
    text: "Tell us the area you like and your move-in date. We reply by WhatsApp or email and confirm every viewing with you personally.",
  },

  footer: {
    description: "Rooms and homes for students, travellers and workers in Melbourne and Semarang, with Yogyakarta coming soon.",
    navAria: "Footer",
    navigation: "Navigation",
    contact: "Contact",
    houseRules: "House rules",
    privacy: "Privacy",
    terms: "Terms",
  },

  homes: {
    metaTitle: "Our Homes",
    metaDescription: "Rooms and rental homes in Melbourne CBD, Carlton, Docklands, Clayton, Springvale, Semarang and Yogyakarta.",
    label: "Our homes",
    title: "Find your place to stay",
    intro: "Rooms and homes in Melbourne and Semarang, with Yogyakarta coming soon.",
    comingSoonText: (name: string) =>
      `We're preparing homes in ${name}. Register your interest and we'll let you know when rooms open.`,
  },

  property: {
    notFound: "Home not found",
    metaFallback: (name: string, suburb: string) => `${name}, ${suburb}. Rooms by ${site.name}.`,
    breadcrumbAria: "Breadcrumb",
    or: "or",
    aboutTitle: "About this home",
    descriptionFallback:
      "Full details for this home are being prepared. Send us an enquiry and we'll share photos, rent and availability.",
    featuresTitle: "Facts & features",
    inYourRoom: "In your room",
    sharedFacilities: "Shared facilities",
    rentTitle: "Rent & what's included",
    rentOnEnquiryLong: "Rent and availability on enquiry.",
    addons: "Optional add-ons",
    included: "Included in the rent",
    electricity: "Electricity",
    payment: "Payment",
    locationTitle: "Location",
    openInMaps: "Open in Google Maps",
    asideAria: "Photos and contact",
    teamTitle: "Talk to our team",
    admin: "Inn Oasis admin",
    bookFree: "Book a free viewing",
    book: "Book a viewing",
    otherTitle: "Explore other",
    otherAccent: "homes",
    comingSoonLabel: (country: string) => `${country} · Coming soon`,
    comingSoonText: "Rooms are on the way. Register your interest and we will let you know when they open.",
    steps: {
      bookText: "Message our admin on WhatsApp or send the form, and we confirm a time with you personally.",
      payBond: "Pay the bond",
      payDeposit: "Pay the booking deposit",
      moveIn: "Move in",
    },
  },

  about: {
    metaTitle: "About us",
    metaDescription: `${site.name}: comfortable, affordable rooms in Melbourne and Indonesia.`,
    label: "About us",
    title: "Comfort meets value, in Melbourne and Indonesia",
    collageAria: "Some of our homes",
    collageAlt: (name: string) => `One of our homes in ${name}`,
    storyLabel: "Our story",
    stats: { homes: "homes", areas: "neighbourhoods", countries: "countries" },
    journeyAria: "Our journey",
    missionLabel: "Our mission",
    valuesLabel: "Our values",
    valuesTitle: "What every Inn Oasis home is built on",
    whereLabel: "Where we are",
    whereTitle: "Two countries, one team",
    areaCount: (n: number) => (n ? homes(n) : "coming soon"),
    seeHomesIn: (country: string) => `See homes in ${country}`,
    howLabel: "How it works",
    howTitle: "From first look to move-in",
    howText: "There's no online booking or payment. Our team confirms every step with you personally.",
    steps: [
      { title: "Discover", text: "Browse our homes by city and area, or search by rooms and type." },
      { title: "Explore", text: "Look through the photo tour, facilities, rent and location of each home." },
      { title: "Enquire", text: "Send a question or request an inspection, with the form or on WhatsApp." },
      { title: "Move in", text: "We confirm the details and your viewing with you, then welcome you home." },
    ],
    stepLabel: (n: number) => `Step 0${n}`,
  },

  contact: {
    metaTitle: "Contact",
    metaDescription: `Ask a question or request an inspection with ${site.name}.`,
    label: "Contact",
    title: "Let's find your next home",
    intro: "Send us a message or request an inspection. Our team confirms every viewing personally.",
    talkDirect: "Talk to us directly",
    whatsappAU: "WhatsApp, Australia",
    whatsappID: "WhatsApp, Indonesia",
    email: "Email",
    nextTitle: "What happens next",
    nextSteps: [
      "We read your enquiry and reply by email or WhatsApp.",
      "We share details, photos and availability for the homes you like.",
      "We arrange a viewing at a time that suits you.",
    ],
    formTitle: "Send an enquiry",
    formIntro: "Your name, email and a message are all we need to get started.",
    yogyaMessage: "Hi, I'm interested in a room in Yogyakarta. Please let me know when homes are available.",
  },

  legal: {
    houseRules: "House rules",
    privacy: "Privacy policy",
    terms: "Terms and conditions",
    pending: "This page is being finalised. Please contact us if you have any questions in the meantime.",
    email: "Email",
    whatsapp: "WhatsApp",
    australia: "Australia",
    indonesia: "Indonesia",
  },

  notFound: {
    title: "Page not found",
    text: "The page you are looking for may have moved.",
    browse: "Browse our homes",
  },

};

export type Dict = typeof en;
