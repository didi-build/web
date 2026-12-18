import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { snugPrivacyContent } from "@/content/snug-privacy";

export const metadata: Metadata = {
  title: snugPrivacyContent.meta.title,
  description: snugPrivacyContent.meta.description,
};

export default function SnugPrivacyPage() {
  return <LegalPage document={snugPrivacyContent} />;
}
