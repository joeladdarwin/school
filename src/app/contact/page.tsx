
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mainContact } from "@/lib/mock-data";
import { useTranslation } from 'react-i18next';
import { Mail, Phone, Building, MapPin } from "lucide-react";

export default function ContactPage() {
  const { t } = useTranslation();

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
            <CardTitle className="font-headline">{t(mainContact.name)}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <div className="flex items-center justify-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href={`mailto:${mainContact.email}`} className="hover:text-primary transition-colors">{mainContact.email}</a>
            </div>
             <div className="flex items-center justify-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href={`tel:${mainContact.phone}`} className="hover:text-primary transition-colors">{mainContact.phone}</a>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
                <MapPin className="h-5 w-5 text-primary" />
                <p>{mainContact.address}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
