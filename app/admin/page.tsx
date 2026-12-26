import AdminDashboard from "@/components/admin/AdminDashboard";
import Script from "next/script";

export default function AdminPage() {
  return (
    <>
      <Script src="/vendor/jspdf.umd.min.js" strategy="afterInteractive" />
      <Script src="/vendor/xlsx.full.min.js" strategy="afterInteractive" />
      <AdminDashboard />
    </>
  );
}
