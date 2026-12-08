import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/cms/AdminDashboardClient";
import { isAuthenticated } from "@/lib/auth";
import {
  getCMSData,
  getEnquiries,
  getStorageMode,
  getTutorApplications,
} from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const [cms, enquiries, tutorApplications] = await Promise.all([
    getCMSData(),
    getEnquiries(),
    getTutorApplications(),
  ]);
  const storageMode = getStorageMode();

  return (
    <AdminDashboardClient
      initialCms={cms}
      initialEnquiries={enquiries}
      initialTutors={tutorApplications}
      storageMode={storageMode}
    />
  );
}
