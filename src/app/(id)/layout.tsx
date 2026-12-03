// Root layout bahasa Indonesia (alamat /id/...). Isi halaman ada di src/views/.
import { RootLayout, rootMetadata, rootViewport } from "@/views/root-layout";

export const metadata = rootMetadata("id");
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="id">{children}</RootLayout>;
}
