
import { ContactPageContent } from "@/components/contact-page-content";
import { getContactInfo } from "@/lib/actions";

export default async function ContactPage() {
  const contactInfo = await getContactInfo();
  return <ContactPageContent contactInfo={contactInfo} />;
}
