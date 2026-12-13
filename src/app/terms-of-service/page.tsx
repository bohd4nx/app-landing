import { LegalPage } from "@/components/legal/legal-page";
import { legalMetadata } from "@/lib/seo";

export const generateMetadata = () => legalMetadata("terms");

export default function TermsPage() {
	return <LegalPage slug="terms" />;
}
