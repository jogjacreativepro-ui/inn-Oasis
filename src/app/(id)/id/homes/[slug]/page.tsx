import { getPropertySlugs } from "@/lib/queries";
import { PropertyView, propertyMetadata } from "@/views/property";

// Situs statis: semua halaman properti dibuat saat build; slug lain = 404 dari hosting
export const dynamicParams = false;
export function generateStaticParams() {
  return getPropertySlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return propertyMetadata("id", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <PropertyView lang="id" slug={(await params).slug} />;
}
