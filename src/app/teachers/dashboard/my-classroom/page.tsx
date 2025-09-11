
import { getClasses } from '@/lib/actions';
import { ProgressReportsClient } from '@/components/teacher/progress-reports-client';

export default async function ProgressReportsPage() {
    const assignedClasses = await getClasses();

    return <ProgressReportsClient assignedClasses={assignedClasses} />;
}
