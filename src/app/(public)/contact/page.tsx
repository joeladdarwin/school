
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getContactInfo } from "@/lib/actions";
import { Mail, Phone, Building, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import type { ContactInfo } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

function ContactPageContent({ contactInfo }: { contactInfo: ContactInfo | null }) {
  const { t } = useTranslation();

  if (!contactInfo) {
      return (
          <div className="container py-12 md:py-24">
              <div className="text-center mb-12">
                  <Skeleton className="h-12 w-1/2 mx-auto" />
                  <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
              </div>
              <div className="flex justify-center">
                  <Skeleton className="w-full max-w-md h-64" />
              </div>
          </div>
      )
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('contact')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('contactPageDescription')}
        </p>
      </div>
      
      <div className="flex justify-center">
        <Card className="w-full max-w-md text-center hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Building className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{contactInfo.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <div className="flex items-center justify-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-primary transition-colors">{contactInfo.email}</a>
            </div>
             <div className="flex items-center justify-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href={`tel:${contactInfo.phone}`} className="hover:text-primary transition-colors">{contactInfo.phone}</a>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
                <MapPin className="h-5 w-5 text-primary" />
                <p>{contactInfo.address}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ContactPage() {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);

  useEffect(() => {
    getContactInfo().then(setContactInfo);
  }, []);

  return <ContactPageContent contactInfo={contactInfo} />;
}
