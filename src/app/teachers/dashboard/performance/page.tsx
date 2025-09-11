
import { getLoggedInTeacher, getClassSubjects } from '@/lib/actions';
import { PerformanceClient } from '@/components/teacher/performance-client';

export default async function PerformancePage() {
    const teacher = await getLoggedInTeacher();
    let teacherClasses = [];
    if (teacher) {
        teacherClasses = await getClassSubjects(teacher.id);
    }
    return <PerformanceClient teacherClasses={teacherClasses} />;
}
