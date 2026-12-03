// Konten halaman About dari pemilik: Our Story, Our Mission, Our Values.
// Bahasa Inggris dipakai apa adanya (ejaan diseragamkan ke bahasa Inggris Australia, misal "traveller");
// versi Indonesia adalah terjemahannya, tanpa menambah klaim baru.
import type { Lang } from "@/lib/i18n";

type AboutContent = {
  story: {
    heading: string;
    paragraphs: string[];
    milestones: { label: string; text: string; setback: boolean }[];
  };
  mission: string;
  values: { title: string; text: string }[];
};

const en: AboutContent = {
  story: {
    heading: "A home away from home, since 2014",
    paragraphs: [
      "Founded in 2014 by an Indonesian worker and traveller in Melbourne, Inn Oasis began with a simple vision: to create a welcoming, comfortable accommodation for students, travellers and workers.",
      "Through dedication and steady growth, Inn Oasis expanded rapidly to become the largest share accommodation provider in Melbourne by 2019. Like many in the hospitality industry, the business faced significant challenges during the COVID-19 pandemic, leading to the closure of several units.",
      "Resilient and forward-looking, Inn Oasis rebuilt its operations starting in 2022. Building on this strong foundation, the brand expanded into Indonesia in 2026, delivering high-quality, modern accommodation solutions across borders.",
    ],
    // Ringkasan cerita di atas untuk garis waktu. Tahun pandemi tidak disebut pemilik, jadi labelnya "COVID-19".
    milestones: [
      { label: "2014", text: "Founded in Melbourne by an Indonesian worker and traveller.", setback: false },
      { label: "2019", text: "Grew to become the largest share accommodation provider in Melbourne.", setback: false },
      { label: "COVID-19", text: "The pandemic hit hospitality hard and several units closed.", setback: true },
      { label: "2022", text: "Rebuilt our operations on a strong foundation.", setback: false },
      { label: "2026", text: "Expanded into Indonesia with modern accommodation.", setback: false },
    ],
  },
  mission:
    "To provide fully furnished, high-quality, and affordable accommodation for students, travellers and working professionals—creating effortless, peaceful homes away from home in Australia and Indonesia.",
  values: [
    {
      title: "Your Everyday Sanctuary",
      text: "Warm, peaceful spaces designed to give you a true sense of belonging and quiet comfort, wherever you are in the world.",
    },
    {
      title: "Effortless Comfort",
      text: "Modern amenities and thoughtful design details that make daily living smooth, functional, and hassle-free.",
    },
    {
      title: "Accessible Quality",
      text: "High-standard accommodation made affordable, offering clear, honest value without compromising on quality.",
    },
    {
      title: "Cross-Border Hospitality",
      text: "Built on a global perspective, bringing inclusive, welcoming living environments from Australia to Indonesia.",
    },
  ],
};

const id: AboutContent = {
  story: {
    heading: "Rumah kedua Anda, sejak 2014",
    paragraphs: [
      "Didirikan pada 2014 oleh seorang pekerja sekaligus traveller asal Indonesia di Melbourne, Inn Oasis berawal dari visi sederhana: menghadirkan akomodasi yang ramah dan nyaman bagi pelajar, traveller, dan pekerja.",
      "Berkat dedikasi dan pertumbuhan yang konsisten, Inn Oasis berkembang pesat hingga menjadi penyedia akomodasi berbagi (share accommodation) terbesar di Melbourne pada 2019. Seperti banyak pelaku industri perhotelan, bisnis ini menghadapi tantangan besar selama pandemi COVID-19 yang membuat sejumlah unit harus ditutup.",
      "Tangguh dan berpandangan jauh ke depan, Inn Oasis membangun kembali operasionalnya mulai 2022. Berbekal fondasi yang kuat itu, pada 2026 Inn Oasis melebarkan sayap ke Indonesia, menghadirkan akomodasi modern berkualitas tinggi lintas negara.",
    ],
    milestones: [
      { label: "2014", text: "Didirikan di Melbourne oleh seorang pekerja dan traveller asal Indonesia.", setback: false },
      { label: "2019", text: "Berkembang menjadi penyedia akomodasi berbagi terbesar di Melbourne.", setback: false },
      { label: "COVID-19", text: "Pandemi memukul industri perhotelan dan beberapa unit ditutup.", setback: true },
      { label: "2022", text: "Membangun kembali operasional di atas fondasi yang kuat.", setback: false },
      { label: "2026", text: "Melebarkan sayap ke Indonesia dengan akomodasi modern.", setback: false },
    ],
  },
  mission:
    "Menyediakan akomodasi berperabot lengkap, berkualitas tinggi, dan terjangkau bagi pelajar, traveller, dan profesional, sehingga tercipta rumah kedua yang praktis dan tenang di Australia dan Indonesia.",
  values: [
    {
      title: "Tempat Bernaung Sehari-hari",
      text: "Ruang yang hangat dan tenang, dirancang untuk memberi Anda rasa memiliki dan kenyamanan sejati, di mana pun Anda berada.",
    },
    {
      title: "Nyaman Tanpa Repot",
      text: "Fasilitas modern dan detail desain yang cermat membuat keseharian lancar, fungsional, dan bebas repot.",
    },
    {
      title: "Kualitas yang Terjangkau",
      text: "Akomodasi berstandar tinggi dengan harga terjangkau, menawarkan nilai yang jelas dan jujur tanpa mengorbankan kualitas.",
    },
    {
      title: "Keramahan Lintas Negara",
      text: "Berangkat dari wawasan global, menghadirkan lingkungan tinggal yang inklusif dan ramah dari Australia hingga Indonesia.",
    },
  ],
};

export const aboutContent: Record<Lang, AboutContent> = { en, id };
