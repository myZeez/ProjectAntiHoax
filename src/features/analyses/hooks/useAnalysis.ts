import { useQuery } from "@tanstack/react-query";
import { getAnalysis } from "@/features/analyses/api/analyses.api";
import type { Analysis } from "@/features/analyses/types/analysis.types";
import { ApiClientError } from "@/lib/api-client";

const POLL_INTERVAL_MS = 2000;

export function useAnalysis(id?: string) {
  return useQuery<Analysis, ApiClientError>({
    queryKey: ["analyses", id],
    queryFn: () => getAnalysis(id!),
    enabled: Boolean(id),
    retry: (failureCount, error) => {
      // Do not retry client auth/not-found errors
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.status === 404
      ) {
        return false;
      }
      return failureCount < 2;
    },
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data) return false;
      if (data.status === "queued" || data.status === "processing") {
        return POLL_INTERVAL_MS;
      }
      return false;
    },
  });
}
