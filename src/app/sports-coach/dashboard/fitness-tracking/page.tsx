
import { getClasses, getStudents } from '@/lib/actions';
import { FitnessTrackingClient } from '@/components/sports-coach/fitness-tracking-client';

export default async function FitnessTrackingPage() {
    const classData = await getClasses();
    const studentData = await getStudents();

    return <FitnessTrackingClient initialClasses={classData} initialStudents={studentData} />;
}
