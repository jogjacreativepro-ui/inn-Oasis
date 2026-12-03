// Teks komponen client (menu, pencarian, galeri, form, peta, langkah pindah, ulasan) dalam dua bahasa.
// Dipisah dari en.ts/id.ts supaya browser hanya mengunduh teks yang dipakai komponen interaktif.
import type { PhotoCategory } from "@/lib/photo-categories";

const en = {
  nav: { mainAria: "Main", menu: "Menu", close: "Close", language: "Language" },
  langNames: { en: "English", id: "Bahasa Indonesia" },

  search: {
    aria: "Find a home",
    location: "Location",
    rooms: "Rooms",
    type: "Type",
    anywhere: "Anywhere",
    allOf: (country: string) => `All of ${country}`,
    homes: (n: number) => `${n} ${n === 1 ? "home" : "homes"}`,
    soon: "Soon",
    anyRooms: "Any number of rooms",
    any: "Any",
    anyType: "Any type",
    submit: "Search homes",
    roomOptions: { "1-2": "1–2 bedrooms", "3-4": "3–4 bedrooms", "5+": "5 or more bedrooms" } as Record<string, string>,
  },

  photoCategory: {
    FRONT: "Front",
    LIVING: "Living room",
    KITCHEN: "Kitchen",
    BEDROOM: "Bedroom",
    BATHROOM: "Bathroom",
    LAUNDRY: "Laundry",
    FACILITY: "Facilities",
  } satisfies Record<PhotoCategory, string>,

  gallery: {
    openTour: (n: number) => `Open photo tour, ${n} photos`,
    comingSoon: "Photos of this home are coming soon",
    tour: "Take the photo",
    tourAccent: "tour",
    order: "Front to facilities, in order",
    copied: "Link copied",
    share: "Share this home",
    openPhoto: (n: number, category: string) => `Open photo ${n}: ${category}`,
    allPhotos: ["All", "photos"],
    dialog: "Photo tour",
    prev: "Previous photo",
    next: "Next photo",
    close: "Close",
  },

  enquiry: {
    successTitle: "Thanks, we've received your enquiry.",
    successText: "Our team will get back to you by email or WhatsApp, usually within one business day.",
    kindGroup: "What would you like to do?",
    ask: "Ask a question",
    book: "Book a viewing",
    fullName: "Full name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    phone: "WhatsApp or phone",
    countryCode: "Country code",
    moveIn: "Move-in date",
    property: "Home you're interested in (optional)",
    notSure: "Not sure yet",
    stay: "Length of stay (optional)",
    stayPlaceholder: "e.g. 6 months, 1 semester",
    message: "Message",
    messagePlaceholder: "How can we help?",
    consent: "I agree that Inn Oasis may use these details to reply to my enquiry.",
    sending: "Sending...",
    submit: "Send enquiry",
  },

  interest: {
    title: "Yogyakarta is coming soon",
    success: "Thank you. We will email you when rooms open in Yogyakarta.",
    label: "Leave your email and we will tell you when rooms open.",
    sending: "Sending...",
    submit: "Register interest",
  },

  map: {
    title: (label: string) => `Map of ${label}`,
    show: "Show map",
    note: "Loads Google Maps",
  },

  steps: {
    title: "Moving in,",
    titleAccent: "step by step.",
    prev: "Previous step",
    next: "Next step",
    stepOf: (i: number, n: number) => `Step ${i} of ${n}`,
    nextLabel: (title: string) => `Next: ${title.toLowerCase()}.`,
  },

  reviews: {
    title: "What our tenants say",
    text: "Students, travellers and workers who live in Inn Oasis homes.",
    prev: "Previous review",
    next: "Next review",
  },

  // Hasil saringan Our Homes (dihitung di browser)
  homes: {
    // Angka ditebalkan terpisah, ini teks setelahnya: "16 homes in Australia"
    countSuffix: (n: number, place: string | null | undefined) => `${n === 1 ? "home" : "homes"}${place ? ` in ${place}` : ""}`,
    clearFilters: "Clear filters",
    noResultsTitle: "No homes match these filters yet.",
    noResultsText: "Try another location or number of rooms, or tell us what you need and we'll check for you.",
    askWhatsApp: "Ask on WhatsApp",
  },

  // Validasi form (di browser) dan jawaban server pengirim email (public/api/enquiry.php)
  validation: {
    name: "Please enter your name",
    email: "Please enter a valid email",
    date: "Invalid date",
    message: "Please write a short message",
    consent: "Please tick this box so we can reply to you",
    checkFields: "Please check the highlighted fields.",
    tooMany: "Too many messages in a short time. Please try again later or WhatsApp us.",
    serverError: "Your message could not be sent. Please try again or WhatsApp us instead.",
    invalidEmail: "Please enter a valid email.",
  },
};

type ClientDict = typeof en;

