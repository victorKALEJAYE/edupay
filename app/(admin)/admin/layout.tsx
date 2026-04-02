import AdminSidebar from "@/components/admin/Sidebar";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AdminSidebar />
      <div className="flex-1 ml-64 min-h-screen overflow-x-hidden">{children}</div>
    </div>
  );
}
