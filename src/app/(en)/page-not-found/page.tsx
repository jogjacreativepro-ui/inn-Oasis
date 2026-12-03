import { NotFoundView, notFoundMetadata } from "@/views/legal";

export const metadata = notFoundMetadata("en");

export default function Page() {
  return <NotFoundView lang="en" />;
}
