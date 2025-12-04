"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { CombinationCard } from "@/components/combination-card";
import { getCombinations } from "@/lib/data/combinations";
import { CombinationWithRelations, Pagination } from "@/lib/types";

import { useFilters } from "./providers/filters-context";
import { Button } from "./ui/button";

async function fetchCombinationsPage({
  selectedTraits,
  pageParam,
  pageSize,
}: {
  selectedTraits: number[];
  pageParam: number;
  pageSize: number;
}) {
  const { data, meta } = await getCombinations({
    requiredTraits: selectedTraits,
    page: pageParam,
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
  const { selectedTraits } = useFilters();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  } = useInfiniteQuery({
    queryKey: ["combinations", selectedTraits],
    initialData: {
      pages: [
        {
          data: initialCombinations,
          meta: initialPagination,
        },
      ],
      pageParams: [1],
    },
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      fetchCombinationsPage({
        pageParam,
        selectedTraits,
        pageSize: initialPagination.pageSize,
      }),

    getNextPageParam: (lastPage) => {
      if (lastPage.meta.page < lastPage.meta.totalPages) {
        return lastPage.meta.page + 1;
      }
      return undefined;
    },
  });

  const combinations = data?.pages.flatMap((page) => page.data) ?? [];

  if (status === "error") {
    return (
      <div className="text-destructive py-10 text-center">
        <p>Failed to load combinations.</p>
        <p className="text-muted-foreground text-sm">
          {(error as Error).message}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {combinations.map((combination) => (
          <CombinationCard key={combination.id} combination={combination} />
        ))}
      </div>

      <div className="flex flex-col items-center justify-center gap-4 pt-4">
        {isFetchingNextPage && (
          <Loader2 className="text-muted-foreground h-6 w-6 animate-spin" />
        )}

        {!isFetchingNextPage && hasNextPage && (
          <Button
            onClick={() => fetchNextPage()}
            variant="outline"
            className="min-w-[150px]"
          >
            Load More
          </Button>
        )}

        {!hasNextPage && combinations.length > 0 && (
          <p className="text-muted-foreground text-sm">
            No more combinations to load.
          </p>
        )}

        {combinations.length === 0 && (
          <div className="text-muted-foreground py-8 text-center">
            No combinations found for these filters.
          </div>
        )}
      </div>
    </div>
  );
}
