import { CombinationList } from "@/features/combinations";

export default async function Home() {
  return (
    <div className="container mx-auto h-full px-4 pb-4">
      <CombinationList />
    </div>
  );
}
