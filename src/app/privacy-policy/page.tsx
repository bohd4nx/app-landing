import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/lib/seo";

export const generateMetadata = () => legalMetadata("privacy");

export default function PrivacyPage() {
	return <LegalPage slug="privacy" />;
}
