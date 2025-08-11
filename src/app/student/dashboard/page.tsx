
import { redirect } from 'next/navigation';

export default function StudentDashboardPage() {
    // Redirect to the personal page by default
    redirect('/student/dashboard/personal');
}
