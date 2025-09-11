
import { getLoggedInTeacher, getClassSubjects } from '@/lib/actions';
import { AttendanceClient } from '@/components/teacher/attendance-client';

export default async function AttendancePage() {
    const teacher = await getLoggedInTeacher();
    let teacherClasses = [];
    if (teacher) {
        teacherClasses = await getClassSubjects(teacher.id);
    }

    return <AttendanceClient initialClasses={teacherClasses} />;
}
