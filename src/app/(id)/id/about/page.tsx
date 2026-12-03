import { AboutView, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata("id");

export default function Page() {
  return <AboutView lang="id" />;
}
