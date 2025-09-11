
'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getAchievements } from '@/lib/actions';
import type { Achievement, AchievementCategory } from '@/lib/types';
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import Image from "next/image";
import { Award, Heart, Brain, Trophy } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const categoryIcons: Record<AchievementCategory, React.ElementType> = {
    "Educational": Brain,
    "Sports": Trophy,
    "Cultural": Heart,
};

const categories: (AchievementCategory | 'All')[] = ["All", "Educational", "Sports", "Cultural"];

function AchievementsContent({ achievements }: { achievements: Achievement[] }) {
  const { t, i18n } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory | 'All'>('All');
  const currentLang = i18n.language;

  const getTranslated = (achievement: Achievement, field: keyof Achievement) => {
    const translatedField = `${field}_${currentLang}` as keyof Achievement;
    return achievement[translatedField] || achievement[field];
  };

  const filteredAchievements = useMemo(() => {
    const sorted = [...achievements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (selectedCategory === 'All') {
      return sorted;
    }
    return sorted.filter(achievement => achievement.category === selectedCategory);
  }, [achievements, selectedCategory]);

  return (
    <div className="container py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('achievements')}</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          {t('achievementsPageDescription')}
        </p>
      </div>

      <div className="flex justify-center gap-2 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="space-y-8">
        {filteredAchievements.map((achievement) => {
          const Icon = categoryIcons[achievement.category];
          const title = getTranslated(achievement, 'title') as string;
          const description = getTranslated(achievement, 'description') as string;

          return (
            <Card key={achievement.id} className="w-full max-w-4xl mx-auto overflow-hidden md:flex hover:shadow-lg transition-shadow">
                <div className="md:w-1/3 relative min-h-[200px] md:min-h-0">
                    <Image 
                        src={achievement.image} 
                        alt={title} 
                        data-ai-hint={`${achievement.category.toLowerCase()} achievement`}
                        fill 
                        className="object-cover" 
                    />
                </div>
                <div className="md:w-2/3">
                    <CardHeader>
                        <div className="flex items-center gap-4 mb-2">
                           <Badge variant="secondary">{achievement.category}</Badge>
                           <p className="text-sm text-muted-foreground">{format(new Date(achievement.date), t('dateFormat'))}</p>
                        </div>
                        <CardTitle className="font-headline text-2xl">{title}</CardTitle>
                        <p className="font-semibold text-primary flex items-center gap-2">
                            <Award className="h-5 w-5" />
                            {achievement.studentName}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{description}</p>
                    </CardContent>
                </div>
            </Card>
          );
        })}
      </div>
       {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No achievements found for this category.</p>
          </div>
        )}
    </div>
  );
}

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[] | null>(null);
  useEffect(() => {
    getAchievements().then(setAchievements);
  }, []);

  if (!achievements) {
    return (
        <div className="container py-12 md:py-24">
            <div className="text-center mb-12">
                <Skeleton className="h-12 w-1/2 mx-auto" />
                <Skeleton className="h-6 w-3/4 mx-auto mt-4" />
            </div>
            <div className="flex justify-center gap-2 mb-12">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
            </div>
            <div className="space-y-8 max-w-4xl mx-auto">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    );
  }
  return <AchievementsContent achievements={achievements} />;
}
