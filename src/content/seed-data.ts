// Data awal semua lokasi. Ini sumber kebenaran untuk seed (npm run db:seed).
// Edit file ini lalu jalankan seed lagi: data properti di-update berdasarkan slug,
// tarif dan fasilitas diganti sesuai isi file. Foto TIDAK disentuh oleh seed (lihat media:import).
//
// Field yang belum diketahui sengaja dibiarkan kosong (null / []) dan ditandai TODO,
// supaya website tidak menampilkan janji yang belum dikonfirmasi pemilik.
//
// Dua bahasa: teks bahasa Inggris di field biasa, terjemahan Indonesia di field `id` (teks panjang per properti)
// dan di ID_PHRASES di bawah (label pendek yang berulang: fasilitas, tagihan, ketentuan bayar, add-on).
// Seed gagal bila ada teks Inggris yang belum punya terjemahan, supaya versi Indonesia tidak pernah setengah jadi.

type Country = "AU" | "ID";
type PropertyType = "SHARED_HOUSE" | "APARTMENT" | "HOUSE" | "KOS" | "OTHER";
type Status = "AVAILABLE" | "ON_ENQUIRY" | "FULL" | "COMING_SOON";
type RatePeriod = "WEEK" | "MONTH" | "SEMESTER" | "YEAR";

export type SeedArea = {
  slug: string;
  name: string;
  country: Country;
  city: string;
  postcode?: string;
  description?: string;
  id?: { name?: string; description?: string };
};

export type SeedProperty = {
  slug: string;
  areaSlug: string;
  name: string;
  addressLine: string;
  suburb: string;
  postcode?: string;
  type?: PropertyType;
  status?: Status;
  tenantGender?: "ANY" | "FEMALE" | "MALE";
  proximity?: string;
  summary?: string;
  description?: string;
  currency: "AUD" | "IDR";
  bedrooms?: number;
  roomsAvailable?: number;
  inclusions?: string[];
  paymentTerms?: string[];
  isFeatured?: boolean;
  rates?: { amount: number; period: RatePeriod; label?: string; isAddon?: boolean }[];
  roomFacilities?: string[];
  sharedFacilities?: string[];
  /** Terjemahan Indonesia untuk teks panjang. Label pendek (fasilitas dll.) lewat ID_PHRASES. */
  id?: { name?: string; proximity?: string; summary?: string; description?: string };
};

// Urutan array = urutan tampil di website.
export const AREAS: SeedArea[] = [
  // ---------- Australia ----------
  { slug: "melbourne-cbd", name: "Melbourne CBD", country: "AU", city: "Melbourne", postcode: "3000" },
  { slug: "west-melbourne", name: "West Melbourne", country: "AU", city: "Melbourne", postcode: "3003" },
  { slug: "docklands", name: "Docklands", country: "AU", city: "Melbourne", postcode: "3008" },
  { slug: "carlton", name: "Carlton", country: "AU", city: "Melbourne", postcode: "3053" },
  { slug: "clayton", name: "Clayton", country: "AU", city: "Melbourne", postcode: "3168" },
  { slug: "springvale", name: "Springvale", country: "AU", city: "Melbourne", postcode: "3171" },
  // ---------- Indonesia ----------
  {
    slug: "semarang-gunung-pati",
    name: "Gunung Pati (UNNES)",
    country: "ID",
    city: "Semarang",
    description: "Close to Universitas Negeri Semarang (UNNES) main campus.",
    id: { description: "Dekat kampus utama Universitas Negeri Semarang (UNNES)." },
  },
  // Belum ada properti. Kolom disiapkan dulu, tampil "Coming soon".
  { slug: "yogyakarta", name: "Yogyakarta", country: "ID", city: "Yogyakarta" },
];

// Semua properti Melbourne: air, listrik, gas, dan internet tanpa batas termasuk dalam sewa (konfirmasi pemilik 2026-10-23).
const MELBOURNE_INCLUSIONS = ["Water", "Electricity", "Gas", "Unlimited internet"];

