import { CombinationList } from "@/components/combinations-list/combinations-list";
import { getCombinations } from "@/lib/data/combinations";

export default async function Home() {
  const { data, meta } = await getCombinations({
    pagination: {
      page: 1,
      pageSize: 10,
    },
  });

  return (
    <div className="container mx-auto p-4">
      <CombinationList initialData={data} initialMeta={meta} />
    </div>
  );
}
