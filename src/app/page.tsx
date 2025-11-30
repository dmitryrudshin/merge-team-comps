import { CombinationList } from "@/components/combinations-list";
import { getCombinations } from "@/lib/data/combinations";

export default async function Home() {
  const { data: combinations, meta } = await getCombinations({
    page: 1,
    pageSize: 10,
  });

  return (
    <div className="container mx-auto p-4">
      <CombinationList
        initialCombinations={combinations}
        initialPagination={meta}
      />
    </div>
  );
}
