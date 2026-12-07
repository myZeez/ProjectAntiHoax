import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createAnalysis,
  type CreateAnalysisInput,
} from "@/features/analyses/api/analyses.api";

export function useCreateAnalysis() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateAnalysisInput) => createAnalysis(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["analyses"] });
    },
  });
}
