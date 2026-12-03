// Root layout bahasa Inggris (alamat tanpa awalan). Isi halaman ada di src/views/.
import { RootLayout, rootMetadata, rootViewport } from "@/views/root-layout";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
