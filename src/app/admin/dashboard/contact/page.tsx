
import { getContactInfo } from "@/lib/actions";
import { ContactForm } from "@/components/admin/contact-form";

export default async function AdminContactPage() {
    const contactInfo = await getContactInfo();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Manage Contact Page</h1>
                <p className="mt-1 text-muted-foreground">
                    Update the contact information displayed on the public contact page.
                </p>
            </div>

            <ContactForm contactInfo={contactInfo} />
        </div>
    );
}
