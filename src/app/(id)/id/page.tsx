import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("id");

export default function Page() {
  return <HomeView lang="id" />;
}
