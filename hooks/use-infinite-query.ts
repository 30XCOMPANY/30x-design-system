/**
 * [INPUT]: @/lib/supabase/client createClient, react useState/useCallback/useRef
 * [OUTPUT]: useInfiniteQuery<T> — generic paginated data fetching hook
 * [POS]: hooks/ data layer, provides cursor-free offset pagination against any Supabase table
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useState, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface UseInfiniteQueryOptions<T> {
  table: string;
  select?: string;
  pageSize?: number;
  filter?: (query: any) => any;
  orderBy?: { column: string; ascending?: boolean };
}

interface UseInfiniteQueryResult<T> {
  data: T[];
  isLoading: boolean;
  error: Error | null;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  refetch: () => void;
}

/* ------------------------------------------------------------------ */
/*  useInfiniteQuery                                                   */
/* ------------------------------------------------------------------ */

export function useInfiniteQuery<T>({
  table,
  select = "*",
  pageSize = 20,
  filter,
  orderBy,
}: UseInfiniteQueryOptions<T>): UseInfiniteQueryResult<T> {
  const [pages, setPages] = useState<T[][]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);

  const offsetRef = useRef(0);

  /* ---------------------------------------------------------------- */
  /*  Core fetch                                                       */
  /* ---------------------------------------------------------------- */

  const fetchPage = useCallback(
    async (offset: number, append: boolean) => {
      setIsLoading(true);
      setError(null);

      try {
        const supabase = createClient();
        let query = supabase
          .from(table)
          .select(select)
          .range(offset, offset + pageSize - 1);

        if (filter) {
          query = filter(query);
        }

        if (orderBy) {
          query = query.order(orderBy.column, {
            ascending: orderBy.ascending ?? true,
          });
        }

        const { data: rows, error: fetchError } = await query;

        if (fetchError) throw fetchError;

        const items = (rows ?? []) as T[];

        setPages((prev) => (append ? [...prev, items] : [items]));
        setHasNextPage(items.length === pageSize);
        offsetRef.current = append ? offset + items.length : items.length;
      } catch (err) {
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setIsLoading(false);
      }
    },
    [table, select, pageSize, filter, orderBy],
  );

  /* ---------------------------------------------------------------- */
  /*  Public API                                                       */
  /* ---------------------------------------------------------------- */

  const fetchNextPage = useCallback(() => {
    if (isLoading || !hasNextPage) return;
    fetchPage(offsetRef.current, true);
  }, [isLoading, hasNextPage, fetchPage]);

  const refetch = useCallback(() => {
    offsetRef.current = 0;
    setHasNextPage(true);
    fetchPage(0, false);
  }, [fetchPage]);

  return {
    data: pages.flat(),
    isLoading,
    error,
    hasNextPage,
    fetchNextPage,
    refetch,
  };
}
