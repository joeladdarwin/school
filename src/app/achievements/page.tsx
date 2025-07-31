
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Book, Palette, Medal } from "lucide-react";
import { useTranslation } from "react-i18next";

const achievements = [
  {
    category: "Academic",
    title: "National Science Olympiad",
    description: "Our students secured top ranks in the National Science Olympiad, showcasing their exceptional scientific aptitude.",
    icon: Book,
  },
  {
    category: "Arts",
    title: "State-Level Painting Competition",
    description: "Winners at the state-level art competition, praised for their creativity and artistic expression.",
    icon: Palette,
  },
  {
    category: "Sports",
    title: "Regional Basketball Champions",
    description: "Our school basketball team emerged as the champions in the regional tournament.",
    icon: Medal,
  },
    {
    category: "Academic",
    title: "Mathematics Excellence Award",
    description: "Recognized for outstanding performance in the International Math Challenge.",
    icon: Book,
  },
];


export default function AchievementsPage() {
  const { t } = useTranslation();

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('achievements')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('achievementsPageDescription')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((achievement, index) => (
          <Card key={index} className="flex flex-col">
             <CardHeader className="flex-row gap-4 items-center">
              <div className="bg-primary/10 p-3 rounded-full">
                <achievement.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="font-headline text-xl">{achievement.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{achievement.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
