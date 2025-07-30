"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { departments } from "@/lib/mock-data"; // Assuming departments will be updated with translated content or fetched differently
import { useTranslation } from 'react-i18next';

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
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {departments.map((dept) => (
          <Card key={dept.name} className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                <dept.icon className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline">{t(dept.name)}</CardTitle> {/* Assuming department names will have translation keys */}
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p>
                <a href={`mailto:${dept.email}`} className="hover:text-primary transition-colors">{dept.email}</a>
              </p>
              <p>
                <a href={`tel:${dept.phone}`} className="hover:text-primary transition-colors">{dept.phone}</a>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
