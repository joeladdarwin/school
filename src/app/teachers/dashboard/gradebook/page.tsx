
import { getLoggedInTeacher, getClassSubjects } from '@/lib/actions';
import { GradebookClient } from '@/components/teacher/gradebook-client';

export default async function GradebookPage() {
    const teacher = await getLoggedInTeacher();
    let teacherClasses = [];
    if (teacher) {
        teacherClasses = await getClassSubjects(teacher.id);
    }
    return <GradebookClient initialClasses={teacherClasses} />;
}
