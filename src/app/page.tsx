import { CombinationList } from "@/components/combinations-list/combinations-list";

export default async function Home() {
  return (
    <div className="container mx-auto h-full p-4">
      <CombinationList />
    </div>
  );
}
