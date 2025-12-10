import { CombinationList } from "@/features/combinations/components/combinations-list";

export default async function Home() {
  return (
    <div className="container mx-auto h-full p-4">
      <CombinationList />
    </div>
  );
}
