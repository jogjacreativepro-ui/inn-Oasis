// Kamus bahasa Indonesia. Strukturnya wajib sama dengan en.ts (dicek typecheck lewat tipe `Dict`).
// Nama tempat, kampus, dan brand tidak diterjemahkan.
import { site } from "@/lib/site";
import type { Dict } from "./en";

const NUMBER_WORDS = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas", "dua belas"];
const homes = (n: number) => `${n} hunian`;

export const id: Dict = {
  meta: {
    description:
      "Kamar yang nyaman, terjangkau, dan lengkap untuk pelajar, traveller, dan pekerja di Melbourne (Australia) dan Indonesia.",
    ogLocale: "id_ID",
  },

  nav: { home: "Beranda", homes: "Hunian Kami", about: "Tentang Kami", contact: "Kontak", enquireNow: "Tanya sekarang" },

  wa: {
    ask: "Halo Inn Oasis, saya ingin bertanya tentang kamar.",
    enquire: "Halo Inn Oasis, saya ingin menanyakan ketersediaan kamar.",
    lookingFor: "Halo Inn Oasis, saya sedang mencari kamar. Bisa dibantu?",
    property: (name, suburb) => `Halo Inn Oasis, saya tertarik dengan ${name}, ${suburb}. Boleh minta info lebih lanjut?`,
  },

  common: {
    chatWhatsApp: "Chat lewat WhatsApp",
    sendEnquiry: "Kirim pertanyaan",
    registerInterest: "Daftarkan minat Anda",
    comingSoon: "Segera hadir",
    skipToContent: "Langsung ke konten",
  },

  labels: {
    period: { WEEK: "minggu", MONTH: "bulan", SEMESTER: "semester", YEAR: "tahun" },
    perPeriod: { WEEK: "Per minggu", MONTH: "Per bulan", SEMESTER: "Per semester", YEAR: "Per tahun" },
    status: {
      AVAILABLE: "Kamar tersedia",
      ON_ENQUIRY: "Ketersediaan: hubungi kami",
      FULL: "Sedang penuh",
      COMING_SOON: "Segera hadir",
    },
    roomsAvailable: (n) => `${n} kamar tersedia`,
    type: {
      SHARED_HOUSE: "Rumah bersama",
      APARTMENT: "Apartemen",
      HOUSE: "Rumah utuh",
      KOS: "Kos",
      OTHER: "Akomodasi",
    },
    gender: { ANY: null, FEMALE: "Khusus putri", MALE: "Khusus putra" },
    bedrooms: (n) => `${n} kamar tidur`,
    homes,
    numberWord: (n) => NUMBER_WORDS[n] ?? String(n),
    from: (price, period) => `Mulai ${price} / ${period}`,
    rentOnEnquiry: "Harga sewa: hubungi kami",
  },

  home: {
    welcome: "Selamat datang di Inn Oasis Accommodation",
    hero: { line1: "Rumah Nyaman di Tengah Kota,", before: "Lintas", after: "Negara" },
    heroAlt: "Panorama kota Melbourne dari kolam renang atap di 673 La Trobe St, Docklands",
    aboutLabel: "Tentang Inn Oasis",
    statement:
      "Hadir di Melbourne (Australia) dan Indonesia, kami memadukan hunian ramah kantong dengan pelayanan lokal yang tepercaya.",
    howAria: "Cara kerja Inn Oasis",
    steps: [
      {
        title: "Pilih area Anda",
        text: "Telusuri per negara, lalu per area, dari Melbourne CBD hingga Gunung Pati di Semarang.",
        cta: "Lihat area",
      },
      {
        title: "Lihat isinya dulu",
        text: "Setiap hunian menampilkan foto dengan urutan yang sama: tampak depan, ruang tamu, dapur, kamar tidur, kamar mandi, ruang cuci, dan fasilitas.",
        cta: "Lihat contoh hunian",
      },
      {
        title: "Tanya dalam satu langkah",
        text: "Kirim pertanyaan atau chat admin kami lewat WhatsApp. Kami mengonfirmasi setiap jadwal survei langsung dengan Anda.",
        cta: "Chat lewat WhatsApp",
      },
    ],
    areasTitle: "Jelajahi per area",
    areaSummary: (total, areaCount, comingSoon) =>
      `${homes(total)} di ${NUMBER_WORDS[areaCount] ?? areaCount} area` +
      (comingSoon.length ? `, dan ${comingSoon.join(" dan ")} segera hadir` : "") +
      ".",
    featuredTitle: "Hunian pilihan",
    featuredText: "Kamar dan hunian di Melbourne dan Semarang, dengan Yogyakarta segera hadir.",
    viewAll: (n) => `Lihat semua ${n}`,
    chatTitle: "Semua hunian, cukup satu chat",
    chatHighlight: "Satu nomor WhatsApp",
    chatRest:
      " untuk semua hunian Inn Oasis, di Melbourne maupun Semarang. Kirim pesan ke admin kami dengan hunian yang Anda minati, dan kami mengonfirmasi setiap jadwal survei langsung dengan Anda.",
  },

  phone: {
    aria: "Situs Inn Oasis di ponsel: pencarian, area, dan hunian pilihan",
    welcome: "Selamat datang di Inn Oasis",
    headline: "Rumah nyaman di tengah kota",
    search: "Mau tinggal di mana?",
    featured: "Hunian pilihan",
    viewAll: "Lihat semua",
  },

  cta: {
    titleBefore: "Temukan tempat untuk",
    titleAccent: "tinggal",
    text: "Beri tahu kami area yang Anda sukai dan tanggal pindah Anda. Kami membalas lewat WhatsApp atau email dan mengonfirmasi setiap survei langsung dengan Anda.",
  },

  footer: {
    description: "Kamar dan hunian untuk pelajar, traveller, dan pekerja di Melbourne dan Semarang, dengan Yogyakarta segera hadir.",
    navAria: "Footer",
    navigation: "Navigasi",
    contact: "Kontak",
    houseRules: "Tata tertib",
    privacy: "Privasi",
    terms: "Syarat & ketentuan",
  },

  homes: {
    metaTitle: "Hunian Kami",
    metaDescription: "Kamar dan hunian sewa di Melbourne CBD, Carlton, Docklands, Clayton, Springvale, Semarang, dan Yogyakarta.",
    label: "Hunian kami",
    title: "Temukan tempat tinggal Anda",
    intro: "Kamar dan hunian di Melbourne dan Semarang, dengan Yogyakarta segera hadir.",
    comingSoonText: (name) =>
      `Kami sedang menyiapkan hunian di ${name}. Daftarkan minat Anda dan kami akan mengabari saat kamar tersedia.`,
  },

  property: {
    notFound: "Hunian tidak ditemukan",
    metaFallback: (name, suburb) => `${name}, ${suburb}. Kamar dari ${site.name}.`,
    breadcrumbAria: "Lokasi halaman",
    or: "atau",
    aboutTitle: "Tentang hunian ini",
    descriptionFallback:
      "Detail lengkap hunian ini sedang disiapkan. Kirim pertanyaan dan kami akan membagikan foto, harga sewa, dan ketersediaannya.",
    featuresTitle: "Fakta & fasilitas",
    inYourRoom: "Di kamar Anda",
    sharedFacilities: "Fasilitas bersama",
    rentTitle: "Harga sewa & yang termasuk",
    rentOnEnquiryLong: "Harga sewa dan ketersediaan: hubungi kami.",
    addons: "Tambahan opsional",
    included: "Sudah termasuk dalam sewa",
    electricity: "Listrik",
    payment: "Pembayaran",
    locationTitle: "Lokasi",
    openInMaps: "Buka di Google Maps",
    asideAria: "Foto dan kontak",
    teamTitle: "Bicara dengan tim kami",
    admin: "Admin Inn Oasis",
    bookFree: "Jadwalkan survei gratis",
    book: "Jadwalkan survei",
    otherTitle: "Jelajahi hunian",
    otherAccent: "lainnya",
    comingSoonLabel: (country) => `${country} · Segera hadir`,
    comingSoonText: "Kamar sedang disiapkan. Daftarkan minat Anda dan kami akan mengabari saat sudah tersedia.",
    steps: {
      bookText: "Kirim pesan ke admin kami lewat WhatsApp atau isi formulir, dan kami mengonfirmasi waktunya langsung dengan Anda.",
      payBond: "Bayar uang jaminan (bond)",
      payDeposit: "Bayar uang muka booking",
      moveIn: "Mulai menempati",
    },
  },

  about: {
    metaTitle: "Tentang kami",
    metaDescription: `${site.name}: kamar nyaman dan terjangkau di Melbourne dan Indonesia.`,
    label: "Tentang kami",
    title: "Nyaman dan bernilai, di Melbourne dan Indonesia",
    collageAria: "Beberapa hunian kami",
    collageAlt: (name) => `Salah satu hunian kami di ${name}`,
    storyLabel: "Cerita kami",
    stats: { homes: "hunian", areas: "area", countries: "negara" },
    journeyAria: "Perjalanan kami",
    missionLabel: "Misi kami",
    valuesLabel: "Nilai kami",
    valuesTitle: "Fondasi setiap hunian Inn Oasis",
    whereLabel: "Lokasi kami",
    whereTitle: "Dua negara, satu tim",
    areaCount: (n) => (n ? homes(n) : "segera hadir"),
    seeHomesIn: (country) => `Lihat hunian di ${country}`,
    howLabel: "Cara kerja",
    howTitle: "Dari melihat-lihat hingga pindah masuk",
    howText: "Tidak ada pemesanan atau pembayaran online. Tim kami mengonfirmasi setiap langkah langsung dengan Anda.",
    steps: [
      { title: "Temukan", text: "Telusuri hunian kami per kota dan area, atau cari berdasarkan jumlah kamar dan tipe." },
      { title: "Jelajahi", text: "Lihat tur foto, fasilitas, harga sewa, dan lokasi setiap hunian." },
      { title: "Tanyakan", text: "Kirim pertanyaan atau minta jadwal survei, lewat formulir atau WhatsApp." },
      { title: "Pindah masuk", text: "Kami mengonfirmasi detail dan jadwal survei bersama Anda, lalu menyambut Anda di rumah baru." },
    ],
    stepLabel: (n) => `Langkah 0${n}`,
  },

  contact: {
    metaTitle: "Kontak",
    metaDescription: `Ajukan pertanyaan atau minta jadwal survei dengan ${site.name}.`,
    label: "Kontak",
    title: "Mari temukan hunian Anda berikutnya",
    intro: "Kirim pesan atau minta jadwal survei. Tim kami mengonfirmasi setiap survei secara langsung.",
    talkDirect: "Hubungi kami langsung",
    whatsappAU: "WhatsApp, Australia",
    whatsappID: "WhatsApp, Indonesia",
    email: "Email",
    nextTitle: "Langkah selanjutnya",
    nextSteps: [
      "Kami membaca pertanyaan Anda dan membalas lewat email atau WhatsApp.",
      "Kami membagikan detail, foto, dan ketersediaan hunian yang Anda minati.",
      "Kami mengatur jadwal survei di waktu yang cocok untuk Anda.",
    ],
    formTitle: "Kirim pertanyaan",
    formIntro: "Cukup nama, email, dan pesan Anda untuk memulai.",
    yogyaMessage: "Halo, saya tertarik dengan kamar di Yogyakarta. Mohon kabari saya saat hunian sudah tersedia.",
  },

  legal: {
    houseRules: "Tata tertib hunian",
    privacy: "Kebijakan privasi",
    terms: "Syarat dan ketentuan",
    pending: "Halaman ini sedang disiapkan. Silakan hubungi kami bila ada pertanyaan.",
    email: "Email",
    whatsapp: "WhatsApp",
    australia: "Australia",
    indonesia: "Indonesia",
  },

  notFound: {
    title: "Halaman tidak ditemukan",
    text: "Halaman yang Anda cari mungkin sudah dipindahkan.",
    browse: "Lihat hunian kami",
  },

};
