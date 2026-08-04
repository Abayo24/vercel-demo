import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { verifyAdminSession, ADMIN_COOKIE_NAME } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const session = token ? await verifyAdminSession(token) : null;

  // Middleware already guards this, but a server-side check here means the
  // dashboard never even renders without a verified session.
  if (!session) redirect("/admin/login");

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-6xl flex-col md:flex-row">
      <AdminSidebar />
      <div className="flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}
