
import { getClasses, getStaffDirectory } from '@/lib/actions';
import type { Student, TeacherClass } from '@/lib/types';
import { StudentPersonalDetails } from '@/components/student/student-personal-details';
import { cookies } from 'next/headers';

async function getStudentData() {
    const studentUsername = cookies().get('studentUsername')?.value;
    if (!studentUsername) return null;

    const classes = await getClasses();
    for (const cls of classes) {
        const foundStudent = cls.students.find(s => s.loginId === studentUsername);
        if (foundStudent) {
            return { ...foundStudent, className: cls.name };
        }
    }
    return null;
}


export default async function PersonalDetailsPage() {
    const student = await getStudentData();
    
    return <StudentPersonalDetails student={student} />;
}
