"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

import { getCombinations } from "@/lib/data/combinations";
import {
  CombinationWithRelations,
  Filters,
  Pagination,
  Sorting,
} from "@/lib/types";

import { useFilters } from "../providers/filters-provider";
import { Button } from "../ui/button";
import { CombinationCard } from "./combination-card";

async function fetchCombinationsPage({
  filters,
  sorting,
  pagination: { page, pageSize },
}: {
  filters: Filters;
  sorting: Sorting;
  pagination: {
    page: number;
    pageSize: number;
  };
}) {
  const { data, meta } = await getCombinations({
    filters,
    sorting,
    pagination: {
      page,
      pageSize,
    },
  });
  return { data, meta };
}

export function CombinationList({
  initialData,
  initialMeta,
}: {
  initialData: CombinationWithRelations[];
  initialMeta: Pagination;
}) {
  const { filters, sorting } = useFilters();
  const { ref, inView } = useInView();

  const isDefaultFilterState =
    filters.requiredTraits.length === 0 &&
    filters.requiredTroops.length === 0 &&
    filters.minActive2Traits === null &&
    filters.minActive4Traits === null &&
    sorting.field === "id" &&
    sorting.direction === "asc";

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["combinations", filters, sorting],
    initialData: isDefaultFilterState
      ? {
          pages: [
            {
              data: initialData,
              meta: initialMeta,
            },
          ],
          pageParams: [1],
        }
      : undefined,
    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      fetchCombinationsPage({
        filters,
        sorting,
        pagination: {
          page: pageParam,
          pageSize: initialMeta.pageSize,
        },
      }),

    getNextPageParam: (lastPage) => {
      if (lastPage.meta.page < lastPage.meta.totalPages) {
        return lastPage.meta.page + 1;
      }
      return undefined;
    },
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const combinations = data?.pages.flatMap((page) => page.data) ?? [];

  if (isPending) {
    return (
      <div className="mt-12 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="text-primary h-10 w-10 animate-spin" />
        <p className="text-muted-foreground text-sm">Finding combinations...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-destructive py-10 text-center">
        <p className="font-semibold">Failed to load combinations.</p>
        <p className="text-muted-foreground text-sm">{error?.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 min-[1300px]:grid-cols-2 min-[1750px]:grid-cols-3">
        {combinations.map((combination) => (
          <CombinationCard key={combination.id} combination={combination} />
        ))}
      </div>

      <div className="flex flex-col items-center justify-center gap-4 pt-4">
        <div
          ref={ref}
          className="col-span-1 mt-1 flex items-center justify-center sm:col-span-2 md:col-span-3 lg:col-span-4"
        >
          {isFetchingNextPage && (
            <Loader2 className="text-muted-foreground h-6 w-6 animate-spin" />
          )}
        </div>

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
