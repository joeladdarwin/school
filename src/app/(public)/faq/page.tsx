
import { FaqPageContent } from "@/components/faq-page-content";
import { getFaqs } from "@/lib/actions";

export default async function FaqPage() {
    const faqs = await getFaqs();
    return <FaqPageContent faqs={faqs} />;
}
