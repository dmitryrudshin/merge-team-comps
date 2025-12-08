import { CombinationList } from "@/components/combinations-list/combinations-list";

export default async function Home() {
  return (
    <div className="container mx-auto p-4">
      <CombinationList />
    </div>
  );
}
