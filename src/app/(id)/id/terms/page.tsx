import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("id", "terms");

export default function Page() {
  return <LegalView lang="id" kind="terms" />;
}
