import { SidebarInset } from "@/components/ui/sidebar";
import { CombinationList } from "@/features/combinations";
import { AppSidebar, SidebarNav } from "@/features/sidebar";

export default async function Home() {
  return (
    <div className="relative flex flex-1 grow">
      <AppSidebar />
      <SidebarInset className="h-full">
        <SidebarNav />
        <CombinationList />
      </SidebarInset>
    </div>
  );
}
