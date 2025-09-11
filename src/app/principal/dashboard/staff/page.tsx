
import { getStaffDirectory } from "@/lib/actions";
import { StaffDirectoryClient } from "@/components/principal/staff-directory-client";

export default async function StaffDirectoryPage() {
    const staff = await getStaffDirectory();
    return <StaffDirectoryClient initialStaff={staff} />;
}
