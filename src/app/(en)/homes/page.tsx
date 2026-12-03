import { HomesView, homesMetadata } from "@/views/homes";

export const metadata = homesMetadata("en");

export default function Page() {
  return <HomesView lang="en" />;
}
