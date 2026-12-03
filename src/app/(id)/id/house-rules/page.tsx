import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("id", "houseRules");

export default function Page() {
  return <LegalView lang="id" kind="houseRules" />;
}
