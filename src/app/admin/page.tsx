import { getTraits, getTroops } from "@/features/sidebar";
import { AdminPanel } from "@/features/admin";

export default async function AdminPage() {
  const troops = await getTroops();
  const traits = await getTraits();

  return (
    <div className="container mx-auto max-w-7xl p-8">
      <h1 className="mb-8 text-4xl font-bold">Admin Panel</h1>
      <AdminPanel initialTroops={troops} initialTraits={traits} />
    </div>
  );
}
