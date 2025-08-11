
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BookOpen, Clock } from 'lucide-react';
import { getTodaysRemarks } from '@/lib/actions';
import type { Remark } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function HomeworkSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
        </div>
    )
}

export default function TodaysHomeworkPage() {
    const [homework, setHomework] = useState<Remark[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTodaysRemarks().then(data => {
            const homeworkAssignments = data.filter(remark => remark.homework && remark.homework.trim() !== '');
            setHomework(homeworkAssignments);
            setLoading(false);
        });
    }, []);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold font-headline">Today's Homework</h1>
                <p className="mt-1 text-muted-foreground">
                    A list of all homework assignments given by your teachers today.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Assignments for Today</CardTitle>
                    <CardDescription>
                        Here are the tasks assigned today. Make sure to complete them on time.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <HomeworkSkeleton />
                    ) : homework.length > 0 ? (
                        <div className="space-y-4">
                            {homework.map((hw, index) => (
                                <div key={index} className="p-4 bg-muted/50 rounded-lg">
                                    <div className="flex items-center gap-3 mb-2">
                                        <BookOpen className="h-5 w-5 text-primary" />
                                        <div>
                                            <h3 className="font-semibold">{hw.subject}</h3>
                                            <p className="text-xs text-muted-foreground">{hw.class} - by {hw.teacherId}</p>
                                        </div>
                                    </div>
                                    <p className="text-sm pl-8">{hw.homework}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            <Clock className="mx-auto h-12 w-12 mb-4" />
                            <p className="text-lg font-semibold">No homework assigned today!</p>
                            <p>Enjoy your day or catch up on previous work.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
