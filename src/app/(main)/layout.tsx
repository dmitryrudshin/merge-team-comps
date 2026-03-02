import { SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/features/sidebar";
import { ContentHeader } from "@/features/sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-1 grow">
      <AppSidebar />
      <SidebarInset>
        <ContentHeader />
        {children}
      </SidebarInset>
    </div>
  );
}
