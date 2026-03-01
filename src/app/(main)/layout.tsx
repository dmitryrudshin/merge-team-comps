import { ContentHeader } from "@/components/content-header";
import { SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/features/sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <AppSidebar />
      <SidebarInset>
        <ContentHeader />
        {children}
      </SidebarInset>
    </div>
  );
}