// Helper untuk properti Melbourne. Isi dari bahan pemilik (bahan-properti/<area>/<alamat>/Deskripsi.txt).
// Ketersediaan belum dikonfirmasi, jadi status tetap ON_ENQUIRY. Yang tidak jelas di deskripsi dibiarkan kosong.
function melbourne(
  areaSlug: string,
  addressLine: string,
  suburb: string,
  postcode: string,
  details: Partial<SeedProperty> = {},
): SeedProperty {
  const slug = `${addressLine}-${suburb}`
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return {
    slug,
    areaSlug,
    name: addressLine,
    addressLine,
    suburb,
    postcode,
    status: "ON_ENQUIRY",
    currency: "AUD",
    inclusions: MELBOURNE_INCLUSIONS,
    ...details,
  };
}

const MIN_STAY = "Minimum stay 2 months";
const BOND_500_REFUNDABLE = "Bond $500, refundable on move-out";

export const PROPERTIES: SeedProperty[] = [
  // Melbourne CBD 3000
  melbourne("melbourne-cbd", "8 Sutherland St", "Melbourne", "3000", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "3 min walk to Melbourne Central Station",
    summary: "Shared rooms for 2 to 3 people in a two-bedroom, two-bathroom CBD apartment, all bills included.",
    description:
      "A roomshare in the middle of the Melbourne CBD, inside the free tram zone. Melbourne Central Station is a " +
      "3-minute walk, Queen Victoria Market and Flagstaff Station are 5 minutes away, and RMIT and the University " +
      "of Melbourne are about 10 minutes on foot. The apartment has 2 bedrooms and 2 bathrooms, with 2 to 3 people " +
      "per room, suited to students and working holiday makers.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 190, period: "WEEK" }],
    sharedFacilities: ["Washing machine and dryer", "Lounge and seating area in the building", "Gym", "Swimming pool"],
    id: {
      proximity: "3 menit jalan kaki ke Stasiun Melbourne Central",
      summary:
        "Kamar berbagi untuk 2 sampai 3 orang di apartemen CBD dengan dua kamar tidur dan dua kamar mandi, semua tagihan sudah termasuk.",
      description:
        "Kamar berbagi di tengah Melbourne CBD, di dalam zona trem gratis. Stasiun Melbourne Central hanya 3 menit " +
        "jalan kaki, Queen Victoria Market dan Stasiun Flagstaff 5 menit, serta RMIT dan University of Melbourne " +
        "sekitar 10 menit jalan kaki. Apartemen ini punya 2 kamar tidur dan 2 kamar mandi, dengan 2 sampai 3 orang " +
        "per kamar, cocok untuk pelajar dan pemegang visa working holiday.",
    },
  }),
  melbourne("melbourne-cbd", "33 Mackenzie St", "Melbourne", "3000", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "Short walk to RMIT and the University of Melbourne",
    summary: "Shared bedrooms in a two-bedroom CBD apartment with gym and pool, all bills included.",
    description:
      "A roomshare in the CBD, a short walk to RMIT, the University of Melbourne, Queen Victoria Market, Carlton " +
      "Gardens, Melbourne Museum, IMAX, QV shopping and plenty of cafes, restaurants and bars. Free tram stops are " +
      "just metres away. The apartment has 2 bedrooms and 1 bathroom; each bedroom is shared with 1 or 2 others, " +
      "students or working holiday makers.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 180, period: "WEEK" }],
    sharedFacilities: [
      "Gym",
      "Swimming pool",
      "Washing machine and dryer",
      "European appliances: built-in cooktop, oven, dishwasher and rangehood",
    ],
    id: {
      proximity: "Dekat jalan kaki ke RMIT dan University of Melbourne",
      summary:
        "Kamar tidur berbagi di apartemen CBD dengan dua kamar tidur, gym, dan kolam renang, semua tagihan sudah termasuk.",
      description:
        "Kamar berbagi di CBD, cukup jalan kaki ke RMIT, University of Melbourne, Queen Victoria Market, Carlton " +
        "Gardens, Melbourne Museum, IMAX, pusat belanja QV, serta banyak kafe, restoran, dan bar. Halte trem gratis " +
        "hanya beberapa meter dari gedung. Apartemen ini punya 2 kamar tidur dan 1 kamar mandi; setiap kamar dihuni " +
        "bersama 1 atau 2 orang lain, pelajar atau pemegang visa working holiday.",
    },
  }),
  melbourne("melbourne-cbd", "668 Bourke St", "Melbourne", "3000", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "Walking distance to Southern Cross Station",
    summary: "Shared bedrooms in a two-bedroom CBD apartment near Southern Cross, all bills included.",
    description:
      "Walking distance to Southern Cross Station, Marvel Stadium, Crown Casino, DFO, the Yarra River and a wide " +
      "choice of restaurants and cafes. Free trams at the doorstep give quick access to the rest of the city. The " +
      "apartment has 2 bedrooms and 1 bathroom; each bedroom is shared with 1 or 2 others.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 180, period: "WEEK" }],
    sharedFacilities: ["Gym", "Swimming pool", "Washing machine and dryer", "Lounge and seating area in the building"],
    id: {
      proximity: "Bisa jalan kaki ke Stasiun Southern Cross",
      summary: "Kamar tidur berbagi di apartemen CBD dengan dua kamar tidur dekat Southern Cross, semua tagihan sudah termasuk.",
      description:
        "Bisa jalan kaki ke Stasiun Southern Cross, Marvel Stadium, Crown Casino, DFO, Sungai Yarra, dan banyak " +
        "pilihan restoran serta kafe. Trem gratis tepat di depan gedung memudahkan Anda ke seluruh penjuru kota. " +
        "Apartemen ini punya 2 kamar tidur dan 1 kamar mandi; setiap kamar dihuni bersama 1 atau 2 orang lain.",
    },
  }),
  melbourne("melbourne-cbd", "228 A'Beckett St", "Melbourne", "3000", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "3 min to Flagstaff Station",
    summary: "Shared rooms for 2 to 3 people in a two-bedroom, two-bathroom CBD apartment, all bills included.",
    description:
      "A roomshare right in the middle of the CBD, in the free tram zone. Flagstaff Station is 3 minutes away, " +
      "Queen Victoria Market and Melbourne Central 5 minutes, and RMIT and the University of Melbourne about " +
      "10 minutes on foot. The apartment has 2 bedrooms and 2 bathrooms, with 2 to 3 people per room.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 190, period: "WEEK" }],
    sharedFacilities: [
      "Washing machine and dryer",
      "Lounge and seating area",
      "Gym, pool and sauna on level 5",
    ],
    id: {
      proximity: "3 menit ke Stasiun Flagstaff",
      summary:
        "Kamar berbagi untuk 2 sampai 3 orang di apartemen CBD dengan dua kamar tidur dan dua kamar mandi, semua tagihan sudah termasuk.",
      description:
        "Kamar berbagi tepat di tengah CBD, di zona trem gratis. Stasiun Flagstaff 3 menit, Queen Victoria Market " +
        "dan Melbourne Central 5 menit, serta RMIT dan University of Melbourne sekitar 10 menit jalan kaki. " +
        "Apartemen ini punya 2 kamar tidur dan 2 kamar mandi, dengan 2 sampai 3 orang per kamar.",
    },
  }),
  // Deskripsi pemilik minim: bond, minimum stay dan fasilitas belum disebut, jadi dikosongkan.
  melbourne("melbourne-cbd", "601 Little Lonsdale St", "Melbourne", "3000", {
    bedrooms: 3,
    type: "APARTMENT",
    proximity: "Minutes on foot to Southern Cross and Flagstaff stations",
    summary: "A three-bedroom, one-bathroom apartment in the heart of the CBD.",
    description:
      "Trams, train stations, cafes and restaurants are right on your doorstep. This apartment sits in the heart " +
      "of the CBD, minutes on foot from Southern Cross Station, Flagstaff Station and Queen Victoria Market. " +
      "It has 3 bedrooms and 1 bathroom.",
    rates: [{ amount: 220, period: "WEEK" }],
    id: {
      proximity: "Beberapa menit jalan kaki ke Stasiun Southern Cross dan Flagstaff",
      summary: "Apartemen tiga kamar tidur dan satu kamar mandi di jantung CBD.",
      description:
        "Trem, stasiun kereta, kafe, dan restoran ada tepat di depan pintu. Apartemen ini berada di jantung CBD, " +
        "beberapa menit jalan kaki dari Stasiun Southern Cross, Stasiun Flagstaff, dan Queen Victoria Market. " +
        "Apartemen ini punya 3 kamar tidur dan 1 kamar mandi.",
    },
  }),
  melbourne("melbourne-cbd", "199 William St", "Melbourne", "3000", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "Minutes from Southern Cross and Flagstaff stations",
    summary: "Twin-share rooms in a two-bedroom, two-bathroom apartment in the legal precinct, all bills included.",
    description:
      "Located in the heart of the legal precinct, minutes from Southern Cross and Flagstaff stations and close " +
      "to QV, Bourke Street Mall, Melbourne Central, Chinatown and convenience stores. The apartment has " +
      "2 bedrooms and 2 bathrooms, with 2 people per room.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 240, period: "WEEK" }],
    sharedFacilities: ["Washing machine and dryer", "Lounge and seating area", "Gym", "Swimming pool"],
    id: {
      proximity: "Beberapa menit dari Stasiun Southern Cross dan Flagstaff",
      summary:
        "Kamar berdua di apartemen dua kamar tidur dan dua kamar mandi di kawasan pengadilan (legal precinct), semua tagihan sudah termasuk.",
      description:
        "Terletak di jantung kawasan pengadilan (legal precinct), beberapa menit dari Stasiun Southern Cross dan " +
        "Flagstaff, serta dekat QV, Bourke Street Mall, Melbourne Central, Chinatown, dan minimarket. Apartemen ini " +
        "punya 2 kamar tidur dan 2 kamar mandi, dengan 2 orang per kamar.",
    },
  }),
  // West Melbourne 3003
  melbourne("west-melbourne", "162 Rosslyn St", "West Melbourne", "3003", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "About 15 min walk to Southern Cross Station",
    summary: "Twin-share rooms in a two-bedroom apartment on the edge of the CBD, all bills included.",
    description:
      "Modern comfort on the edge of the CBD. The cafes of Errol Street and Flagstaff Gardens are close by, public " +
      "transport is moments from the door, and Southern Cross Station, the City Circle Tram, Harbour Town and " +
      "South Wharf DFO are about 15 minutes' walk. The apartment has 2 bedrooms and 1 bathroom, with 2 people per room.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 190, period: "WEEK" }],
    sharedFacilities: ["Washing machine and dryer", "Lounge and seating area in the building"],
    id: {
      proximity: "Sekitar 15 menit jalan kaki ke Stasiun Southern Cross",
      summary: "Kamar berdua di apartemen dua kamar tidur di tepi CBD, semua tagihan sudah termasuk.",
      description:
        "Kenyamanan modern di tepi CBD. Kafe-kafe di Errol Street dan Flagstaff Gardens ada di dekatnya, " +
        "transportasi umum hanya beberapa langkah dari pintu, dan Stasiun Southern Cross, City Circle Tram, " +
        "Harbour Town, serta South Wharf DFO sekitar 15 menit jalan kaki. Apartemen ini punya 2 kamar tidur dan " +
        "1 kamar mandi, dengan 2 orang per kamar.",
    },
  }),
  // Docklands 3008
  melbourne("docklands", "673 La Trobe St", "Docklands", "3008", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "Free trams at the doorstep",
    summary: "Shared bedrooms in a two-bedroom Docklands apartment with gym and pool, all bills included.",
    description:
      "Next to Marvel Stadium, Southern Cross Station, the City Circle Tram, Harbour Town Shopping Centre and " +
      "South Wharf DFO, with plenty of shops, cafes, bars and restaurants around. Free trams at the doorstep. " +
      "The apartment has 2 bedrooms and 1 bathroom; each bedroom is shared with 1 or 2 others.",
    paymentTerms: [BOND_500_REFUNDABLE, MIN_STAY],
    rates: [{ amount: 190, period: "WEEK" }],
    sharedFacilities: ["Gym", "Swimming pool", "Washing machine and dryer", "Lounge and seating area"],
    id: {
      proximity: "Trem gratis tepat di depan gedung",
      summary:
        "Kamar tidur berbagi di apartemen Docklands dengan dua kamar tidur, gym, dan kolam renang, semua tagihan sudah termasuk.",
      description:
        "Bersebelahan dengan Marvel Stadium, Stasiun Southern Cross, City Circle Tram, pusat belanja Harbour Town, " +
        "dan South Wharf DFO, dikelilingi banyak toko, kafe, bar, dan restoran. Trem gratis tepat di depan gedung. " +
        "Apartemen ini punya 2 kamar tidur dan 1 kamar mandi; setiap kamar dihuni bersama 1 atau 2 orang lain.",
    },
  }),
  // Carlton 3053
  melbourne("carlton", "551 Swanston St", "Carlton", "3053", {
    bedrooms: 2,
    type: "APARTMENT",
    proximity: "Between RMIT and the University of Melbourne",
    summary: "A two-bedroom, two-bathroom apartment between RMIT and the University of Melbourne, all bills included.",
    description:
      "Minutes on foot to Queen Victoria Market, trams, Melbourne Central Station, restaurants and cafes, and " +
      "positioned between RMIT and the University of Melbourne. The apartment has 2 bedrooms and 2 bathrooms, " +
      "open plan dining and living, and a modern bathroom.",
    paymentTerms: ["Bond $500", MIN_STAY],
    rates: [{ amount: 190, period: "WEEK" }],
    sharedFacilities: [
      "Open plan dining and living",
      "Kitchen with stone benchtop and stainless steel appliances",
      "Induction cooktop, dishwasher and fridge",
      "Internal laundry with washer and dryer",
    ],
    id: {
      proximity: "Di antara RMIT dan University of Melbourne",
      summary:
        "Apartemen dua kamar tidur dan dua kamar mandi di antara RMIT dan University of Melbourne, semua tagihan sudah termasuk.",
      description:
        "Beberapa menit jalan kaki ke Queen Victoria Market, trem, Stasiun Melbourne Central, restoran, dan kafe, " +
        "serta terletak di antara RMIT dan University of Melbourne. Apartemen ini punya 2 kamar tidur dan " +
        "2 kamar mandi, ruang makan dan ruang keluarga terbuka, serta kamar mandi modern.",
    },
  }),
  // Clayton 3168
  melbourne("clayton", "Burton Ave", "Clayton", "3168", {
    bedrooms: 4,
    type: "SHARED_HOUSE",
    proximity: "Walking distance to Clayton Station and Monash University",
    summary: "Private rooms in a four-bedroom house near Monash University Clayton, bills included.",
    description:
      "Walking distance to Clayton Station, the Clayton Rd retail precinct, Monash Medical Centre and Monash " +
      "University Clayton campus, and a short drive to Chadstone, golf courses and the Monash Freeway. " +
      "The house has 4 private bedrooms and 1 bathroom.",
    paymentTerms: ["Bond $600", MIN_STAY],
    rates: [{ amount: 780, period: "MONTH" }],
    sharedFacilities: ["Free internet", "Car space", "Free washing machine"],
    id: {
      proximity: "Bisa jalan kaki ke Stasiun Clayton dan Monash University",
      summary: "Kamar pribadi di rumah empat kamar tidur dekat Monash University Clayton, tagihan sudah termasuk.",
      description:
        "Bisa jalan kaki ke Stasiun Clayton, kawasan pertokoan Clayton Rd, Monash Medical Centre, dan kampus " +
        "Monash University Clayton, serta hanya sebentar berkendara ke Chadstone, lapangan golf, dan Monash Freeway. " +
        "Rumah ini punya 4 kamar tidur pribadi dan 1 kamar mandi.",
    },
  }),
  melbourne("clayton", "Kanooka Grove", "Clayton", "3168", {
    bedrooms: 6,
    type: "SHARED_HOUSE",
    proximity: "Walking distance to Clayton Station and Monash University",
    summary: "Private furnished rooms in a six-bedroom house near Monash University Clayton, bills included.",
    description:
      "Walking distance to Clayton Station, the Clayton Rd shops, Monash Medical Centre and Monash University " +
      "Clayton campus, close to Chadstone and the Monash Freeway. The house has 6 private furnished bedrooms " +
      "and 1 bathroom.",
    paymentTerms: ["Bond $600", MIN_STAY],
    rates: [{ amount: 780, period: "MONTH" }],
    roomFacilities: ["Furnished bedroom"],
    sharedFacilities: ["Free internet", "Car space", "Free washing machine and dryer"],
    id: {
      proximity: "Bisa jalan kaki ke Stasiun Clayton dan Monash University",
      summary: "Kamar pribadi berperabot di rumah enam kamar tidur dekat Monash University Clayton, tagihan sudah termasuk.",
      description:
        "Bisa jalan kaki ke Stasiun Clayton, pertokoan Clayton Rd, Monash Medical Centre, dan kampus Monash " +
        "University Clayton, serta dekat Chadstone dan Monash Freeway. Rumah ini punya 6 kamar tidur pribadi " +
        "berperabot dan 1 kamar mandi.",
    },
  }),
  melbourne("clayton", "Marshall Ave", "Clayton", "3168", {
    bedrooms: 5,
    type: "SHARED_HOUSE",
    proximity: "Walking distance to Monash University",
    summary: "Private rooms in a five-bedroom house within walking distance of Monash University, bills included.",
    description:
      "Walking distance to Monash University, close to the Clayton shopping precinct and station, Monash Medical " +
      "Centre, Monash Children's Hospital, Chadstone and the Monash Freeway. The house has 5 private bedrooms " +
      "and 1 bathroom.",
    paymentTerms: ["Bond $600", MIN_STAY],
    rates: [{ amount: 695, period: "MONTH" }],
    sharedFacilities: ["Free internet", "Car space", "Free washing machine"],
    id: {
      proximity: "Bisa jalan kaki ke Monash University",
      summary: "Kamar pribadi di rumah lima kamar tidur, cukup jalan kaki ke Monash University, tagihan sudah termasuk.",
      description:
        "Bisa jalan kaki ke Monash University, dekat kawasan belanja dan stasiun Clayton, Monash Medical Centre, " +
        "Monash Children's Hospital, Chadstone, dan Monash Freeway. Rumah ini punya 5 kamar tidur pribadi dan " +
        "1 kamar mandi.",
    },
  }),
  melbourne("clayton", "Stockdale Ave", "Clayton", "3168", {
    bedrooms: 5,
    type: "SHARED_HOUSE",
    proximity: "7 min walk to Monash University",
    summary: "Private rooms in a five-bedroom student house, 7 minutes' walk to Monash University, bills included.",
    description:
      "A clean, tidy home made for student living, 7 minutes' walk to Monash University and to the nearest shops. " +
      "The house has 5 private bedrooms, 2 bathrooms and 3 toilets, and a functional kitchen with gas cooking.",
    paymentTerms: ["Bond $600", MIN_STAY],
    rates: [{ amount: 823, period: "MONTH" }],
    sharedFacilities: ["Free internet", "Car space", "Free washing machine", "Kitchen with gas cooking"],
    id: {
      proximity: "7 menit jalan kaki ke Monash University",
      summary: "Kamar pribadi di rumah pelajar lima kamar tidur, 7 menit jalan kaki ke Monash University, tagihan sudah termasuk.",
      description:
        "Rumah yang bersih dan rapi untuk tinggal pelajar, 7 menit jalan kaki ke Monash University dan ke toko " +
        "terdekat. Rumah ini punya 5 kamar tidur pribadi, 2 kamar mandi, dan 3 toilet, serta dapur yang lengkap " +
        "dengan kompor gas.",
    },
  }),
  // Springvale 3171
  melbourne("springvale", "Royal Ave", "Springvale", "3171", {
    bedrooms: 9,
    type: "SHARED_HOUSE",
    proximity: "7 min to Springvale Station",
    summary: "Private rooms in a nine-bedroom house near Springvale Station and shopping centre.",
    description:
      "Private rooms a few steps from Springvale Station (7 minutes) and Springvale Shopping Centre (5 minutes). " +
      "Good size bedrooms with wardrobes, a large separate lounge and a big gas kitchen with a meals area. " +
      "The house has 9 bedrooms and 3 bathrooms.",
    paymentTerms: ["Bond $600, refundable on move-out", MIN_STAY],
    rates: [{ amount: 953, period: "MONTH" }],
    roomFacilities: ["Wardrobe"],
    sharedFacilities: ["Large separate lounge", "Gas kitchen with meals area", "Free washing machine and dryer", "Carpark"],
    id: {
      proximity: "7 menit ke Stasiun Springvale",
      summary: "Kamar pribadi di rumah sembilan kamar tidur dekat Stasiun Springvale dan pusat belanjanya.",
      description:
        "Kamar pribadi hanya beberapa langkah dari Stasiun Springvale (7 menit) dan Springvale Shopping Centre " +
        "(5 menit). Kamar tidur berukuran lega dengan lemari pakaian, ruang keluarga terpisah yang luas, dan dapur " +
        "gas besar dengan area makan. Rumah ini punya 9 kamar tidur dan 3 kamar mandi.",
    },
  }),
  // Deskripsi pemilik minim: tipe, bond, minimum stay dan fasilitas belum disebut, jadi dikosongkan.
  melbourne("springvale", "Garnsworthy St", "Springvale", "3171", {
    bedrooms: 7,
    proximity: "Short commute to Monash University Clayton",
    description:
      "Minutes from Springvale Shopping Centre, the train station, local schools (including Springvale Rise " +
      "Primary) and parklands, with easy access to major roads and a short commute to Monash University Clayton " +
      "campus. The property has 7 rooms and 2 bathrooms.",
    rates: [{ amount: 230, period: "WEEK" }],
    id: {
      proximity: "Perjalanan singkat ke Monash University Clayton",
      description:
        "Beberapa menit dari Springvale Shopping Centre, stasiun kereta, sekolah setempat (termasuk Springvale " +
        "Rise Primary), dan taman, dengan akses mudah ke jalan utama serta perjalanan singkat ke kampus Monash " +
        "University Clayton. Properti ini punya 7 kamar dan 2 kamar mandi.",
    },
  }),

  // ---------- Semarang: Kos Putri INN OASIS ----------
  {
    slug: "kos-putri-inn-oasis-gunung-pati",
    areaSlug: "semarang-gunung-pati",
    name: "Inn Oasis Exclusive Kost (Female)",
    addressLine: "Gunung Pati", // TODO(pemilik): alamat jalan lengkap
    suburb: "Semarang",
    type: "KOS",
    status: "AVAILABLE",
    tenantGender: "FEMALE",
    proximity: "5 min by motorbike to UNNES main campus",
    summary:
      "Newly built female-only rooms with ensuite bathroom and air conditioning, a short ride from UNNES.",
    description:
      "Inn Oasis Exclusive Kost is a newly built, female-only residence in Gunung Pati, Semarang. " +
      "Every room has its own bathroom, air conditioning and a premium spring bed. Residents share two kitchens, " +
      "a lounge and coworking area, and a covered, gated motorbike garage, with a caretaker on site to help. " +
      "Water, Wi-Fi and rubbish collection are included; electricity runs on a prepaid token meter. " +
      "Viewings are free and can be arranged through our WhatsApp.",
    currency: "IDR",
    roomsAvailable: 26,
    inclusions: ["Water", "Wi-Fi", "Rubbish collection"],
    paymentTerms: ["Booking deposit Rp 2.000.000", "Balance paid on move-in", "Free viewing, book via WhatsApp"],
    isFeatured: true,
    rates: [
      { amount: 14_400_000, period: "YEAR" },
      { amount: 8_000_000, period: "SEMESTER" },
      { amount: 1_000_000, period: "YEAR", label: "In-room Smart TV", isAddon: true },
      { amount: 1_000_000, period: "YEAR", label: "In-room water heater", isAddon: true },
    ],
    roomFacilities: [
      "Premium spring bed, 120 x 200 cm",
      "Custom wardrobe",
      "Study desk and chair",
      "Pillow, sheets and blanket",
      "Air conditioning",
      "Ensuite bathroom with sitting toilet",
      "Shoe rack and clothes hangers",
      "Thoughtfully designed interior",
    ],
    sharedFacilities: [
      "Smart TV",
      "Water heater",
      "24-hour CCTV",
      "Fast Wi-Fi",
      "Washing machine and drying area",
      "Lounge and coworking space",
      "Covered, gated motorbike garage",
      "No curfew, residents get a gate key",
      "Two kitchens (ground and upper floor)",
      "Refrigerator",
      "Cooking equipment",
      "Free drinking water, tea and sugar",
      "On-site caretaker",
    ],
    id: {
      name: "Inn Oasis Exclusive Kost (Putri)",
      proximity: "5 menit naik motor ke kampus utama UNNES",
      summary: "Kamar khusus putri yang baru dibangun, dengan kamar mandi dalam dan AC, dekat dari UNNES.",
      description:
        "Inn Oasis Exclusive Kost adalah hunian khusus putri yang baru dibangun di Gunung Pati, Semarang. " +
        "Setiap kamar punya kamar mandi sendiri, AC, dan spring bed premium. Penghuni berbagi dua dapur, ruang " +
        "santai dan area coworking, serta garasi motor beratap dan berpagar, dengan penjaga kos di lokasi yang " +
        "siap membantu. Air, Wi-Fi, dan pengangkutan sampah sudah termasuk; listrik memakai meteran token " +
        "prabayar. Survei gratis dan bisa dijadwalkan lewat WhatsApp kami.",
    },
  },
];

