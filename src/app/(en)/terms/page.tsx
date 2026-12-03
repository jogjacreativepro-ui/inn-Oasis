import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("en", "terms");

export default function Page() {
  return <LegalView lang="en" kind="terms" />;
}
