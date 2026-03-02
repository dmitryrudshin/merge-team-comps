import { SidebarInset } from "@/components/ui/sidebar";
import { CombinationList } from "@/features/combinations";
import { AppSidebar } from "@/features/sidebar";

export default async function Home() {
  return (
    <div className="relative flex flex-1 grow">
      <AppSidebar />
      <SidebarInset className="container mx-auto h-full">
        <CombinationList />
      </SidebarInset>
    </div>
  );
}
