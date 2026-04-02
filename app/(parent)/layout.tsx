import ParentSidebar from "@/components/parent/Sidebar";
export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <ParentSidebar />
      <div className="flex-1 ml-64 min-h-screen overflow-x-hidden">{children}</div>
    </div>
  );
}
