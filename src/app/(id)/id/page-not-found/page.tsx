import { NotFoundView, notFoundMetadata } from "@/views/legal";

export const metadata = notFoundMetadata("id");

export default function Page() {
  return <NotFoundView lang="id" />;
}