const id: ClientDict = {
  nav: { mainAria: "Menu utama", menu: "Menu", close: "Tutup", language: "Bahasa" },
  langNames: { en: "English", id: "Bahasa Indonesia" },

  search: {
    aria: "Cari hunian",
    location: "Lokasi",
    rooms: "Kamar",
    type: "Tipe",
    anywhere: "Semua lokasi",
    allOf: (country) => `Seluruh ${country}`,
    homes: (n) => `${n} hunian`,
    soon: "Segera",
    anyRooms: "Berapa pun jumlah kamar",
    any: "Semua",
    anyType: "Semua tipe",
    submit: "Cari hunian",
    roomOptions: { "1-2": "1–2 kamar tidur", "3-4": "3–4 kamar tidur", "5+": "5 kamar tidur atau lebih" },
  },

  photoCategory: {
    FRONT: "Tampak depan",
    LIVING: "Ruang tamu",
    KITCHEN: "Dapur",
    BEDROOM: "Kamar tidur",
    BATHROOM: "Kamar mandi",
    LAUNDRY: "Ruang cuci",
    FACILITY: "Fasilitas",
  },

  gallery: {
    openTour: (n) => `Buka tur foto, ${n} foto`,
    comingSoon: "Foto hunian ini segera hadir",
    tour: "Lihat tur",
    tourAccent: "foto",
    order: "Dari tampak depan sampai fasilitas, berurutan",
    copied: "Tautan disalin",
    share: "Bagikan hunian ini",
    openPhoto: (n, category) => `Buka foto ${n}: ${category}`,
    allPhotos: ["Semua", "foto"],
    dialog: "Tur foto",
    prev: "Foto sebelumnya",
    next: "Foto berikutnya",
    close: "Tutup",
  },

  enquiry: {
    successTitle: "Terima kasih, pertanyaan Anda sudah kami terima.",
    successText: "Tim kami akan membalas lewat email atau WhatsApp, biasanya dalam satu hari kerja.",
    kindGroup: "Apa yang ingin Anda lakukan?",
    ask: "Ajukan pertanyaan",
    book: "Jadwalkan survei",
    fullName: "Nama lengkap",
    namePlaceholder: "Nama Anda",
    email: "Email",
    emailPlaceholder: "nama@contoh.com",
    phone: "WhatsApp atau telepon",
    countryCode: "Kode negara",
    moveIn: "Tanggal pindah masuk",
    property: "Hunian yang Anda minati (opsional)",
    notSure: "Belum tahu",
    stay: "Lama tinggal (opsional)",
    stayPlaceholder: "mis. 6 bulan, 1 semester",
    message: "Pesan",
    messagePlaceholder: "Ada yang bisa kami bantu?",
    consent: "Saya setuju Inn Oasis menggunakan data ini untuk membalas pertanyaan saya.",
    sending: "Mengirim...",
    submit: "Kirim pertanyaan",
  },

  interest: {
    title: "Yogyakarta segera hadir",
    success: "Terima kasih. Kami akan mengirim email saat kamar di Yogyakarta tersedia.",
    label: "Tinggalkan email Anda dan kami kabari saat kamar tersedia.",
    sending: "Mengirim...",
    submit: "Daftarkan minat",
  },

  map: {
    title: (label) => `Peta ${label}`,
    show: "Tampilkan peta",
    note: "Memuat Google Maps",
  },

  steps: {
    title: "Mulai tinggal,",
    titleAccent: "langkah demi langkah.",
    prev: "Langkah sebelumnya",
    next: "Langkah berikutnya",
    stepOf: (i, n) => `Langkah ${i} dari ${n}`,
    nextLabel: (title) => `Berikutnya: ${title.toLowerCase()}.`,
  },

  reviews: {
    title: "Kata penghuni kami",
    text: "Pelajar, traveller, dan pekerja yang tinggal di hunian Inn Oasis.",
    prev: "Ulasan sebelumnya",
    next: "Ulasan berikutnya",
  },

  homes: {
    countSuffix: (_n, place) => `hunian${place ? ` di ${place}` : ""}`,
    clearFilters: "Hapus filter",
    noResultsTitle: "Belum ada hunian yang cocok dengan filter ini.",
    noResultsText: "Coba lokasi atau jumlah kamar lain, atau ceritakan kebutuhan Anda dan kami bantu carikan.",
    askWhatsApp: "Tanya lewat WhatsApp",
  },

  validation: {
    name: "Mohon isi nama Anda",
    email: "Mohon isi email yang valid",
    date: "Tanggal tidak valid",
    message: "Mohon tulis pesan singkat",
    consent: "Mohon centang kotak ini agar kami bisa membalas Anda",
    checkFields: "Mohon periksa kolom yang ditandai.",
    tooMany: "Terlalu banyak pesan dalam waktu singkat. Coba lagi nanti atau hubungi kami lewat WhatsApp.",
    serverError: "Pesan Anda belum terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp.",
    invalidEmail: "Mohon isi email yang valid.",
  },
};

export const clientDictionaries = { en, id };
