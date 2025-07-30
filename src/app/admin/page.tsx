"use client";

import { EventForm } from "@/components/admin/event-form";
import { useTranslation } from 'react-i18next';

export default function AdminPage() {
  const { t } = useTranslation();

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('adminPanelTitle')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('adminPanelDescription')}
        </p>
      </div>
      
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold font-headline mb-4">{t('addEventTitle')}</h2>
        <EventForm />
      </div>
    </div>
  );
}
