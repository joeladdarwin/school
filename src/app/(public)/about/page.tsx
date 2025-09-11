
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, BookOpen } from "lucide-react";
import Image from "next/image";
import { getAboutUsContent } from "@/lib/actions";
import i18n from '@/i18n/config';

export default async function AboutPage() {
  const content = await getAboutUsContent();
  const currentLang = i18n.language;
  
  const getTranslated = (field: keyof typeof content, fallback: string) => {
    const translatedField = `${field}_${currentLang}` as keyof typeof content;
    return content[translatedField] || content[field] || fallback;
  };

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{i18n.t('aboutUs')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {i18n.t('aboutPageDescription')}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{i18n.t('missionTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {getTranslated('mission', '')}
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <Eye className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{i18n.t('visionTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {getTranslated('vision', '')}
            </p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline">{i18n.t('valuesTitle')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {getTranslated('values', '')}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
                <h2 className="text-3xl font-bold font-headline mb-4">{i18n.t('historyTitle')}</h2>
                <div className="space-y-4 text-muted-foreground whitespace-pre-wrap">
                  {getTranslated('history', '')}
                </div>
            </div>
             <div className="relative min-h-[200px] md:min-h-0">
                 <Image 
                    src={content.historyImage} 
                    alt="School history"
                    data-ai-hint="library books"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
      </Card>

    </div>
  );
}
