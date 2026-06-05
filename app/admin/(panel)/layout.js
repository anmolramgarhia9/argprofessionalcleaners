// Guarded admin shell. Server component — runs on the nodejs runtime so it can
// cryptographically verify the session cookie and re-check the allowlist on
// every navigation. Login page lives OUTSIDE this route group, so it stays public.

import { redirect } from "next/navigation";
import { verifyAdmin } from "../../lib/adminAuth";
import AdminShell from "./AdminShell";
import "../admin.css";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }) {
  const admin = await verifyAdmin();
  if (!admin) redirect("/admin/login");

  return <AdminShell email={admin.email}>{children}</AdminShell>;
}
