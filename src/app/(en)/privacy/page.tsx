import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("en", "privacy");

export default function Page() {
  return <LegalView lang="en" kind="privacy" />;
}
