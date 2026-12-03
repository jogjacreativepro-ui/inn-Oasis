// Ulasan penyewa untuk bagian "What our tenants say" di Home.
// HANYA ulasan asli yang dipakai dengan izin penyewa. Selama daftar ini kosong, bagian itu tidak tampil sama sekali.
export type TenantReview = {
  quote: string;
  name: string;
  /** Misal "Student, 33 Mackenzie St" */
  role: string;
  /** Foto di kiri kutipan (path /media/... atau /images/...) */
  photo: string;
  photoAlt: string;
};

export const reviews: TenantReview[] = [];
