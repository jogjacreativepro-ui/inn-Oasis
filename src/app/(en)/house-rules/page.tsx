import { LegalView, legalMetadata } from "@/views/legal";

export const metadata = legalMetadata("en", "houseRules");

export default function Page() {
  return <LegalView lang="en" kind="houseRules" />;
}
