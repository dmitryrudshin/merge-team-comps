"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";

import { CombinationCard } from "@/components/combination-card";
import { getCombinations } from "@/lib/data/combinations";
import { CombinationWithRelations, Pagination } from "@/lib/types";

import { Button } from "./ui/button";

export async function fetchCombinationsAction(page: number, pageSize: number) {
  const { data, meta } = await getCombinations({
    page,
    pageSize,
  });

  return { data, meta };
}

export function CombinationList({
  initialCombinations,
  initialPagination,
}: {
  initialCombinations: CombinationWithRelations[];
  initialPagination: Pagination;
}) {
  const [combinations, setCombinations] =
    useState<CombinationWithRelations[]>(initialCombinations);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialPagination.totalPages > 1);

  const loadMore = async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    const nextPage = page + 1;

    try {
      const { data: newCombinations, meta } = await fetchCombinationsAction(
        nextPage,
        initialPagination.pageSize,
      );

      setCombinations((prev) => [...prev, ...newCombinations]);
      setPage(nextPage);

      if (nextPage >= meta.totalPages) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to load more combinations:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {combinations.map((combination) => (
          <CombinationCard key={combination.id} combination={combination} />
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center pt-4">
          <Button onClick={loadMore} disabled={isLoading} variant="outline">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Loading..." : "Load More"}
          </Button>
        </div>
      )}

      {!hasMore && combinations.length > 0 && (
        <p className="text-muted-foreground mt-4 text-center text-sm">
          No more combinations to load.
        </p>
      )}
    </div>
  );
}
