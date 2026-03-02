"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { VList } from "virtua";

import { SidebarNav } from "@/features/sidebar";
import { useFilters } from "@/hooks/use-filters";
import { useIsMobile } from "@/hooks/use-mobile";
import { Filters, Sorting } from "@/types";

import { getCombinations } from "../api/get-combinations";
import { CombinationCard } from "./combination-card";

const PAGE_SIZE = 5;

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

export function CombinationList() {
  const { filters, sorting, setResultsCount } = useFilters();
  const isMobile = useIsMobile();
  const { ref, inView } = useInView();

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
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      fetchCombinationsPage({
        filters,
        sorting,
        pagination: {
          page: pageParam,
          pageSize: PAGE_SIZE,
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
    if (isPending) {
      setResultsCount(null);
    } else if (data?.pages[0]?.meta?.totalItems !== undefined) {
      setResultsCount(data.pages[0].meta.totalItems);
    }
  }, [data, isPending, setResultsCount]);

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const combinations = data?.pages.flatMap((page) => page.data) ?? [];

  if (isPending) {
    return (
      <div className="flex h-96 w-full flex-col items-center justify-center space-y-4">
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
    <div className="relative mx-auto h-full w-full">
      {combinations.length === 0 ? (
        <div className="text-muted-foreground py-8 text-center">
          No combinations found for these filters.
        </div>
      ) : (
        <>
          <div className="absolute top-0 right-0 left-0 z-10 p-2">
            <SidebarNav />
          </div>
          <VList className="h-full w-full px-2 pt-2">
            {isMobile && <div className="h-14 w-full shrink-0" />}
            {combinations.map((combination) => (
              <div
                key={combination.id}
                className="mx-auto mb-2 xl:w-2/3 2xl:w-1/2"
              >
                <CombinationCard combination={combination} />
              </div>
            ))}
            {(hasNextPage || isFetchingNextPage) && (
              <div ref={ref} className="flex justify-center py-4">
                <Loader2 className="text-muted-foreground h-6 w-6 animate-spin" />
              </div>
            )}
            {!hasNextPage && combinations.length > 0 && (
              <p className="text-muted-foreground py-4 text-center text-sm">
                No more combinations to load.
              </p>
            )}
          </VList>
        </>
      )}
    </div>
  );
}
