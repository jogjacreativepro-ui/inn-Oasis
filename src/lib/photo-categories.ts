// Kategori foto galeri. URUTAN ARRAY = URUTAN TAMPIL (aturan bisnis 1): jangan diubah atau dibalik.
// 1 muka depan -> 2 living room -> 3 kitchen -> 4 kamar tidur -> 5 kamar mandi -> 6 mesin cuci -> 7 fasilitas
export const PHOTO_CATEGORIES = ["FRONT", "LIVING", "KITCHEN", "BEDROOM", "BATHROOM", "LAUNDRY", "FACILITY"] as const;
export type PhotoCategory = (typeof PHOTO_CATEGORIES)[number];
