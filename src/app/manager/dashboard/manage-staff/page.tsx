

import { getStaffDirectory } from '@/lib/actions';
import { ManageStaffClient } from '@/components/manager/manage-staff-client';

export default async function ManageStaffPage() {
    const staff = await getStaffDirectory();
    return <ManageStaffClient initialStaff={staff} />;
}
