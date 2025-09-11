
import { getSchoolName, getStaffDirectory } from '@/lib/actions';
import { cookies } from 'next/headers';
import type { StaffMember } from '@/lib/types';
import { TeacherPersonalDetails } from '@/components/teacher/teacher-personal-details';

async function getTeacherData() {
    const teacherUsername = cookies().get('teacherUsername')?.value;
    if (!teacherUsername) return null;

    const staffDirectory = await getStaffDirectory();
    return staffDirectory.find(s => s.loginId === teacherUsername) || null;
}

export default async function PersonalDetailsPage() {
    const teacher = await getTeacherData();
    const schoolName = await getSchoolName();

    return <TeacherPersonalDetails teacher={teacher} schoolName={schoolName} />;
}
