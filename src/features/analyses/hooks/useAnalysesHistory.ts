import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { listAnalyses } from "@/features/analyses/api/analyses.api";
import type {
  AnalysesHistoryParams,
  AnalysesHistoryResponse,
} from "@/features/analyses/types/analysis.types";
import { ApiClientError } from "@/lib/api-client";

export function useAnalysesHistory(params: AnalysesHistoryParams = {}) {
  return useQuery<AnalysesHistoryResponse, ApiClientError>({
    queryKey: ["analyses", "history", params],
    queryFn: () => listAnalyses(params),
    placeholderData: keepPreviousData,
    retry: (failureCount, error) => {
      if (error.status === 401 || error.status === 403) {
        return false;
      }
      return failureCount < 1;
    },
  });
}
