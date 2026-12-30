import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";
import { getAdminSession, getDefaultAdminEmail } from "@/lib/auth";
import { getAdminSettings, getStorageMode } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel | Soliman Portfolio",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const [session, settings] = await Promise.all([
    getAdminSession(),
    getAdminSettings(),
  ]);

  return (
    <AdminApp
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.email || null}
      defaultEmail={settings.adminEmail || getDefaultAdminEmail()}
      initialStorageMode={getStorageMode()}
    />
  );
}
