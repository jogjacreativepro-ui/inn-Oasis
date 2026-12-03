import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("id", "privacy");

export default function Page() {
  return <LegalView lang="id" kind="privacy" />;
}
