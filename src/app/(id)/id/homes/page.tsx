import { HomesView, homesMetadata } from "@/views/homes";

export const metadata = homesMetadata("id");

export default function Page() {
  return <HomesView lang="id" />;
}