/**
 * Terjemahan Indonesia untuk label pendek yang dipakai di atas (fasilitas, yang termasuk sewa, ketentuan bayar,
 * add-on). Kunci = teks bahasa Inggris persis. Menambah label baru di atas = tambahkan juga di sini.
 */
export const ID_PHRASES: Record<string, string> = {
  // Termasuk dalam sewa
  Water: "Air",
  Electricity: "Listrik",
  Gas: "Gas",
  "Unlimited internet": "Internet tanpa batas",
  "Wi-Fi": "Wi-Fi",
  "Rubbish collection": "Pengangkutan sampah",

  // Ketentuan bayar
  [BOND_500_REFUNDABLE]: "Uang jaminan (bond) $500, dikembalikan saat pindah keluar",
  [MIN_STAY]: "Minimal sewa 2 bulan",
  "Bond $500": "Uang jaminan (bond) $500",
  "Bond $600": "Uang jaminan (bond) $600",
  "Bond $600, refundable on move-out": "Uang jaminan (bond) $600, dikembalikan saat pindah keluar",
  "Booking deposit Rp 2.000.000": "Uang muka booking Rp 2.000.000",
  "Balance paid on move-in": "Pelunasan saat mulai menempati kamar",
  "Free viewing, book via WhatsApp": "Survei gratis, jadwalkan lewat WhatsApp",

  // Fasilitas Melbourne
  "Washing machine and dryer": "Mesin cuci dan pengering",
  "Lounge and seating area in the building": "Lounge dan area duduk di gedung",
  "Lounge and seating area": "Lounge dan area duduk",
  Gym: "Gym",
  "Swimming pool": "Kolam renang",
  "European appliances: built-in cooktop, oven, dishwasher and rangehood":
    "Peralatan dapur Eropa: kompor tanam, oven, mesin cuci piring, dan penghisap asap",
  "Gym, pool and sauna on level 5": "Gym, kolam renang, dan sauna di lantai 5",
  "Open plan dining and living": "Ruang makan dan ruang keluarga terbuka",
  "Kitchen with stone benchtop and stainless steel appliances": "Dapur dengan meja batu dan peralatan stainless steel",
  "Induction cooktop, dishwasher and fridge": "Kompor induksi, mesin cuci piring, dan kulkas",
  "Internal laundry with washer and dryer": "Ruang cuci di dalam unit dengan mesin cuci dan pengering",
  "Free internet": "Internet gratis",
  "Car space": "Tempat parkir mobil",
  "Free washing machine": "Mesin cuci gratis",
  "Furnished bedroom": "Kamar tidur berperabot",
  "Free washing machine and dryer": "Mesin cuci dan pengering gratis",
  "Kitchen with gas cooking": "Dapur dengan kompor gas",
  Wardrobe: "Lemari pakaian",
  "Large separate lounge": "Ruang keluarga terpisah yang luas",
  "Gas kitchen with meals area": "Dapur gas dengan area makan",
  Carpark: "Tempat parkir",

  // Fasilitas kos Semarang
  "Premium spring bed, 120 x 200 cm": "Spring bed premium, 120 x 200 cm",
  "Custom wardrobe": "Lemari pakaian custom",
  "Study desk and chair": "Meja dan kursi belajar",
  "Pillow, sheets and blanket": "Bantal, seprai, dan selimut",
  "Air conditioning": "AC",
  "Ensuite bathroom with sitting toilet": "Kamar mandi dalam dengan kloset duduk",
  "Shoe rack and clothes hangers": "Rak sepatu dan gantungan baju",
  "Thoughtfully designed interior": "Interior yang ditata apik",
  "Smart TV": "Smart TV",
  "Water heater": "Pemanas air",
  "24-hour CCTV": "CCTV 24 jam",
  "Fast Wi-Fi": "Wi-Fi cepat",
  "Washing machine and drying area": "Mesin cuci dan area jemur",
  "Lounge and coworking space": "Ruang santai dan area coworking",
  "Covered, gated motorbike garage": "Garasi motor beratap dan berpagar",
  "No curfew, residents get a gate key": "Tanpa jam malam, penghuni mendapat kunci gerbang",
  "Two kitchens (ground and upper floor)": "Dua dapur (lantai bawah dan atas)",
  Refrigerator: "Kulkas",
  "Cooking equipment": "Peralatan masak",
  "Free drinking water, tea and sugar": "Air minum, teh, dan gula gratis",
  "On-site caretaker": "Penjaga kos di lokasi",

  // Add-on tarif
  "In-room Smart TV": "Smart TV di kamar",
  "In-room water heater": "Pemanas air di kamar",
};
